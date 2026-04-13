import React, { useState, useRef } from 'react'
import { FiCheckCircle, FiCamera, FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { USERS, ATTENDANCE } from '../utils/staticData'
import './Attendance.css'
import './AdminDashboard.css'

function Attendance() {
  const [result, setResult] = useState(null)
  const [capturing, setCapturing] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'
  const navigate = useNavigate()

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) videoRef.current.srcObject = stream
      setCapturing(true)
    } catch { alert('Camera access denied') }
  }

  const stopCamera = () => {
    videoRef.current?.srcObject?.getTracks().forEach(t => t.stop())
    setCapturing(false)
  }

  const captureAttendance = () => {
    setResult({ name: user?.name, status: 'present', date: new Date().toISOString().split('T')[0] })
    stopCamera()
  }

  if (isAdmin) {
    const students = USERS.filter(u => u.role === 'student')
    return (
      <div>
        <Navbar />
        <div className="container">
          <h1>Attendance Management</h1>
          <div className="admin-section" style={{ marginTop: '30px' }}>
            <h2><FiUsers /> Select Student to View Attendance</h2>
            <div className="card">
              <div className="student-grid">
                {students.map(s => (
                  <button key={s.id} className="student-box" onClick={() => navigate(`/admin/attendance/${s.id}`)}>
                    <strong>{s.rollNumber || 'No Roll Number'}</strong>
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="container attendance-container">
        <h1>Mark Attendance</h1>
        <div className="card camera-card">
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>Use live camera capture to submit attendance.</p>
          <video ref={videoRef} autoPlay playsInline style={{ width: '100%', maxWidth: '420px', borderRadius: '12px' }} />
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          <div className="camera-controls">
            {!capturing ? (
              <button onClick={startCamera} className="btn btn-primary"><FiCamera /> Start Camera</button>
            ) : (
              <>
                <button onClick={captureAttendance} className="btn btn-primary"><FiCheckCircle /> Capture & Mark Present</button>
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
