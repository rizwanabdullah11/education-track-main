import React, { useEffect, useState } from 'react'
import { FiUsers, FiCalendar, FiBarChart } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './AdminDashboard.css'

const DEFAULT_DEPARTMENTS = ['Computer Science', 'Software Engineering']

function AdminDashboard() {
  const [users, setUsers] = useState([])
  const [attendance, setAttendance] = useState([])
  const [departments, setDepartments] = useState([])
  const [courses, setCourses] = useState([])
  const [newDepartment, setNewDepartment] = useState('')
  const [courseForm, setCourseForm] = useState({
    departmentId: '',
    semester: 1,
    title: ''
  })
  const [stats, setStats] = useState({ totalUsers: 0, totalAttendance: 0 })

  useEffect(() => {
    initializeData()
  }, [])

  const initializeData = async () => {
    await ensureBaseAcademicData()
    await Promise.all([fetchUsers(), fetchAttendance(), fetchDepartments(), fetchCourses()])
  }

  const ensureBaseAcademicData = async () => {
    const existingDepartments = await asyncStorage.getAll(STORES.DEPARTMENTS)
    let finalDepartments = existingDepartments

    if (existingDepartments.length === 0) {
      for (const name of DEFAULT_DEPARTMENTS) {
        try {
          await asyncStorage.add(STORES.DEPARTMENTS, { name })
        } catch (err) {
          // Ignore duplicate department insert on refresh/race.
        }
      }
      finalDepartments = await asyncStorage.getAll(STORES.DEPARTMENTS)
    }

    const existingCourses = await asyncStorage.getAll(STORES.COURSES)
    if (existingCourses.length > 0) return

    for (const department of finalDepartments) {
      for (let semester = 1; semester <= 8; semester += 1) {
        for (let index = 1; index <= 5; index += 1) {
          await asyncStorage.add(STORES.COURSES, {
            departmentId: department.id,
            semester,
            title: `${department.name} - Semester ${semester} Course ${index}`
          })
        }
      }
    }
  }

  const fetchUsers = async () => {
    try {
      const allUsers = await asyncStorage.getAll(STORES.USERS)
      const sanitizedUsers = allUsers.map(u => ({ 
        id: u.id, 
        name: u.name, 
        email: u.email, 
        role: u.role 
      }))
      setUsers(sanitizedUsers)
      setStats(prev => ({ ...prev, totalUsers: sanitizedUsers.length }))
    } catch (err) {
      console.error('Failed to fetch users')
    }
  }

  const fetchAttendance = async () => {
    try {
      const allAttendance = await asyncStorage.getAll(STORES.ATTENDANCE)
      setAttendance(allAttendance)
      setStats(prev => ({ ...prev, totalAttendance: allAttendance.length }))
    } catch (err) {
      console.error('Failed to fetch attendance')
    }
  }

  const fetchDepartments = async () => {
    try {
      const allDepartments = await asyncStorage.getAll(STORES.DEPARTMENTS)
      setDepartments(allDepartments)
      if (allDepartments.length > 0 && !courseForm.departmentId) {
        setCourseForm((prev) => ({ ...prev, departmentId: allDepartments[0].id }))
      }
    } catch (err) {
      console.error('Failed to fetch departments')
    }
  }

  const fetchCourses = async () => {
    try {
      const allCourses = await asyncStorage.getAll(STORES.COURSES)
      setCourses(allCourses)
    } catch (err) {
      console.error('Failed to fetch courses')
    }
  }

  const addDepartment = async (e) => {
    e.preventDefault()
    if (!newDepartment.trim()) return
    try {
      await asyncStorage.add(STORES.DEPARTMENTS, { name: newDepartment.trim() })
      setNewDepartment('')
      fetchDepartments()
    } catch (err) {
      alert('Department already exists or cannot be added')
    }
  }

  const addCourse = async (e) => {
    e.preventDefault()
    if (!courseForm.departmentId || !courseForm.title.trim()) return
    try {
      await asyncStorage.add(STORES.COURSES, {
        departmentId: Number(courseForm.departmentId),
        semester: Number(courseForm.semester),
        title: courseForm.title.trim()
      })
      setCourseForm((prev) => ({ ...prev, title: '' }))
      fetchCourses()
    } catch (err) {
      alert('Unable to add course')
    }
  }

  const updateAttendanceStatus = async (record, status) => {
    try {
      await asyncStorage.update(STORES.ATTENDANCE, { ...record, status })
      fetchAttendance()
    } catch (err) {
      alert('Unable to update attendance')
    }
  }

  const deleteAttendance = async (id) => {
    try {
      await asyncStorage.delete(STORES.ATTENDANCE, id)
      fetchAttendance()
    } catch (err) {
      alert('Unable to delete attendance')
    }
  }

  const getDepartmentName = (departmentId) => {
    return departments.find((department) => department.id === departmentId)?.name || 'Unknown Department'
  }

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Admin Dashboard</h1>
        
        <div className="admin-stats">
          <div className="card stat-card">
            <h3>Total Users</h3>
            <div className="stat-value">{stats.totalUsers}</div>
            <div className="stat-label">Registered</div>
          </div>
          <div className="card stat-card">
            <h3>Attendance Records</h3>
            <div className="stat-value">{stats.totalAttendance}</div>
            <div className="stat-label">Total Entries</div>
          </div>
          <div className="card stat-card">
            <h3>Active Today</h3>
            <div className="stat-value">
              {attendance.filter(a => a.date === new Date().toISOString().split('T')[0]).length}
            </div>
            <div className="stat-label">Present</div>
          </div>
        </div>

        <div className="admin-section">
          <h2><FiUsers /> All Users</h2>
          <div className="card">
            {users.length > 0 ? (
              <div className="user-list">
                {users.map(user => (
                  <div key={user.id} className="user-item">
                    <div>
                      <strong>{user.name}</strong>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{user.email}</div>
                    </div>
                    <span className="user-badge">{user.role}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                👥 No users registered yet
              </p>
            )}
          </div>
        </div>

        <div className="admin-section">
          <h2><FiCalendar /> Recent Attendance</h2>
          <div className="card">
            {attendance.length > 0 ? (
              <div className="attendance-list">
                {attendance.slice(-20).reverse().map((record) => (
                  <div key={record.id} className="attendance-item">
                    <div>
                      <strong>{record.name}</strong>
                      <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{record.date}</div>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <span className="user-badge">{record.status}</span>
                      <button className="btn" onClick={() => updateAttendanceStatus(record, 'present')}>Present</button>
                      <button className="btn" onClick={() => updateAttendanceStatus(record, 'absent')}>Absent</button>
                      <button className="btn" onClick={() => deleteAttendance(record.id)}>Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', padding: '40px', color: 'var(--text-secondary)' }}>
                📅 No attendance records yet
              </p>
            )}
          </div>
        </div>

        <div className="admin-section">
          <h2><FiBarChart /> Department Management</h2>
          <div className="card">
            <form onSubmit={addDepartment}>
              <div className="form-group">
                <label>Create Department</label>
                <input
                  value={newDepartment}
                  onChange={(e) => setNewDepartment(e.target.value)}
                  placeholder="Department name"
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Department</button>
            </form>
            <div style={{ marginTop: '16px' }}>
              {departments.map((department) => (
                <div key={department.id} className="user-item">
                  <strong>{department.name}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="admin-section">
          <h2>Course Management</h2>
          <div className="card">
            <form onSubmit={addCourse}>
              <div className="form-group">
                <label>Department</label>
                <select
                  value={courseForm.departmentId}
                  onChange={(e) => setCourseForm((prev) => ({ ...prev, departmentId: Number(e.target.value) }))}
                >
                  {departments.map((department) => (
                    <option key={department.id} value={department.id}>{department.name}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Semester</label>
                <select
                  value={courseForm.semester}
                  onChange={(e) => setCourseForm((prev) => ({ ...prev, semester: Number(e.target.value) }))}
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>Semester {i + 1}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Course Title</label>
                <input
                  value={courseForm.title}
                  onChange={(e) => setCourseForm((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Manual course name"
                />
              </div>
              <button type="submit" className="btn btn-primary">Add Course</button>
            </form>

            <div style={{ marginTop: '20px' }}>
              <h3>All Courses</h3>
              <div className="attendance-list">
                {courses.slice().sort((a, b) => a.semester - b.semester).map((course) => (
                  <div key={course.id} className="attendance-item">
                    <div>
                      <strong>{course.title}</strong>
                      <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                        {getDepartmentName(course.departmentId)} - Semester {course.semester}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard
