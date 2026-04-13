import React from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { USERS, RESULTS } from '../utils/staticData'
import { FiUsers, FiAward } from 'react-icons/fi'
import './Results.css'
import './AdminDashboard.css'

function Results() {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  if (user?.role === 'admin') {
    const students = USERS.filter(u => u.role === 'student')
    return (
      <div>
        <Navbar />
        <div className="container">
          <h1>Student Results Management</h1>
          <div className="admin-section" style={{ marginTop: '30px' }}>
            <h2><FiUsers /> Select Student to View Results</h2>
            <div className="card">
              <div className="student-grid">
                {students.map(s => (
                  <button key={s.id} className="student-box" onClick={() => navigate(`/results/${s.id}`)}>
                    <strong>{s.rollNumber || 'No Roll Number'}</strong>
                    <span>{s.name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Student — show completed semesters only (semester < current)
  const results = RESULTS
    .filter(r => r.studentEmail === user?.email && r.semester < user?.semester)
    .sort((a, b) => a.semester - b.semester)

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>My Academic Results</h1>
        {results.length > 0 ? (
          <div className="results-semesters-grid">
            {results.map(result => (
              <div className="results-semester-card" key={result.id}>
                <h3 className="results-semester-header">
                  <FiAward /> Semester {result.semester}
                  <span style={{ marginLeft: 'auto', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    GPA: <strong style={{ color: 'var(--primary-color)' }}>{result.gpa}</strong>
                    &nbsp;&nbsp;CGPA: <strong style={{ color: 'var(--primary-color)' }}>{result.cgpa}</strong>
                  </span>
                </h3>
                <table className="results-table">
                  <thead>
                    <tr>
                      <th>Course Code</th><th>Course Name</th><th>Cr. Hr</th><th>Marks</th><th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.courses.map((c, i) => (
                      <tr key={i}>
                        <td><strong>{c.code}</strong></td>
                        <td>{c.name}</td>
                        <td>{c.credits}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{c.marks}/100</td>
                        <td><strong style={{ color: c.grade.startsWith('A') ? '#22c55e' : c.grade.startsWith('B') ? 'var(--primary-color)' : '#f59e0b' }}>{c.grade}</strong></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ))}
          </div>
        ) : (
          <div className="card" style={{ marginTop: '20px', padding: '20px' }}>
            <p style={{ color: 'var(--text-secondary)' }}>No results available yet.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Results
