import { Routes, Route, Navigate } from 'react-router-dom'
import { useAuth } from './context/AuthContext'

// Auth Pages
import Login from './pages/Login'
import Register from './pages/Register'

// Patient Pages
import PatientDashboard from './pages/patient/PatientDashboard'
import BookAppointment from './pages/patient/BookAppointment'
import MyAppointments from './pages/patient/MyAppointments'
import MyPrescriptions from './pages/patient/MyPrescriptions'
import MyInvoices from './pages/patient/MyInvoices'

// Doctor Pages
import DoctorDashboard from './pages/doctor/DoctorDashboard'
import DoctorAppointments from './pages/doctor/DoctorAppointments'
import WritePrescription from './pages/doctor/WritePrescription'

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard'
import ManageDoctors from './pages/admin/ManageDoctors'
import AllAppointments from './pages/admin/AllAppointments'
import AllInvoices from './pages/admin/AllInvoices'

function ProtectedRoute({ children, roles }) {
  const { user, loading } = useAuth()
  if (loading) return <div className="loading"><div className="spinner" /> Loading...</div>
  if (!user) return <Navigate to="/login" />
  if (roles && !roles.includes(user.role)) return <Navigate to="/login" />
  return children
}

export default function App() {
  const { user, loading } = useAuth()

  if (loading) return <div className="loading"><div className="spinner" /> Loading...</div>

  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={!user ? <Login /> : <Navigate to={getDashboard(user.role)} />} />
      <Route path="/register" element={!user ? <Register /> : <Navigate to={getDashboard(user.role)} />} />

      {/* Patient */}
      <Route path="/patient" element={<ProtectedRoute roles={['PATIENT']}><PatientDashboard /></ProtectedRoute>} />
      <Route path="/patient/book" element={<ProtectedRoute roles={['PATIENT']}><BookAppointment /></ProtectedRoute>} />
      <Route path="/patient/appointments" element={<ProtectedRoute roles={['PATIENT']}><MyAppointments /></ProtectedRoute>} />
      <Route path="/patient/prescriptions" element={<ProtectedRoute roles={['PATIENT']}><MyPrescriptions /></ProtectedRoute>} />
      <Route path="/patient/invoices" element={<ProtectedRoute roles={['PATIENT']}><MyInvoices /></ProtectedRoute>} />

      {/* Doctor */}
      <Route path="/doctor" element={<ProtectedRoute roles={['DOCTOR']}><DoctorDashboard /></ProtectedRoute>} />
      <Route path="/doctor/appointments" element={<ProtectedRoute roles={['DOCTOR']}><DoctorAppointments /></ProtectedRoute>} />
      <Route path="/doctor/prescriptions/new" element={<ProtectedRoute roles={['DOCTOR']}><WritePrescription /></ProtectedRoute>} />

      {/* Admin */}
      <Route path="/admin" element={<ProtectedRoute roles={['ADMIN']}><AdminDashboard /></ProtectedRoute>} />
      <Route path="/admin/doctors" element={<ProtectedRoute roles={['ADMIN']}><ManageDoctors /></ProtectedRoute>} />
      <Route path="/admin/appointments" element={<ProtectedRoute roles={['ADMIN']}><AllAppointments /></ProtectedRoute>} />
      <Route path="/admin/invoices" element={<ProtectedRoute roles={['ADMIN']}><AllInvoices /></ProtectedRoute>} />

      {/* Default */}
      <Route path="/" element={user ? <Navigate to={getDashboard(user.role)} /> : <Navigate to="/login" />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  )
}

function getDashboard(role) {
  if (role === 'PATIENT') return '/patient'
  if (role === 'DOCTOR') return '/doctor'
  if (role === 'ADMIN') return '/admin'
  return '/login'
}
