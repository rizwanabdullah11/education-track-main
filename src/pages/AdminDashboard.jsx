import React from 'react'
import { FiUsers, FiBook, FiAward, FiCalendar } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { USERS, ATTENDANCE, RESULTS } from '../utils/staticData'
import './AdminDashboard.css'
import './Dashboard.css'

function AdminDashboard() {
  const navigate = useNavigate()
  const students = USERS.filter(u => u.role === 'student')
  const present = ATTENDANCE.filter(a => a.status === 'present').length
  const absent = ATTENDANCE.filter(a => a.status === 'absent').length
  const rate = ATTENDANCE.length > 0 ? Math.round((present / ATTENDANCE.length) * 100) : 0

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Admin Control Center</h1>

        <div className="admin-stats">
          <div className="stat-card">
            <h3><FiUsers /> Total Students</h3>
            <div className="stat-value">{students.length}</div>
            <div className="stat-label">Enrolled</div>
          </div>
          <div className="stat-card">
            <h3><FiCalendar /> Attendance</h3>
            <div className="stat-value">{rate}%</div>
            <div className="stat-label">{present} present / {absent} absent</div>
          </div>
          <div className="stat-card">
            <h3><FiAward /> Result Records</h3>
            <div className="stat-value">{RESULTS.length}</div>
            <div className="stat-label">Across all semesters</div>
          </div>
        </div>

        <div className="hero-cards-container" style={{ marginTop: '30px' }}>
          <div className="hero-card hero-card-bg-1 interactive-card" onClick={() => navigate('/results')}>
            <div className="hero-icon-wrapper"><FiAward /></div>
            <div className="hero-content">
              <h2>Student Results</h2>
              <p>View results for all students</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">{students.length} Students</span>
              <span className="hero-stat">{RESULTS.length} Records</span>
            </div>
          </div>

          <div className="hero-card hero-card-bg-2 interactive-card" onClick={() => navigate('/attendance')}>
            <div className="hero-icon-wrapper"><FiCalendar /></div>
            <div className="hero-content">
              <h2>View Attendance</h2>
              <p>Check student attendance records</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">{ATTENDANCE.length} Records</span>
              <span className="hero-stat">{rate}% Rate</span>
            </div>
          </div>

          <div className="hero-card hero-card-bg-1 interactive-card" onClick={() => navigate('/courses')}>
            <div className="hero-icon-wrapper"><FiBook /></div>
            <div className="hero-content">
              <h2>Courses</h2>
              <p>View all department courses</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">All Departments</span>
              <span className="hero-stat">8 Semesters</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
