import { useQuery } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { appointmentAPI } from '../../services/api'

export default function AllAppointments() {
  const { data: appointments, isLoading } = useQuery({
    queryKey: ['admin-appointments'],
    queryFn: () => appointmentAPI.allAppointments().then(r => r.data),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>All Appointments</h1>
        <p>System-wide appointment records</p>
      </div>

      <div className="card">
        {!appointments?.length ? (
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <h3>No appointments yet</h3>
            <p>Appointments will appear here once patients start booking</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a, i) => (
                  <tr key={a.id}>
                    <td>{i + 1}</td>
                    <td>{a.patient?.user?.name}</td>
                    <td>Dr. {a.doctor?.user?.name}</td>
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
