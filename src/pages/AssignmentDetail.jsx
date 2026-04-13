import React, { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FiBook, FiCalendar, FiUser, FiUpload, FiCheckCircle, FiAlertCircle } from 'react-icons/fi'
import Navbar from '../components/Navbar'
import { useAuthStore } from '../store/authStore'
import { ASSIGNMENTS, SUBMISSIONS } from '../utils/staticData'
import './Assignments.css'

function AssignmentDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [file, setFile] = useState(null)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')

  const assignment = ASSIGNMENTS.find(a => a.id === Number(id))
  const existing = SUBMISSIONS.find(s => s.assignmentId === Number(id) && s.studentEmail === user?.email)

  if (!assignment) {
    return <div><Navbar /><div className="container"><p>Assignment not found.</p></div></div>
  }

  const isPast = new Date() > new Date(assignment.dueDate)
  const isSubmitted = !!existing || submitted

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (!file) { setError('Please select a file.'); return }

    const ext = file.name.split('.').pop().toLowerCase()
    if (!assignment.allowedTypes.includes(ext)) {
      setError(`Only ${assignment.allowedTypes.join(', ').toUpperCase()} files are allowed.`)
      return
    }
    if (file.size > assignment.maxSizeMB * 1024 * 1024) {
      setError(`File size must be under ${assignment.maxSizeMB}MB.`)
      return
    }
    setSubmitted(true)
  }

  return (
    <div>
      <Navbar />
      <div className="container" style={{ maxWidth: '720px' }}>
        <button className="btn" onClick={() => navigate(-1)} style={{ marginBottom: '20px', padding: '8px 16px', background: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: '8px', cursor: 'pointer' }}>
          &larr; Back
        </button>

        <div className="card" style={{ padding: '28px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
            <h1 style={{ margin: 0, fontSize: '1.4rem' }}>{assignment.title}</h1>
            {isPast && !isSubmitted && <span className="status-badge status-overdue"><FiAlertCircle /> Deadline Passed</span>}
            {isSubmitted && <span className="status-badge status-submitted"><FiCheckCircle /> Submitted</span>}
            {existing?.status === 'graded' && <span className="status-badge status-graded"><FiCheckCircle /> Graded</span>}
          </div>

          <div className="assignment-meta" style={{ marginTop: '16px' }}>
            <span><FiBook /> {assignment.courseName} ({assignment.course})</span>
            <span><FiUser /> {assignment.teacher}</span>
            <span><FiCalendar /> Due: <strong style={{ color: isPast ? '#ef4444' : 'inherit' }}>{assignment.dueDate}</strong></span>
          </div>

          <p style={{ marginTop: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>{assignment.description}</p>

          <div style={{ marginTop: '12px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Allowed: <strong>{assignment.allowedTypes.map(t => t.toUpperCase()).join(', ')}</strong>
            &nbsp;·&nbsp; Max size: <strong>{assignment.maxSizeMB}MB</strong>
          </div>
        </div>

        {/* Graded feedback */}
        {existing?.status === 'graded' && (
          <div className="feedback-card" style={{ marginTop: '20px' }}>
            <h3 style={{ margin: '0 0 12px' }}>Result & Feedback</h3>
            <div className="marks-display">
              {existing.marks}
              <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-secondary)' }}>/{existing.totalMarks}</span>
            </div>
            <p style={{ marginTop: '10px', color: 'var(--text-secondary)' }}>{existing.feedback}</p>
          </div>
        )}

        {/* Already submitted (not graded) */}
        {(isSubmitted && existing?.status !== 'graded') && (
          <div className="card" style={{ marginTop: '20px', padding: '20px', borderLeft: '4px solid #3b82f6' }}>
            <p style={{ margin: 0, color: '#1d4ed8', fontWeight: 600 }}>
              <FiCheckCircle style={{ marginRight: 6 }} />
              {existing ? `Submitted: ${existing.fileName}` : `File submitted: ${file?.name}`}
            </p>
            <p style={{ margin: '6px 0 0', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Awaiting grading from your teacher.</p>
          </div>
        )}

        {/* Submission form */}
        {!isSubmitted && !isPast && existing?.status !== 'graded' && (
          <div className="submission-box" style={{ marginTop: '20px' }}>
            <h3 style={{ margin: '0 0 8px' }}><FiUpload /> Submit Your Work</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', margin: '0 0 12px' }}>
              Upload your file ({assignment.allowedTypes.map(t => t.toUpperCase()).join(' / ')}, max {assignment.maxSizeMB}MB)
            </p>
            {error && <div className="error-message" style={{ marginBottom: '12px' }}>{error}</div>}
            <form onSubmit={handleSubmit}>
              <input
                type="file"
                accept={assignment.allowedTypes.map(t => `.${t}`).join(',')}
                onChange={e => setFile(e.target.files[0])}
                style={{ marginBottom: '16px' }}
              />
              <br />
              <button type="submit" className="btn btn-primary" style={{ marginTop: '8px' }}>
                <FiUpload /> Submit Assignment
              </button>
            </form>
          </div>
        )}

        {/* Deadline passed, not submitted */}
        {isPast && !isSubmitted && (
          <div className="card" style={{ marginTop: '20px', padding: '20px', borderLeft: '4px solid #ef4444' }}>
            <p style={{ margin: 0, color: '#b91c1c', fontWeight: 600 }}>
              <FiAlertCircle style={{ marginRight: 6 }} /> Deadline has passed. Submission is closed.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default AssignmentDetail
