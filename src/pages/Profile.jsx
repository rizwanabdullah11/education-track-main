import React, { useState, useEffect } from 'react'
import { FiUser } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import './Profile.css'

function Profile() {
  const [editing, setEditing] = useState(false)
  const { user, updateUser } = useAuthStore()
  const [form, setForm] = useState({ username: '', name: '', department: 'Computer Science', rollNumber: '', semester: 1 })

  useEffect(() => {
    if (user) setForm({ username: user.username || '', name: user.name || '', department: user.department || 'Computer Science', rollNumber: user.rollNumber || '', semester: Number(user.semester) || 1 })
  }, [user])

  const handleSubmit = (e) => {
    e.preventDefault()
    updateUser({ ...user, ...form, semester: Number(form.semester) })
    setEditing(false)
  }

  return (
    <div>
      <Navbar />
      <div className="container profile-container">
        <div className="profile-header">
          <div className="profile-avatar">{user?.name?.charAt(0).toUpperCase()}</div>
          <div className="profile-info"><h2>{user?.name}</h2><p>{user?.email}</p></div>
        </div>

        <div className="card profile-card">
          <h3><FiUser /> Profile Information</h3>
          {!editing ? (
            <div className="profile-view">
              <p><strong>Name:</strong> {user?.name || '-'}</p>
              <p><strong>Email:</strong> {user?.email || '-'}</p>
              <p><strong>Username:</strong> {user?.username || '-'}</p>
              <p><strong>Role:</strong> {user?.role || '-'}</p>
              <p><strong>Department:</strong> {user?.department || '-'}</p>
              {user?.role === 'student' && <>
                <p><strong>Roll Number:</strong> {user?.rollNumber || '-'}</p>
                <p><strong>Semester:</strong> {user?.semester || '-'}</p>
              </>}
              <button className="btn btn-primary" onClick={() => setEditing(true)}>Edit Profile</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group"><label>Username</label><input value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} required /></div>
              <div className="form-group"><label>Name</label><input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required /></div>
              <div className="form-group">
                <label>Department</label>
                <select value={form.department} onChange={e => setForm(f => ({ ...f, department: e.target.value }))}>
                  <option>Computer Science</option>
                  <option>Software Engineering</option>
                </select>
              </div>
              {user?.role === 'student' && <>
                <div className="form-group"><label>Roll Number</label><input value={form.rollNumber} onChange={e => setForm(f => ({ ...f, rollNumber: e.target.value }))} /></div>
                <div className="form-group">
                  <label>Semester</label>
                  <select value={form.semester} onChange={e => setForm(f => ({ ...f, semester: Number(e.target.value) }))}>
                    {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={s}>Semester {s}</option>)}
                  </select>
                </div>
              </>}
              <div style={{ display: 'flex', gap: '12px' }}>
                <button type="submit" className="btn btn-primary">Update Profile</button>
                <button type="button" className="btn" onClick={() => setEditing(false)}>Cancel</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
