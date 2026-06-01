import { useQuery } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { useAuth } from '../../context/AuthContext'
import { appointmentAPI } from '../../services/api'

export default function DoctorDashboard() {
  const { user } = useAuth()

  const { data: appointments } = useQuery({
    queryKey: ['doctor-appointments'],
    queryFn: () => appointmentAPI.doctorAppointments().then(r => r.data),
  })

  const pending   = appointments?.filter(a => a.status === 'PENDING').length || 0
  const approved  = appointments?.filter(a => a.status === 'APPROVED').length || 0
  const completed = appointments?.filter(a => a.status === 'COMPLETED').length || 0

  return (
    <Layout>
      <div className="page-header">
        <h1>Welcome, Dr. {user?.name} 👋</h1>
        <p>Your appointment overview for today</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📋</div>
          <div className="stat-info">
            <h3>{appointments?.length || 0}</h3>
            <p>Total Appointments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">⏳</div>
          <div className="stat-info">
            <h3>{pending}</h3>
            <p>Pending Review</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">✅</div>
          <div className="stat-info">
            <h3>{approved}</h3>
            <p>Approved</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">🏁</div>
          <div className="stat-info">
            <h3>{completed}</h3>
            <p>Completed</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Pending Appointments</h3>
        </div>
        {!pending ? (
          <div className="empty-state">
            <div className="empty-state-icon">✅</div>
            <h3>All caught up!</h3>
            <p>No pending appointments to review</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments?.filter(a => a.status === 'PENDING').map(a => (
                  <tr key={a.id}>
                    <td><strong>{a.patient?.user?.name}</strong></td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td><span className="badge badge-pending">PENDING</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </Layout>
  )
}
