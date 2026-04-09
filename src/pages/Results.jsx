import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { FiUsers } from 'react-icons/fi'
import './Results.css'
import './AdminDashboard.css' // Reuse student list box styling

function Results() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [students, setStudents] = useState([])

  useEffect(() => {
    if (user?.role === 'admin') {
      const fetchStudents = async () => {
        try {
          const allUsers = await asyncStorage.getAll(STORES.USERS)
          const studentUsers = allUsers.filter(u => u.role === 'student')
          setStudents(studentUsers)
        } catch (err) {
          console.error("Failed to fetch students");
        }
      }
      fetchStudents()
    }
  }, [user])

  if (user?.role === 'admin') {
    return (
      <div>
        <Navbar />
        <div className="container">
          <h1>Student Results Management</h1>
          
          <div className="admin-section" style={{ marginTop: '30px' }}>
            <h2><FiUsers /> Select Student to View Results</h2>
            <div className="card">
              {students.length > 0 ? (
                <div className="student-grid">
                  {students.map((student) => (
                    <button
                      key={student.id}
                      className="student-box"
                      onClick={() => navigate(`/results/${student.id}`)}
                    >
                      <strong>{student.rollNumber || 'No Roll Number'}</strong>
                      <span>{student.name}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <p style={{ color: 'var(--text-secondary)' }}>No students enrolled yet.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Student View (Standard Results Page)
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>My Academic Results</h1>
        <div className="results-container">
          <div className="card result-card">
            <div className="result-header">
              <h3>Fall Semester 2026</h3>
              <span className="badge">GPA: 3.8</span>
            </div>
            <ul className="result-list">
              <li>
                <span>Introduction to React</span>
                <strong>A</strong>
              </li>
              <li>
                <span>Advanced JavaScript</span>
                <strong>A-</strong>
              </li>
              <li>
                <span>Data Structures</span>
                <strong>B+</strong>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Results
