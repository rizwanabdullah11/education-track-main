import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FiUser, FiMail, FiLock } from 'react-icons/fi'
import './Auth.css'

// Registration is disabled — all accounts are static
function Register() {
  const navigate = useNavigate()
  return (
    <div className="auth-container">
      <div className="auth-card card">
        <h2>Register for Future Track AI</h2>
        <div className="error-message" style={{ marginBottom: '16px' }}>
          Registration is currently disabled. Please use your assigned credentials to log in.
        </div>
        <p className="auth-link">Already have an account? <Link to="/login">Login</Link></p>
      </div>
    </div>
  )
}

export default Register
