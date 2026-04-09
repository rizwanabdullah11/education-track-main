import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock } from 'react-icons/fi'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import './Auth.css'

function Register() {
  const [formData, setFormData] = useState({
    username: '',
    name: '',
    email: '',
    password: '',
    role: 'student',
    department: 'Computer Science',
    rollNumber: '',
    semester: 1
  })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      // Check for duplicate email
      const existingEmail = await asyncStorage.getByIndex(STORES.USERS, 'email', formData.email.trim())
      if (existingEmail) {
        setError('Email already registered')
        return
      }

      // Check for duplicate username
      const existingUsername = await asyncStorage.getByIndex(STORES.USERS, 'username', formData.username.trim())
      if (existingUsername) {
        setError('Username already taken')
        return
      }

      if (formData.role === 'student' && !formData.rollNumber.trim()) {
        setError('Roll number is required for students')
        return
      }

      const payload = {
        username: formData.username.trim(),
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
        department: formData.department,
        rollNumber: formData.role === 'student' ? formData.rollNumber.trim() : '',
        semester: formData.role === 'student' ? Number(formData.semester) : null
      }

      await asyncStorage.add(STORES.USERS, payload)
      navigate('/login')
    } catch (err) {
      const msg = err?.message || ''
      if (msg.includes('unique') || msg.includes('already exists') || err?.name === 'ConstraintError') {
        setError('Username or email already registered')
      } else {
        setError('Registration failed. Please try again.')
      }
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card card">
        <h2>Register for Future Track AI</h2>
        {error && <div className="error-message">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label><FiUser /> Username</label>
            <input
              type="text"
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              placeholder="Enter username"
              required
            />
          </div>
          <div className="form-group">
            <label><FiUser /> Name</label>
            <input 
              type="text" 
              value={formData.name} 
              onChange={(e) => setFormData({...formData, name: e.target.value})} 
              placeholder="Enter your full name"
              required 
            />
          </div>
          <div className="form-group">
            <label><FiMail /> Email</label>
            <input 
              type="email" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              placeholder="Enter your email address"
              required 
            />
          </div>
          <div className="form-group">
            <label><FiLock /> Password</label>
            <input 
              type="password" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              placeholder="Create a strong password"
              required 
            />
          </div>
          <div className="form-group">
            <label>Role</label>
            <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
              <option value="student">Student</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {formData.role === 'admin' && (
            <div className="form-group">
              <label>Department</label>
              <select
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
              </select>
            </div>
          )}
          {formData.role === 'student' && (
            <>
              <div className="form-group">
                <label>Roll Number</label>
                <input
                  type="text"
                  value={formData.rollNumber}
                  onChange={(e) => setFormData({ ...formData, rollNumber: e.target.value })}
                  placeholder="Enter roll number"
                  required
                />
              </div>
              <div className="form-group">
                <label>Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                >
                  <option value="Computer Science">Computer Science</option>
                  <option value="Software Engineering">Software Engineering</option>
                </select>
              </div>
              <div className="form-group">
                <label>Semester</label>
                <select
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: Number(e.target.value) })}
                >
                  {Array.from({ length: 8 }, (_, i) => (
                    <option key={i + 1} value={i + 1}>
                      Semester {i + 1}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          <button type="submit" className="btn btn-primary">Register</button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default Register
