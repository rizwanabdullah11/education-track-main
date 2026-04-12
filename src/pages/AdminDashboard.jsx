import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminDashboard.css'
import './Dashboard.css'

function AdminDashboard() {
  const navigate = useNavigate()
  const [students, setStudents] = useState([])

  useEffect(() => {
    asyncStorage.getAll(STORES.USERS)
      .then(all => setStudents(all.filter(u => u.role === 'student')))
      .catch(console.error)
  }, [])

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Admin Control Center</h1>

        <div className="hero-cards-container">
          <div className="hero-card hero-card-bg-1 interactive-card" onClick={() => navigate('/courses')}>
            <div className="hero-icon-wrapper">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
            </div>
            <div className="hero-content">
              <h2>Curriculum & Courses</h2>
              <p>Manage department subjects</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">All Departments</span>
              <span className="hero-stat">8 Semesters</span>
            </div>
          </div>

          <div className="hero-card hero-card-bg-2 interactive-card" onClick={() => navigate('/results')}>
            <div className="hero-icon-wrapper">
              <svg stroke="currentColor" fill="none" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round" height="1em" width="1em" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>
            </div>
            <div className="hero-content">
              <h2>Student Results</h2>
              <p>Audit and manage CGPAs</p>
            </div>
            <div className="hero-stats">
              <span className="hero-stat">{students.length} Students</span>
              <span className="hero-stat">Edit Access</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
