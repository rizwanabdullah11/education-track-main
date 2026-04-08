import React, { useEffect, useState } from 'react'
import { FiUsers } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminDashboard.css'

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
        <h1>Attendance</h1>

        <div className="admin-section">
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
