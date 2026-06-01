import { useQuery } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { adminAPI } from '../../services/api'

export default function AdminDashboard() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin-dashboard'],
    queryFn: () => adminAPI.dashboard().then(r => r.data),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>Admin Dashboard</h1>
        <p>System overview and statistics</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon blue">👨‍⚕️</div>
          <div className="stat-info">
            <h3>{stats?.totalDoctors || 0}</h3>
            <p>Total Doctors</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon green">🧑‍🦱</div>
          <div className="stat-info">
            <h3>{stats?.totalPatients || 0}</h3>
            <p>Total Patients</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">📅</div>
          <div className="stat-info">
            <h3>{stats?.totalAppointments || 0}</h3>
            <p>Total Appointments</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon purple">⏳</div>
          <div className="stat-info">
            <h3>{stats?.pendingAppointments || 0}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Revenue Summary</h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 0' }}>
          <div style={{ fontSize: 48 }}>💰</div>
          <div>
            <div style={{ fontSize: 32, fontWeight: 700 }}>
              ₹{(stats?.totalRevenue || 0).toFixed(2)}
            </div>
            <div className="text-muted text-sm">Total revenue from paid invoices</div>
          </div>
        </div>
      </div>
    </Layout>
  )
}
