import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './Results.css'

function ResultDetails() {
  const { studentId } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)

  useEffect(() => {
    const fetchStudent = async () => {
      const allUsers = await asyncStorage.getAll(STORES.USERS)
      const found = allUsers.find(u => u.id == studentId) // loose equality for string/number match
      setStudent(found)
    }
    fetchStudent()
  }, [studentId])

  if (!student) {
    return (
      <div>
        <Navbar />
        <div className="container">
          <p>Loading student details...</p>
        </div>
      </div>
    )
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <button className="btn" onClick={() => navigate(-1)} style={{ marginBottom: '20px', padding: '8px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}>
          &larr; Back to List
        </button>
        <h1>Academic Results: {student.name} ({student.rollNumber})</h1>
        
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

export default ResultDetails
