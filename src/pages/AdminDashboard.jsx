import React, { useEffect, useState } from 'react'
import { FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminDashboard.css'
import './Dashboard.css' // Reuse the beautiful hero card styles

function AdminDashboard() {
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [attendance, setAttendance] = useState([])

  useEffect(() => {
    initializeAttendanceSelection()
  }, [])

  const initializeAttendanceSelection = async () => {
    await Promise.all([fetchUsers(), fetchAttendance()])
  }

  const fetchUsers = async () => {
    try {
      const allUsers = await asyncStorage.getAll(STORES.USERS)
      const sanitizedUsers = allUsers.map(u => ({ 
        id: u.id, 
        name: u.name, 
        role: u.role,
        rollNumber: u.rollNumber || ''
      }))
      setUsers(sanitizedUsers)
    } catch (err) {
      console.error('Failed to fetch users')
    }
  }

  const fetchAttendance = async () => {
    try {
      const allAttendance = await asyncStorage.getAll(STORES.ATTENDANCE)
      setAttendance(allAttendance)
    } catch (err) {
      console.error('Failed to fetch attendance')
    }
  }

  const students = users.filter((user) => user.role === 'student')
  const attendanceStudentIds = new Set(attendance.map((record) => record.userId))
  const attendanceStudents = students.filter((student) => attendanceStudentIds.has(student.id))
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Admin Control Center</h1>

        <div className="hero-cards-container">
          <div className="hero-card hero-card-bg-1 interactive-card" onClick={() => navigate('/courses')}>
            <div className="hero-icon-wrapper">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <div className="hero-content">
              <h2>Curriculum & Courses</h2>
              <p>Manage department subjects</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">All Departments</span>
              <span className="hero-stat">8 Semesters</span>
            </div>
          </div>

          <div className="hero-card hero-card-bg-2 interactive-card" onClick={() => navigate('/results')}>
            <div className="hero-icon-wrapper">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            </div>
            <div className="hero-content">
              <h2>Student Results</h2>
              <p>Audit and manage CGPAs</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">{students.length} Students</span>
              <span className="hero-stat">Edit Access</span>
            </div>
          </div>
        </div>

        <div className="admin-section" style={{ marginTop: '30px' }}>
          <h2><FiUsers /> Select Student For Attendance</h2>
          <div className="card">
            {attendanceStudents.length > 0 ? (
              <>
                <div className="student-grid">
                  {attendanceStudents.map((student) => (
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
                <div style={{ marginTop: '16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <span style={{ color: 'var(--text-secondary)' }}>
                    Click a student box to open detailed attendance page.
                  </span>
                </div>
              </>
            ) : (
              <p style={{ color: 'var(--text-secondary)' }}>No students with attendance records found.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
