import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { coursesData } from '../utils/coursesData'
import { FiBookOpen } from 'react-icons/fi'
import './Courses.css'

function Courses() {
  const { user } = useAuthStore()
  const [selectedDept, setSelectedDept] = useState(user?.department || 'Computer Science')
  const [selectedSemester, setSelectedSemester] = useState(user?.role === 'student' ? user?.semester || 'All' : 'All')

  const allSemesters = [1, 2, 3, 4, 5, 6, 7, 8]
  const semestersToDisplay = selectedSemester === 'All' ? allSemesters : [Number(selectedSemester)]
  const allDepts = Object.keys(coursesData)
  const currentProgram = coursesData[selectedDept] || {}

  return (
    <div>
      <Navbar />
      <div className="container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
          <h1>My Courses Dashboard</h1>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <div className="department-selector" style={{ marginBottom: 0 }}>
              <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Department:</label>
              {user?.role === 'student' ? (
                <span style={{ padding: '8px 16px', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', color: 'var(--text-color)', display: 'inline-block' }}>
                  {selectedDept}
                </span>
              ) : (
                <select value={selectedDept} onChange={e => setSelectedDept(e.target.value)}>
                  {allDepts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              )}
            </div>
            <div className="department-selector" style={{ marginBottom: 0 }}>
              <label style={{ marginRight: '10px', fontWeight: 'bold' }}>Semester:</label>
              {user?.role === 'student' ? (
                <span style={{ padding: '8px 16px', background: 'var(--bg-secondary)', borderRadius: '8px', border: '1px solid var(--border-color)', color: 'var(--text-color)', display: 'inline-block' }}>
                  Semester {selectedSemester}
                </span>
              ) : (
                <select value={selectedSemester} onChange={e => setSelectedSemester(e.target.value)}>
                  <option value="All">All Semesters</option>
                  {allSemesters.map(s => <option key={s} value={s}>Semester {s}</option>)}
                </select>
              )}
            </div>
          </div>
        </div>

        <div className="semesters-grid" style={{ gridTemplateColumns: semestersToDisplay.length === 1 ? '1fr' : undefined }}>
          {semestersToDisplay.map(semester => {
            const courses = currentProgram[semester] || []
            if (courses.length === 0) return null
            return (
              <div className="semester-card" key={semester}>
                <h3 className="semester-header"><FiBookOpen /> Semester {semester}</h3>
                <div className="table-responsive">
                  <table className="course-table">
                    <thead>
                      <tr>
                        <th style={{ width: '25%' }}>Course Code</th>
                        <th style={{ width: '55%' }}>Course Name</th>
                        <th style={{ width: '20%' }}>Cr. Hr</th>
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course, idx) => (
                        <tr key={idx}>
                          <td><strong>{course.code}</strong></td>
                          <td>{course.name}</td>
                          <td>{course.credits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default Courses
