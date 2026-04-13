import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore } from './store/authStore'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import Attendance from './pages/Attendance'
import AdminDashboard from './pages/AdminDashboard'
import AdminAttendanceDetail from './pages/AdminAttendanceDetail'
import Settings from './pages/Settings'
import AttendanceDetails from './pages/AttendanceDetails'
import Courses from './pages/Courses'
import Results from './pages/Results'
import ResultDetails from './pages/ResultDetails'
import Assignments from './pages/Assignments'
import AssignmentDetail from './pages/AssignmentDetail'

function App() {
  const { user } = useAuthStore()
  const isAdmin = user?.role === 'admin'

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
        <Route path="/register" element={!user ? <Register /> : <Navigate to="/dashboard" />} />
        <Route path="/dashboard" element={user ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
        <Route path="/attendance" element={user ? <Attendance /> : <Navigate to="/login" />} />
        <Route path="/courses" element={user ? <Courses /> : <Navigate to="/login" />} />
        <Route path="/results" element={user ? <Results /> : <Navigate to="/login" />} />
        <Route path="/results/:studentId" element={isAdmin ? <ResultDetails /> : <Navigate to="/dashboard" />} />
        <Route path="/assignments" element={user ? <Assignments /> : <Navigate to="/login" />} />
        <Route path="/assignments/:id" element={user ? <AssignmentDetail /> : <Navigate to="/login" />} />
        <Route path="/attendance-details" element={user ? <AttendanceDetails /> : <Navigate to="/login" />} />
        <Route path="/admin" element={isAdmin ? <AdminDashboard /> : <Navigate to="/dashboard" />} />
        <Route path="/admin/attendance/:studentId" element={isAdmin ? <AdminAttendanceDetail /> : <Navigate to="/dashboard" />} />
        <Route path="/settings" element={user ? <Settings /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to="/dashboard" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
