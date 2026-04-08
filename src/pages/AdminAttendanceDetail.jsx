import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminAttendanceDetail.css'

function AdminAttendanceDetail() {
  const { studentId } = useParams()
  const [student, setStudent] = useState(null)
  const [records, setRecords] = useState([])

  useEffect(() => {
    fetchStudentDetail()
  }, [studentId])

  const fetchStudentDetail = async () => {
    try {
      const [allUsers, allAttendance] = await Promise.all([
        asyncStorage.getAll(STORES.USERS),
        asyncStorage.getAll(STORES.ATTENDANCE)
      ])

      const matchedStudent = allUsers.find((user) => Number(user.id) === Number(studentId))
      setStudent(matchedStudent || null)

      const studentRecords = allAttendance
        .filter((record) => Number(record.userId) === Number(studentId))
        .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      setRecords(studentRecords)
    } catch (err) {
      console.error('Failed to fetch attendance detail')
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container attendance-detail-container">
        <div className="detail-header">
          <h1>{student?.name || 'Student'} Attendance Detail</h1>
          <Link to="/admin" className="btn">Back to Admin</Link>
        </div>

        <div className="card">
          <p style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>
            Roll Number: {student?.rollNumber || '-'}
          </p>
          {records.length > 0 ? (
            <div className="image-grid">
              {records.map((record) => (
                <div key={record.id} className="image-card">
                  {record.imageData ? (
                    <img src={record.imageData} alt={`${record.name} attendance`} />
                  ) : (
                    <div className="image-placeholder">No image</div>
                  )}
                  <p>{record.date}</p>
                </div>
              ))}
            </div>
          ) : (
            <p>No attendance images found for this student.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default AdminAttendanceDetail
