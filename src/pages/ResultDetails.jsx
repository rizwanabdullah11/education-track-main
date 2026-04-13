import React from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { USERS, RESULTS } from '../utils/staticData'
import { FiAward } from 'react-icons/fi'
import './Results.css'

function ResultDetails() {
  const { studentId } = useParams()
  const navigate = useNavigate()

  const student = USERS.find(u => u.id === Number(studentId))
  const results = RESULTS
    .filter(r => r.studentEmail === student?.email)
    .sort((a, b) => a.semester - b.semester)

  if (!student) {
    return <div><Navbar /><div className="container"><p>Student not found.</p></div></div>
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <button className="btn" onClick={() => navigate(-1)} style={{ marginBottom: '20px', padding: '8px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}>
          &larr; Back
        </button>
        <h1>Academic Results: {student.name} ({student.rollNumber})</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{student.department} — Semester {student.semester}</p>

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
                    <tr><th>Course Code</th><th>Course Name</th><th>Cr. Hr</th><th>Marks</th><th>Grade</th></tr>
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
            <p style={{ color: 'var(--text-secondary)' }}>No results available for this student.</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default ResultDetails
