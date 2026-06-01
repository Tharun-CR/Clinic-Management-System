import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const navConfig = {
  PATIENT: [
    { to: '/patient', label: 'Dashboard', icon: '🏠', end: true },
    { to: '/patient/book', label: 'Book Appointment', icon: '📅' },
    { to: '/patient/appointments', label: 'My Appointments', icon: '🗓️' },
    { to: '/patient/prescriptions', label: 'Prescriptions', icon: '💊' },
    { to: '/patient/invoices', label: 'Invoices', icon: '🧾' },
  ],
  DOCTOR: [
    { to: '/doctor', label: 'Dashboard', icon: '🏠', end: true },
    { to: '/doctor/appointments', label: 'Appointments', icon: '🗓️' },
    { to: '/doctor/prescriptions/new', label: 'Write Prescription', icon: '💊' },
  ],
  ADMIN: [
    { to: '/admin', label: 'Dashboard', icon: '🏠', end: true },
    { to: '/admin/doctors', label: 'Manage Doctors', icon: '👨‍⚕️' },
    { to: '/admin/appointments', label: 'All Appointments', icon: '🗓️' },
    { to: '/admin/invoices', label: 'All Invoices', icon: '🧾' },
  ],
}

export default function Layout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const links = navConfig[user?.role] || []

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h2>🏥 SmartClinic</h2>
          <span>{user?.role}</span>
        </div>
        <nav className="sidebar-nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              <span>{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-footer">
          <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8 }}>{user?.name}</div>
          <div style={{ fontSize: 12, color: 'var(--text-light)', marginBottom: 12 }}>{user?.email}</div>
          <button className="btn btn-outline w-full" onClick={handleLogout}>
            🚪 Logout
          </button>
        </div>
      </aside>
      <main className="main-content">
        {children}
      </main>
    </div>
  )
}
