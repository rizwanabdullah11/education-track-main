import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FiBook, FiCalendar, FiUser, FiClock, FiEye, FiTrash2 } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { ASSIGNMENTS, SUBMISSIONS, USERS } from '../utils/staticData'
import './Assignments.css'
import './AdminDashboard.css'

function getStatus(assignment, submissions, userEmail) {
  const sub = submissions.find(s => s.assignmentId === assignment.id && s.studentEmail === userEmail)
  if (sub) return sub.status // 'submitted' or 'graded'
  const now = new Date()
  const due = new Date(assignment.dueDate)
  if (now > due) return 'overdue'
  return 'pending'
}

function StatusBadge({ status }) {
  const labels = { pending: 'Pending', submitted: 'Submitted', graded: 'Graded', overdue: 'Deadline Passed' }
  return <span className={`status-badge status-${status}`}>{labels[status] || status}</span>
}

// ── ADMIN VIEW ────────────────────────────────────────────────────────────────
function AdminAssignments() {
  const [filterCourse, setFilterCourse] = useState('All')
  const [filterTeacher, setFilterTeacher] = useState('All')
  const [assignments, setAssignments] = useState(ASSIGNMENTS)

  const courses = ['All', ...new Set(ASSIGNMENTS.map(a => a.courseName))]
  const teachers = ['All', ...new Set(ASSIGNMENTS.map(a => a.teacher))]

  const filtered = assignments.filter(a =>
    (filterCourse === 'All' || a.courseName === filterCourse) &&
    (filterTeacher === 'All' || a.teacher === filterTeacher)
  )

  const handleDelete = (id) => {
    if (!confirm('Delete this assignment?')) return
    setAssignments(prev => prev.filter(a => a.id !== id))
  }

  const getSubmissionCount = (assignmentId) =>
    SUBMISSIONS.filter(s => s.assignmentId === assignmentId).length

  const students = USERS.filter(u => u.role === 'student')

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>Assignment Management</h1>

        {/* Stats */}
        <div className="admin-stats" style={{ marginTop: '24px' }}>
          <div className="stat-card">
            <h3><FiBook /> Total Assignments</h3>
            <div className="stat-value">{assignments.length}</div>
            <div className="stat-label">Across all courses</div>
          </div>
          <div className="stat-card">
            <h3><FiUser /> Total Submissions</h3>
            <div className="stat-value">{SUBMISSIONS.length}</div>
            <div className="stat-label">From {students.length} students</div>
          </div>
          <div className="stat-card">
            <h3><FiClock /> Pending Review</h3>
            <div className="stat-value">{SUBMISSIONS.filter(s => s.status === 'submitted').length}</div>
            <div className="stat-label">Awaiting grading</div>
          </div>
        </div>

        {/* Filters */}
        <div className="filters-row">
          <select value={filterCourse} onChange={e => setFilterCourse(e.target.value)}>
            {courses.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={filterTeacher} onChange={e => setFilterTeacher(e.target.value)}>
            {teachers.map(t => <option key={t}>{t}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="card" style={{ marginTop: '20px', padding: '0', overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
            <thead>
              <tr style={{ background: 'var(--bg-secondary)', borderBottom: '2px solid var(--border-color)' }}>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Title</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Course</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Teacher</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Due Date</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)' }}>Submissions</th>
                <th style={{ padding: '14px 16px', textAlign: 'left', color: 'var(--text-secondary)' }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '12px 16px' }}><strong>{a.title}</strong></td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{a.courseName} ({a.course})</td>
                  <td style={{ padding: '12px 16px', color: 'var(--text-secondary)' }}>{a.teacher}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ color: new Date(a.dueDate) < new Date() ? '#ef4444' : 'var(--text-color)' }}>
                      {a.dueDate}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ background: 'rgba(99,102,241,0.1)', color: 'var(--primary-color)', padding: '3px 10px', borderRadius: '999px', fontWeight: 600 }}>
                      {getSubmissionCount(a.id)} / {students.length}
                    </span>
                  </td>
                  <td style={{ padding: '12px 16px' }}>
                    <button onClick={() => handleDelete(a.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#ef4444' }}>
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>No assignments found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Submission activity per assignment */}
        <h2 style={{ marginTop: '36px', marginBottom: '16px' }}>Submission Activity</h2>
        <div className="assignments-grid">
          {assignments.map(a => {
            const subs = SUBMISSIONS.filter(s => s.assignmentId === a.id)
            return (
              <div className="assignment-card" key={a.id}>
                <h3>{a.title}</h3>
                <div className="assignment-meta">
                  <span><FiBook /> {a.courseName}</span>
                  <span><FiUser /> {a.teacher}</span>
                  <span><FiCalendar /> Due: {a.dueDate}</span>
                </div>
                <div style={{ marginTop: '8px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <span style={{ background: 'rgba(34,197,94,0.12)', color: '#15803d', padding: '3px 10px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 600 }}>
                    {subs.filter(s => s.status === 'submitted').length} Submitted
                  </span>
                  <span style={{ background: 'rgba(34,197,94,0.2)', color: '#15803d', padding: '3px 10px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 600 }}>
                    {subs.filter(s => s.status === 'graded').length} Graded
                  </span>
                  <span style={{ background: 'rgba(245,158,11,0.12)', color: '#b45309', padding: '3px 10px', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 600 }}>
                    {students.length - subs.length} Pending
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

// ── STUDENT VIEW ──────────────────────────────────────────────────────────────
function StudentAssignments() {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  // Show assignments for student's semester and below
  const myAssignments = ASSIGNMENTS.filter(a =>
    a.department === user?.department && a.semester <= user?.semester
  )

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>My Assignments</h1>
        {myAssignments.length > 0 ? (
          <div className="assignments-grid">
            {myAssignments.map(a => {
              const status = getStatus(a, SUBMISSIONS, user?.email)
              const sub = SUBMISSIONS.find(s => s.assignmentId === a.id && s.studentEmail === user?.email)
              return (
                <div className="assignment-card" key={a.id}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <h3>{a.title}</h3>
                    <StatusBadge status={status} />
                  </div>
                  <div className="assignment-meta">
                    <span><FiBook /> {a.courseName}</span>
                    <span><FiUser /> {a.teacher}</span>
                    <span><FiCalendar /> Due: {a.dueDate}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', margin: '4px 0' }}>{a.description}</p>

                  {/* Graded result */}
                  {status === 'graded' && sub && (
                    <div className="feedback-card">
                      <div className="marks-display">{sub.marks}<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/{sub.totalMarks}</span></div>
                      <p style={{ margin: '8px 0 0', fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{sub.feedback}</p>
                    </div>
                  )}

                  {/* Submitted info */}
                  {status === 'submitted' && sub && (
                    <p style={{ fontSize: '0.82rem', color: '#1d4ed8', marginTop: '4px' }}>
                      ✓ Submitted: {sub.fileName}
                    </p>
                  )}

                  <button
                    className="btn btn-primary"
                    style={{ marginTop: '8px', width: '100%' }}
                    onClick={() => navigate(`/assignments/${a.id}`)}
                  >
                    <FiEye /> {status === 'pending' ? 'Submit Assignment' : 'View Details'}
                  </button>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="card" style={{ marginTop: '24px', padding: '24px' }}>
            <p style={{ color: 'var(--text-secondary)' }}>No assignments available for your courses.</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ── MAIN EXPORT ───────────────────────────────────────────────────────────────
function Assignments() {
  const { user } = useAuthStore()
  return user?.role === 'admin' ? <AdminAssignments /> : <StudentAssignments />
}

export default Assignments
