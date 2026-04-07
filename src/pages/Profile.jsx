import React, { useState, useEffect } from 'react'
import { FiUser } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { asyncStorage, STORES } from '../utils/asyncStorage'
import { useAuthStore } from '../store/authStore'
import './Profile.css'

function Profile() {
  const [profile, setProfile] = useState({ skills: '', education: '', experience: '', interests: '' })
  const [editing, setEditing] = useState(false)
  const [departmentCourses, setDepartmentCourses] = useState([])
  const { user, updateUser } = useAuthStore()
  const [accountForm, setAccountForm] = useState({
    name: '',
    department: 'Computer Science',
    semester: 1
  })

  useEffect(() => {
    fetchProfile()
    if (user) {
      setAccountForm({
        name: user.name || '',
        department: user.department || 'Computer Science',
        semester: Number(user.semester) || 1
      })
    }
  }, [user])

  useEffect(() => {
    fetchDepartmentCourses()
  }, [user?.department, user?.semester])

  const fetchProfile = async () => {
    try {
      const data = await asyncStorage.get(STORES.PROFILES, user?.id)
      if (data) {
        setProfile(data)
      }
    } catch (err) {
      console.error('Failed to fetch profile')
    }
  }

  const fetchDepartmentCourses = async () => {
    if (!user?.department) return
    try {
      const departments = await asyncStorage.getAll(STORES.DEPARTMENTS)
      const matchedDepartment = departments.find((item) => item.name === user.department)
      if (!matchedDepartment) {
        setDepartmentCourses([])
        return
      }
      const allCourses = await asyncStorage.getAll(STORES.COURSES)
      const filtered = allCourses.filter(
        (course) => course.departmentId === matchedDepartment.id && Number(course.semester) === Number(user.semester)
      )
      setDepartmentCourses(filtered)
    } catch (err) {
      console.error('Failed to fetch department courses')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const existingUserRecord = await asyncStorage.get(STORES.USERS, user?.id)
      if (!existingUserRecord) {
        throw new Error('User not found')
      }

      const updatedUser = {
        ...existingUserRecord,
        name: accountForm.name,
        department: accountForm.department,
        semester: Number(accountForm.semester)
      }

      await asyncStorage.update(STORES.USERS, updatedUser)

      await asyncStorage.update(STORES.PROFILES, { ...profile, userId: user?.id })
      updateUser({
        id: updatedUser.id,
        name: updatedUser.name,
        email: updatedUser.email,
        role: updatedUser.role,
        department: updatedUser.department || '',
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
              <p><strong>Department:</strong> {user?.department || '-'}</p>
              <p><strong>Semester:</strong> {user?.semester || '-'}</p>
              <p><strong>Skills:</strong> {profile.skills || '-'}</p>
              <p><strong>Education:</strong> {profile.education || '-'}</p>
              <p><strong>Experience:</strong> {profile.experience || '-'}</p>
              <p><strong>Interests:</strong> {profile.interests || '-'}</p>
              <button type="button" className="btn btn-primary" onClick={() => setEditing(true)}>
                Edit Profile
              </button>
            </div>
          ) : (
          <form onSubmit={handleSubmit}>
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
            <div className="form-group">
              <label>Skills (comma separated)</label>
              <input 
                value={profile.skills} 
                onChange={(e) => setProfile({...profile, skills: e.target.value})}
                placeholder="JavaScript, React, Node.js, Python..."
              />
            </div>
            <div className="form-group">
              <label>Education</label>
              <textarea 
                value={profile.education} 
                onChange={(e) => setProfile({...profile, education: e.target.value})} 
                rows="3"
                placeholder="Your educational background..."
              />
            </div>
            <div className="form-group">
              <label>Experience</label>
              <textarea 
                value={profile.experience} 
                onChange={(e) => setProfile({...profile, experience: e.target.value})} 
                rows="3"
                placeholder="Your work experience..."
              />
            </div>
            <div className="form-group">
              <label>Interests</label>
              <input 
                value={profile.interests} 
                onChange={(e) => setProfile({...profile, interests: e.target.value})}
                placeholder="Web Development, AI, Cloud Computing..."
              />
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="submit" className="btn btn-primary">Update Profile</button>
              <button type="button" className="btn" onClick={() => setEditing(false)}>Cancel</button>
            </div>
          </form>
          )}
        </div>

        <div className="card profile-card">
          <h3>Department Courses (Current Semester)</h3>
          <p><strong>Department:</strong> {user?.department || '-'}</p>
          <p><strong>Semester:</strong> {user?.semester || '-'}</p>
          {departmentCourses.length > 0 ? (
            <ul>
              {departmentCourses.map((course) => (
                <li key={course.id}>{course.title}</li>
              ))}
            </ul>
          ) : (
            <p>No courses available for selected semester yet.</p>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile
