import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { FiUsers, FiAward } from 'react-icons/fi'
import './Results.css'
import './AdminDashboard.css'

function Results() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [students, setStudents] = useState([])
  const [results, setResults] = useState([])

  useEffect(() => {
    if (user?.role === 'admin') {
      asyncStorage.getAll(STORES.USERS)
        .then(all => setStudents(all.filter(u => u.role === 'student')))
        .catch(console.error)
    } else {
      asyncStorage.getAll(STORES.RESULTS)
        .then(all => {
          const mine = all
            .filter(r => r.studentEmail === user?.email && r.semester < user?.semester)
            .sort((a, b) => a.semester - b.semester)
          setResults(mine)
        })
        .catch(console.error)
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

  // Student View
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
                      <th>Course Code</th>
                      <th>Course Name</th>
                      <th>Cr. Hr</th>
                      <th>Marks</th>
                      <th>Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.courses.map((course, idx) => (
                      <tr key={idx}>
                        <td><strong>{course.code}</strong></td>
                        <td>{course.name}</td>
                        <td>{course.credits}</td>
                        <td style={{ color: 'var(--text-secondary)' }}>{course.marks}/100</td>
                        <td>
                          <strong style={{
                            color: course.grade.startsWith('A') ? '#22c55e'
                              : course.grade.startsWith('B') ? 'var(--primary-color)'
                              : '#f59e0b'
                          }}>
                            {course.grade}
                          </strong>
                        </td>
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
