import { useQuery } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { useAuth } from '../../context/AuthContext'
import { appointmentAPI, prescriptionAPI, invoiceAPI } from '../../services/api'

export default function PatientDashboard() {
  const { user } = useAuth()

  const { data: appointments } = useQuery({
    queryKey: ['patient-appointments'],
    queryFn: () => appointmentAPI.myAppointments().then(r => r.data),
  })

  const { data: prescriptions } = useQuery({
    queryKey: ['patient-prescriptions'],
    queryFn: () => prescriptionAPI.myPrescriptions().then(r => r.data),
  })

  const { data: invoices } = useQuery({
    queryKey: ['patient-invoices'],
    queryFn: () => invoiceAPI.myInvoices().then(r => r.data),
  })

  const pending = appointments?.filter(a => a.status === 'PENDING').length || 0
  const approved = appointments?.filter(a => a.status === 'APPROVED').length || 0

  return (
    <Layout>
      <div className="page-header">
        <h1>Welcome, {user?.name} 👋</h1>
        <p>Here's your health overview</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">📅</div>
          <div className="stat-info">
            <h3>{appointments?.length || 0}</h3>
            <p>Total Appointments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">⏳</div>
          <div className="stat-info">
            <h3>{pending}</h3>
            <p>Pending</p>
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
          <div className="stat-icon purple">💊</div>
          <div className="stat-info">
            <h3>{prescriptions?.length || 0}</h3>
            <p>Prescriptions</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Recent Appointments</h3>
        </div>
        {appointments?.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <h3>No appointments yet</h3>
            <p>Book your first appointment with a doctor</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments?.slice(0, 5).map(a => (
                  <tr key={a.id}>
                    <td><strong>{a.doctor?.user?.name}</strong></td>
                    <td>{a.doctor?.specialization}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td><span className={`badge badge-${a.status.toLowerCase()}`}>{a.status}</span></td>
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
