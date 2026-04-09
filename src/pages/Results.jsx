import React from 'react'
import Navbar from '../components/Navbar'
import './Results.css'

function Results() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Academic Results</h1>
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
