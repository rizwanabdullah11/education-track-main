
import React, { useEffect, useState } from 'react'
import { FiBriefcase, FiBook, FiTrendingUp, FiCalendar, FiAward } from 'react-icons/fi'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Dashboard.css'

function Dashboard() {
  const navigate = useNavigate()
  const [recommendations, setRecommendations] = useState({ jobs: [], courses: [], careerPaths: [] })
  const [attendance, setAttendance] = useState([])
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'
  const presentCount = attendance.filter((item) => item.status === 'present').length
  const absentCount = attendance.filter((item) => item.status === 'absent').length
  const attendanceRate = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0
  const totalStudentsMarked = new Set(attendance.map((item) => item.userId)).size
  const recentAttendance = attendance
    .slice()
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .slice(0, 2)

  useEffect(() => {
    fetchRecommendations()
    fetchAttendance()
  }, [])

  const fetchRecommendations = async () => {
    try {
      const data = await asyncStorage.get(STORES.RECOMMENDATIONS, user?.id)
      if (data) {
        setRecommendations(data)
      } else {
        // Set default recommendations
        const defaultRecs = {
          userId: user?.id,
          jobs: [
            { title: 'Software Engineer', company: 'Tech Corp', link: '#' },
            { title: 'Frontend Developer', company: 'Web Solutions', link: '#' }
          ],
          courses: [
            { title: 'React Mastery', provider: 'Udemy', link: '#' },
            { title: 'JavaScript Complete', provider: 'Coursera', link: '#' }
          ],
          careerPaths: [
            { title: 'Full Stack Developer', description: 'Build complete web apps' },
            { title: 'Frontend Specialist', description: 'Master UI/UX development' }
          ]
        }
        await asyncStorage.add(STORES.RECOMMENDATIONS, defaultRecs)
        setRecommendations(defaultRecs)
      }
    } catch (err) {
      console.error('Failed to fetch recommendations', err)
    }
  }

  const fetchAttendance = async () => {
    try {
      const allAttendance = await asyncStorage.getAll(STORES.ATTENDANCE)
      if (isAdmin) {
        setAttendance(allAttendance)
      } else {
        const userAttendance = allAttendance.filter((item) => item.userId === user?.id)
        setAttendance(userAttendance)
      }
    } catch (err) {
      console.error('Failed to fetch attendance', err)
    }
  }

  const openAttendanceDetail = () => {
    if (isAdmin) {
      navigate('/admin')
      return
    }
    navigate('/attendance-details')
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Dashboard</h1>

        <div className="dashboard-grid">
          <div className="card" onClick={() => navigate('/courses')} style={{ cursor: 'pointer' }}>
            <h3><FiBook /> My Courses</h3>
            <p style={{ textAlign: 'center', padding: '20px' }}>
              📚 Click to view your enrolled courses and progress.
            </p>
          </div>

          <div className="card" onClick={() => navigate('/results')} style={{ cursor: 'pointer' }}>
            <h3><FiAward /> Academic Results</h3>
            <p style={{ textAlign: 'center', padding: '20px' }}>
              🎓 Click to view your latest grades and GPA.
            </p>
          </div>

          <div className="card">
            <h3><FiBriefcase /> Job Recommendations</h3>
            {recommendations.jobs.length > 0 ? (
              <ul>
                {recommendations.jobs.map((job, i) => (
                  <li key={i}>
                    <strong>{job.title}</strong> at {job.company}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ textAlign: 'center', padding: '20px' }}>
                📄 Complete your profile to get personalized job recommendations
              </p>
            )}
          </div>

          <div className="card">
            <h3><FiBook /> Course Recommendations</h3>
            {recommendations.courses.length > 0 ? (
              <ul>
                {recommendations.courses.map((course, i) => (
                  <li key={i}>
                    <strong>{course.title}</strong> by {course.provider}
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ textAlign: 'center', padding: '20px' }}>
                🎓 Complete your profile to get tailored course suggestions
              </p>
            )}
          </div>

          <div className="card">
            <h3><FiTrendingUp /> Career Paths</h3>
            {recommendations.careerPaths.length > 0 ? (
              <ul>
                {recommendations.careerPaths.map((path, i) => (
                  <li key={i}>
                    <strong>{path.title}</strong>
                    <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {path.description}
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <p style={{ textAlign: 'center', padding: '20px' }}>
                🚀 Build your profile to discover exciting career paths
              </p>
            )}
          </div>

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
                  {recentAttendance.map((record) => (
                    <div key={record.id} className="attendance-recent-item">
                      <span>
                        {isAdmin ? `${record.name} - ${record.date}` : record.date}
                      </span>
                      <span className={`attendance-badge attendance-${record.status}`}>{record.status}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="attendance-empty">No attendance records yet.</p>
              )}
            </div>
            
            <div style={{ marginTop: '20px', textAlign: 'center' }}>
              <button 
                className="btn btn-primary" 
                onClick={openAttendanceDetail}
                style={{ width: '100%', padding: '10px' }}
              >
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
