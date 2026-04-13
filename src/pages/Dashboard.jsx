import React, { useMemo } from 'react'
import { FiBook, FiCalendar, FiAward } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { ATTENDANCE, RESULTS } from '../utils/staticData'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  const attendance = useMemo(() => {
    if (isAdmin) return ATTENDANCE
    return ATTENDANCE.filter(i => i.userEmail === user?.email)
  }, [user])

  const latestResult = useMemo(() => {
    if (isAdmin) return null
    const mine = RESULTS.filter(r => r.studentEmail === user?.email).sort((a, b) => b.semester - a.semester)
    return mine[0] || null
  }, [user])

  const presentCount = attendance.filter(i => i.status === 'present').length
  const absentCount = attendance.filter(i => i.status === 'absent').length
  const attendanceRate = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0
  const totalStudentsMarked = new Set(attendance.map(i => i.userEmail)).size
  const recentAttendance = [...attendance].sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 2)

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Dashboard</h1>

        <div className="hero-cards-container">
          <div className="hero-card hero-card-bg-1 interactive-card" onClick={() => navigate('/courses')}>
            <div className="hero-icon-wrapper"><FiBook /></div>
            <div className="hero-content">
              <h2>{isAdmin ? 'Manage Curriculum' : 'My Courses'}</h2>
              <p>{isAdmin ? 'Review all department courses' : 'View your enrolled curriculum'}</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">{isAdmin ? 'All Depts' : user?.department || 'CS'}</span>
              <span className="hero-stat">{isAdmin ? '8 Semesters' : `Sem ${user?.semester || 1}`}</span>
            </div>
          </div>

          <div className="hero-card hero-card-bg-2 interactive-card" onClick={() => navigate('/results')}>
            <div className="hero-icon-wrapper"><FiAward /></div>
            <div className="hero-content">
              <h2>{isAdmin ? 'Manage Results' : 'Academic Results'}</h2>
              <p>{isAdmin ? 'Manage CGPA and student progress' : 'Track your grades and progress'}</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">{isAdmin ? 'All Students' : latestResult ? `CGPA: ${latestResult.cgpa}` : 'No results yet'}</span>
              <span className="hero-stat">{isAdmin ? 'Edit Access' : latestResult ? `Sem ${latestResult.semester}` : '--'}</span>
            </div>
          </div>
        </div>

        <div className="dashboard-bottom-row">
          <div className="card stats-card">
            <h3><FiCalendar /> Attendance Summary</h3>
            <div className="attendance-summary-grid">
              <div className="attendance-stat">
                <div className="attendance-value">{isAdmin ? totalStudentsMarked : attendance.length}</div>
                <div className="attendance-label">{isAdmin ? 'Students Marked' : 'Total Days'}</div>
              </div>
              <div className="attendance-stat">
                <div className="attendance-value">{presentCount}</div>
                <div className="attendance-label">{isAdmin ? 'Total Present' : 'Present'}</div>
              </div>
              <div className="attendance-stat">
                <div className="attendance-value">{absentCount}</div>
                <div className="attendance-label">{isAdmin ? 'Total Absent' : 'Absent'}</div>
              </div>
            </div>
            <div className="attendance-progress">
              <div className="attendance-progress-head">
                <span>Attendance Rate</span>
                <strong>{attendanceRate}%</strong>
              </div>
              <div className="attendance-progress-track">
                <div className="attendance-progress-fill" style={{ width: `${attendanceRate}%` }} />
              </div>
            </div>
            <div className="attendance-recent">
              <h4>Recent Records</h4>
              {recentAttendance.length > 0 ? (
                <div className="attendance-recent-list">
                  {recentAttendance.map(record => (
                    <div key={record.id} className="attendance-recent-item">
                      <span>{isAdmin ? `${record.name} - ${record.date}` : record.date}</span>
                      <span className={`attendance-badge attendance-${record.status}`}>{record.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="attendance-empty">No attendance records yet.</p>
              )}
            </div>
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button className="btn btn-primary" onClick={() => navigate(isAdmin ? '/attendance' : '/attendance-details')} style={{ width: '100%', padding: '10px' }}>
                View Detailed Attendance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
