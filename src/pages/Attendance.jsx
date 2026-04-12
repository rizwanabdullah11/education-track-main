import React, { useState, useEffect, useRef } from 'react'
import { FiCheckCircle, FiCamera, FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Attendance.css'
import './AdminDashboard.css'

function Attendance() {
  const [result, setResult] = useState(null)
  const [capturing, setCapturing] = useState(false)
  const [students, setStudents] = useState([])
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAdmin) return
    asyncStorage.getAll(STORES.USERS)
      .then(all => setStudents(all.filter(u => u.role === 'student')))
      .catch(console.error)
  }, [isAdmin])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) videoRef.current.srcObject = stream
      setCapturing(true)
    } catch {
      alert('Camera access denied')
    }
  }

  const stopCamera = () => {
    videoRef.current?.srcObject?.getTracks().forEach(t => t.stop())
    setCapturing(false)
  }

  const captureAndSubmitAttendance = async () => {
    if (!videoRef.current || !canvasRef.current) return
    try {
      const video = videoRef.current
      const canvas = canvasRef.current
      canvas.width = video.videoWidth || 640
      canvas.height = video.videoHeight || 480
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height)
      const record = {
        userEmail: user?.email,
        userId: user?.id,
        name: user?.name,
        status: 'present',
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString(),
        imageData: canvas.toDataURL('image/jpeg')
      }
      await asyncStorage.add(STORES.ATTENDANCE, record)
      setResult(record)
      stopCamera()
    } catch {
      alert('Attendance submission failed')
    }
  }

  // Admin — student list identical to Results admin view
  if (isAdmin) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <h1>Attendance Management</h1>
          <div className="admin-section" style={{ marginTop: '30px' }}>
            <h2><FiUsers /> Select Student to View Attendance</h2>
            <div className="card">
              {students.length > 0 ? (
                <div className="student-grid">
                  {students.map(student => (
                    <button
                      key={student.id}
                      className="student-box"
                      onClick={() => navigate(`/admin/attendance/${student.id}`)}
                    >
                      <strong>{student.rollNumber || 'No Roll Number'}</strong>
                      <span>{student.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-secondary)' }}>No students found.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Student view
  return (
    <div>
      <Navbar />
      <div className="container attendance-container">
        <h1>Mark Attendance</h1>
        <div className="card camera-card">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            Use live camera capture to submit attendance.
          </p>
          <video ref={videoRef} autoPlay playsInline style={{ width: '100%', maxWidth: '420px', borderRadius: '12px' }} />
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          <div className="camera-controls">
            {!capturing ? (
              <button onClick={startCamera} className="btn btn-primary">
                <FiCamera /> Start Camera
              </button>
            ) : (
              <>
                <button onClick={captureAndSubmitAttendance} className="btn btn-primary">
                  <FiCheckCircle /> Capture & Mark Present
                </button>
                <button onClick={stopCamera} className="btn">Cancel</button>
              </>
            )}
          </div>
        </div>
        {result && (
          <div className="attendance-result">
            <div className="attendance-icon"><FiCheckCircle /></div>
            <h3>Attendance Marked Successfully!</h3>
            <p><strong>Name:</strong> {result.name}</p>
            <p><strong>Status:</strong> {result.status}</p>
            <p><strong>Date:</strong> {result.date}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Attendance
