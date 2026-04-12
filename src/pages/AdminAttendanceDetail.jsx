import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiCalendar, FiClock, FiCheckCircle, FiXCircle } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminAttendanceDetail.css'
import './AttendanceDetails.css'

function AdminAttendanceDetail() {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [records, setRecords] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [allUsers, allAttendance] = await Promise.all([
          asyncStorage.getAll(STORES.USERS),
          asyncStorage.getAll(STORES.ATTENDANCE)
        ])
        const found = allUsers.find(u => Number(u.id) === Number(studentId))
        setStudent(found || null)

        const studentRecords = allAttendance
          .filter(r => r.userEmail === found?.email || Number(r.userId) === Number(studentId))
          .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
        setRecords(studentRecords)
      } catch (err) {
        console.error('Failed to fetch attendance detail')
      }
    }
    fetchData()
  }, [studentId])

  const presentCount = records.filter(r => r.status === 'present').length
  const absentCount = records.filter(r => r.status === 'absent').length
  const rate = records.length > 0 ? Math.round((presentCount / records.length) * 100) : 0

  return (
    <div>
      <Navbar />
      <div className="container attendance-detail-container">
        <div className="detail-header">
          <h1>{student?.name || 'Student'} — Attendance Detail</h1>
          <button
            className="btn"
            onClick={() => navigate(-1)}
            style={{ padding: '8px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}
          >
            &larr; Back
          </button>
        </div>

        <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>
          {student?.rollNumber} &mdash; {student?.department} &mdash; Semester {student?.semester}
        </p>

        {/* Summary */}
        <div className="card stats-card" style={{ marginBottom: '24px' }}>
          <h3><FiCalendar /> Attendance Summary</h3>
          <div className="attendance-summary-grid">
            <div className="attendance-stat">
              <div className="attendance-value">{records.length}</div>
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
              <strong>{rate}%</strong>
            </div>
            <div className="attendance-progress-track">
              <div className="attendance-progress-fill" style={{ width: `${rate}%` }} />
            </div>
          </div>
        </div>

        {/* Records table */}
        <div className="card attendance-history-card">
          <h2>Detailed Records</h2>
          {records.length > 0 ? (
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
                  {records.map(record => {
                    const time = new Date(record.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    const isPresent = record.status === 'present'
                    return (
                      <tr key={record.id || record.timestamp}>
                        <td><FiCalendar style={{ marginRight: 6, opacity: 0.5 }} />{record.date}</td>
                        <td><FiClock style={{ marginRight: 6, opacity: 0.5 }} />{time}</td>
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
            <div className="empty-state">
              <p>No attendance records found for this student.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminAttendanceDetail
