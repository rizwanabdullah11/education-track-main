import React, { useState, useEffect } from 'react'
import { FiUser } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Profile.css'

function Profile() {
  const [editing, setEditing] = useState(false)
  const { user, updateUser } = useAuthStore()
  const [accountForm, setAccountForm] = useState({
    username: '',
    name: '',
    department: 'Computer Science',
    rollNumber: '',
    semester: 1
  })

  useEffect(() => {
    if (user) {
      setAccountForm({
        username: user.username || '',
        name: user.name || '',
        department: user.department || 'Computer Science',
        rollNumber: user.rollNumber || '',
        semester: Number(user.semester) || 1
      })
    }
  }, [user])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const existingUserRecord = await asyncStorage.get(STORES.USERS, user?.id)
      if (!existingUserRecord) {
        throw new Error('User not found')
      }

      const updatedUser = {
        ...existingUserRecord,
        username: accountForm.username,
        name: accountForm.name,
        department: accountForm.department,
        rollNumber: user?.role === 'student' ? accountForm.rollNumber : '',
        semester: user?.role === 'student' ? Number(accountForm.semester) : null
      }

      await asyncStorage.update(STORES.USERS, updatedUser)
      updateUser({
        id: updatedUser.id,
        username: updatedUser.username || '',
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        department: updatedUser.department || '',
        rollNumber: updatedUser.rollNumber || '',
        semester: updatedUser.semester || 1
      })
      setEditing(false)
      alert('Profile updated successfully')
    } catch (err) {
      alert('Failed to update profile')
    }
  }

  return (
    <div>
      <Navbar />
      <div className="container profile-container">
        <div className="profile-header">
          <div className="profile-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="profile-info">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </div>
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
              {user?.role === 'student' && (
                <>
                  <p><strong>Roll Number:</strong> {user?.rollNumber || '-'}</p>
                  <p><strong>Semester:</strong> {user?.semester || '-'}</p>
                </>
              )}
              <button type="button" className="btn btn-primary" onClick={() => setEditing(true)}>
                Edit Profile
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Username</label>
              <input
                value={accountForm.username}
                onChange={(e) => setAccountForm({ ...accountForm, username: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Name</label>
              <input
                value={accountForm.name}
                onChange={(e) => setAccountForm({ ...accountForm, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <label>Department</label>
              <select
                value={accountForm.department}
                onChange={(e) => setAccountForm({ ...accountForm, department: e.target.value })}
              >
                <option value="Computer Science">Computer Science</option>
                <option value="Software Engineering">Software Engineering</option>
              </select>
            </div>
            {user?.role === 'student' && (
              <>
                <div className="form-group">
                  <label>Roll Number</label>
                  <input
                    value={accountForm.rollNumber}
                    onChange={(e) => setAccountForm({ ...accountForm, rollNumber: e.target.value })}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Semester</label>
                  <select
                    value={accountForm.semester}
                    onChange={(e) => setAccountForm({ ...accountForm, semester: Number(e.target.value) })}
                  >
                    {Array.from({ length: 8 }, (_, i) => (
                      <option key={i + 1} value={i + 1}>Semester {i + 1}</option>
                    ))}
                  </select>
                </div>
              </>
            )}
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
