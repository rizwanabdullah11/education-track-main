import React, { useEffect, useState } from 'react'
import { FiCalendar, FiClock, FiCheckCircle, FiXCircle, FiCamera } from 'react-icons/fi'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './AttendanceDetails.css'

function AttendanceDetails() {
  const [attendance, setAttendance] = useState([])
  const { user } = useAuthStore()

  useEffect(() => {
    fetchAttendance()
  }, [])

  const fetchAttendance = async () => {
    try {
      const allAttendance = await asyncStorage.getAll(STORES.ATTENDANCE)
      const userAttendance = allAttendance
        .filter((item) => item.userId === user?.id)
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      setAttendance(userAttendance)
    } catch (err) {
      console.error('Failed to fetch attendance', err)
    }
  }

  const presentCount = attendance.filter((item) => item.status === 'present').length
  const absentCount = attendance.filter((item) => item.status === 'absent').length
  const attendanceRate = attendance.length > 0 ? Math.round((presentCount / attendance.length) * 100) : 0

  return (
    <div>
      <Navbar />
      <div className="container attendance-details-container">
        <div className="attendance-header">
          <h1>My Attendance History</h1>
        </div>

        <div className="dashboard-grid">
          <div className="card stats-card">
            <h3><FiCalendar /> Attendance Summary</h3>
            <div className="attendance-summary-grid">
              <div className="attendance-stat">
                <div className="attendance-value">{attendance.length}</div>
                <div className="attendance-label">Total Days</div>
              </div>
              <div className="attendance-stat">
                <div className="attendance-value">{presentCount}</div>
                <div className="attendance-label">Present</div>
              </div>
              <div className="attendance-stat">
                <div className="attendance-value">{absentCount}</div>
                <div className="attendance-label">Absent</div>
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
          </div>
        </div>

        <div className="card attendance-history-card">
          <h2>Detailed Records</h2>
          {attendance.length > 0 ? (
            <div className="attendance-table-wrapper">
              <table className="attendance-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((record) => {
                    const dateObj = new Date(record.timestamp)
                    const timeString = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    const isPresent = record.status === 'present'
                    return (
                      <tr key={record.id || record.timestamp}>
                        <td>
                          <div className="date-cell">
                            <FiCalendar className="icon-subtle" />
                            {record.date}
                          </div>
                        </td>
                        <td>
                          <div className="time-cell">
                            <FiClock className="icon-subtle" />
                            {timeString}
                          </div>
                        </td>
                        <td>
                          <span className={`status-badge ${isPresent ? 'status-present' : 'status-absent'}`}>
                            {isPresent ? <FiCheckCircle /> : <FiXCircle />}
                            {record.status.charAt(0).toUpperCase() + record.status.slice(1)}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="empty-state">
              <p>No attendance records found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AttendanceDetails
