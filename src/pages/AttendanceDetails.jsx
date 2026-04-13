import React from 'react'
import { FiCalendar, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { ATTENDANCE } from '../utils/staticData'
import './AttendanceDetails.css'

function AttendanceDetails() {
  const { user } = useAuthStore()
  const attendance = ATTENDANCE
    .filter(i => i.userEmail === user?.email)
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

  const presentCount = attendance.filter(i => i.status === 'present').length
  const absentCount = attendance.filter(i => i.status === 'absent').length
  const attendanceRate = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0

  return (
    <div>
      <Navbar />
      <div className="container attendance-details-container">
        <div className="attendance-header"><h1>My Attendance History</h1></div>

        <div className="dashboard-grid">
          <div className="card stats-card">
            <h3><FiCalendar /> Attendance Summary</h3>
            <div className="attendance-summary-grid">
              <div className="attendance-stat"><div className="attendance-value">{attendance.length}</div><div className="attendance-label">Total Days</div></div>
              <div className="attendance-stat"><div className="attendance-value">{presentCount}</div><div className="attendance-label">Present</div></div>
              <div className="attendance-stat"><div className="attendance-value">{absentCount}</div><div className="attendance-label">Absent</div></div>
            </div>
            <div className="attendance-progress">
              <div className="attendance-progress-head"><span>Attendance Rate</span><strong>{attendanceRate}%</strong></div>
              <div className="attendance-progress-track"><div className="attendance-progress-fill" style={{ width: `${attendanceRate}%` }} /></div>
            </div>
          </div>
        </div>

        <div className="card attendance-history-card">
          <h2>Detailed Records</h2>
          {attendance.length > 0 ? (
            <div className="attendance-table-wrapper">
              <table className="attendance-table">
                <thead><tr><th>Date</th><th>Time</th><th>Status</th></tr></thead>
                <tbody>
                  {attendance.map(record => {
                    const time = new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    const isPresent = record.status === 'present'
                    return (
                      <tr key={record.id}>
                        <td><div className="date-cell"><FiCalendar className="icon-subtle" />{record.date}</div></td>
                        <td><div className="time-cell"><FiClock className="icon-subtle" />{time}</div></td>
                        <td>
                          <span className={`status-badge ${isPresent ? 'status-present' : 'status-absent'}`}>
                            {isPresent ? <FiCheckCircle /> : <FiXCircle />}
                            {isPresent ? 'Present' : 'Absent'}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state"><p>No attendance records found.</p></div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AttendanceDetails
