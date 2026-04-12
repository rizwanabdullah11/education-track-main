import React, { useState } from 'react'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { FiBookOpen } from 'react-icons/fi'
import './Courses.css'

const coursesData = {
  "Computer Science": {
    1: [
      { code: "CS101", name: "Intro to Computing", credits: 3 },
      { code: "CS102", name: "Programming Fundamentals", credits: 4 },
      { code: "MT101", name: "Calculus I", credits: 3 },
      { code: "EG101", name: "English Composition", credits: 3 },
      { code: "PH101", name: "Applied Physics", credits: 3 }
    ],
    2: [
      { code: "CS103", name: "Object Oriented Prog.", credits: 4 },
      { code: "CS104", name: "Digital Logic Design", credits: 3 },
      { code: "MT102", name: "Calculus II", credits: 3 },
      { code: "IS101", name: "Islamic Studies", credits: 2 },
      { code: "EG102", name: "Communication Skills", credits: 3 }
    ],
    3: [
      { code: "CS201", name: "Data Structures", credits: 4 },
      { code: "CS202", name: "Computer Organization", credits: 3 },
      { code: "MT201", name: "Linear Algebra", credits: 3 },
      { code: "CS203", name: "Discrete Structures", credits: 3 },
      { code: "PK101", name: "Pakistan Studies", credits: 2 }
    ],
    4: [
      { code: "CS204", name: "Design & Analysis of Algorithms", credits: 3 },
      { code: "CS205", name: "Operating Systems", credits: 4 },
      { code: "CS206", name: "Database Systems", credits: 4 },
      { code: "MT202", name: "Probability & Statistics", credits: 3 },
      { code: "MG201", name: "Principals of Management", credits: 3 }
    ],
    5: [
      { code: "CS301", name: "Compiler Construction", credits: 3 },
      { code: "CS302", name: "Computer Networks", credits: 4 },
      { code: "CS303", name: "Software Engineering", credits: 3 },
      { code: "CS304", name: "Theory of Automata", credits: 3 },
      { code: "EL301", name: "CS Elective I", credits: 3 }
    ],
    6: [
      { code: "CS305", name: "Artificial Intelligence", credits: 4 },
      { code: "CS306", name: "Web Engineering", credits: 3 },
      { code: "CS307", name: "Information Security", credits: 3 },
      { code: "EL302", name: "CS Elective II", credits: 3 },
      { code: "MG301", name: "Professional Practices", credits: 3 }
    ],
    7: [
      { code: "CS401", name: "Final Year Project I", credits: 3 },
      { code: "CS402", name: "Parallel & Distributed Comp.", credits: 3 },
      { code: "EL401", name: "CS Elective III", credits: 3 },
      { code: "EL402", name: "CS Elective IV", credits: 3 },
      { code: "HM401", name: "Tech. & Business Writing", credits: 3 }
    ],
    8: [
      { code: "CS403", name: "Final Year Project II", credits: 3 },
      { code: "EL403", name: "CS Elective V", credits: 3 },
      { code: "EL404", name: "CS Elective VI", credits: 3 },
      { code: "MG401", name: "Human Resource Mgmt", credits: 3 },
      { code: "HM402", name: "Psychology / Sociology", credits: 3 }
    ]
  },
  "Software Engineering": {
    1: [
      { code: "SE101", name: "Intro to ICT", credits: 3 },
      { code: "CS102", name: "Programming Fundamentals", credits: 4 },
      { code: "MT101", name: "Calculus I", credits: 3 },
      { code: "EG101", name: "English Composition", credits: 3 },
      { code: "PH101", name: "Applied Physics", credits: 3 }
    ],
    2: [
      { code: "CS103", name: "Object Oriented Prog.", credits: 4 },
      { code: "SE102", name: "Software Engineering", credits: 3 },
      { code: "MT201", name: "Linear Algebra", credits: 3 },
      { code: "IS101", name: "Islamic Studies", credits: 2 },
      { code: "EG102", name: "Communication Skills", credits: 3 }
    ],
    3: [
      { code: "CS201", name: "Data Structures", credits: 4 },
      { code: "SE201", name: "SW Req. Engineering", credits: 3 },
      { code: "SE202", name: "HCI", credits: 3 },
      { code: "CS203", name: "Discrete Structures", credits: 3 },
      { code: "PK101", name: "Pakistan Studies", credits: 2 }
    ],
    4: [
      { code: "CS205", name: "Operating Systems", credits: 4 },
      { code: "CS206", name: "Database Systems", credits: 4 },
      { code: "SE203", name: "SW Design & Architecture", credits: 3 },
      { code: "MT202", name: "Probability & Statistics", credits: 3 },
      { code: "MG201", name: "Principals of Management", credits: 3 }
    ],
    5: [
      { code: "SE301", name: "SW Construction & Dev", credits: 3 },
      { code: "CS302", name: "Computer Networks", credits: 4 },
      { code: "SE302", name: "SW Quality Engineering", credits: 3 },
      { code: "MG301", name: "Professional Practices", credits: 3 },
      { code: "EL301", name: "SE Elective I", credits: 3 }
    ],
    6: [
      { code: "SE303", name: "Web Engineering", credits: 3 },
      { code: "SE304", name: "Information Security", credits: 3 },
      { code: "SE305", name: "SW Project Management", credits: 3 },
      { code: "EL302", name: "SE Elective II", credits: 3 },
      { code: "EL303", name: "SE Elective III", credits: 3 }
    ],
    7: [
      { code: "SE401", name: "Final Year Project I", credits: 3 },
      { code: "HM401", name: "Tech. & Business Writing", credits: 3 },
      { code: "EL401", name: "SE Elective IV", credits: 3 },
      { code: "EL402", name: "SE Elective V", credits: 3 },
      { code: "EL403", name: "SE Elective VI", credits: 3 }
    ],
    8: [
      { code: "SE402", name: "Final Year Project II", credits: 3 },
      { code: "EL404", name: "SE Elective VII", credits: 3 },
      { code: "EL405", name: "SE Elective VIII", credits: 3 },
      { code: "MG401", name: "Human Resource Mgmt", credits: 3 },
      { code: "HM402", name: "Psychology / Sociology", credits: 3 }
    ]
  }
}

function Courses() {
  const { user } = useAuthStore()
  const [selectedDept, setSelectedDept] = useState(user?.department || "Computer Science")
  const [selectedSemester, setSelectedSemester] = useState(user?.role === 'student' ? user?.semester || 'All' : 'All')
  
  const allSemesters = [1, 2, 3, 4, 5, 6, 7, 8]
  const semestersToDisplay = selectedSemester === 'All' ? allSemesters : [Number(selectedSemester)]
  const currentProgram = coursesData[selectedDept]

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
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Software Engineering">Software Engineering</option>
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
                <select
                  value={selectedSemester}
                  onChange={(e) => setSelectedSemester(e.target.value)}
                >
                  <option value="All">All Semesters</option>
                  {allSemesters.map(s => (
                    <option key={s} value={s}>Semester {s}</option>
                  ))}
                </select>
              )}
            </div>
          </div>
        </div>

        <div className="semesters-grid" style={{ gridTemplateColumns: semestersToDisplay.length === 1 ? '1fr' : undefined }}>
          {semestersToDisplay.map(semester => (
            <div className="semester-card" key={semester}>
              <h3 className="semester-header">
                <FiBookOpen /> Semester {semester}
              </h3>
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
                    {currentProgram[semester].map((course, idx) => (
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
          ))}
        </div>
      </div>
    </div>
  )
}

export default Courses
