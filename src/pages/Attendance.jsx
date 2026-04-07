import React, { useState, useEffect, useRef } from 'react'
import { FiCheckCircle, FiCamera } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Attendance.css'

function Attendance() {
  const [result, setResult] = useState(null)
  const [capturing, setCapturing] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  useEffect(() => {
    if (isAdmin) return
  }, [isAdmin, user?.id])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true })
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setCapturing(true)
    } catch (err) {
      alert('Camera access denied')
    }
  }

  const stopCamera = () => {
    const stream = videoRef.current?.srcObject
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
    }
    setCapturing(false)
  }

  const captureAndSubmitAttendance = async () => {
    if (!videoRef.current || !canvasRef.current) return

    try {
      const video = videoRef.current
      const canvas = canvasRef.current
      canvas.width = video.videoWidth || 640
      canvas.height = video.videoHeight || 480
      const context = canvas.getContext('2d')
      context.drawImage(video, 0, 0, canvas.width, canvas.height)

      const capturedImage = canvas.toDataURL('image/jpeg')
      const record = {
        userId: user?.id,
        name: user?.name,
        status: 'present',
        date: new Date().toISOString().split('T')[0],
        timestamp: new Date().toISOString(),
        photoName: `live-capture-${Date.now()}.jpg`,
        imageData: capturedImage
      }

      await asyncStorage.add(STORES.ATTENDANCE, record)
      setResult(record)
      stopCamera()
    } catch (err) {
      alert('Attendance submission failed')
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container attendance-container">
        <h1>Mark Attendance</h1>

        {isAdmin ? (
          <div className="card camera-card">
            <p style={{ color: 'var(--text-secondary)' }}>
              Admin attendance management is available in the Admin Dashboard.
            </p>
            <div className="camera-controls" style={{ marginTop: '16px' }}>
              <Link to="/admin" className="btn btn-primary">Go to Admin Dashboard</Link>
            </div>
          </div>
        ) : (
          <>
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
                <div className="attendance-icon">
                  <FiCheckCircle />
                  </div>
                <h3>Attendance Marked Successfully!</h3>
                <p><strong>Name:</strong> {result.name}</p>
                <p><strong>Status:</strong> {result.status}</p>
                <p><strong>Date:</strong> {result.date}</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Attendance
