import React from 'react'
import Navbar from '../components/Navbar'
import './Courses.css'

function Courses() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>My Courses</h1>
        <div className="courses-grid">
          <div className="card">
            <h3>Introduction to React</h3>
            <p>Learn the basics of React and component-driven architecture.</p>
            <div className="course-progress">
              <span>Progress: 40%</span>
              <div className="progress-bar"><div className="progress-fill" style={{ width: '40%' }}></div></div>
            </div>
          </div>
          <div className="card">
            <h3>Advanced JavaScript</h3>
            <p>Deep dive into ES6+, closures, async programming, and more.</p>
            <div className="course-progress">
              <span>Progress: 85%</span>
              <div className="progress-bar"><div className="progress-fill" style={{ width: '85%' }}></div></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Courses
