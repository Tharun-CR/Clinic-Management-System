import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { appointmentAPI } from '../../services/api'

export default function MyAppointments() {
  const queryClient = useQueryClient()

  const { data: appointments, isLoading } = useQuery({
    queryKey: ['patient-appointments'],
    queryFn: () => appointmentAPI.myAppointments().then(r => r.data),
  })

  const cancelMutation = useMutation({
    mutationFn: (id) => appointmentAPI.cancel(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['patient-appointments'] }),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>My Appointments</h1>
        <p>View and manage your appointments</p>
      </div>

      <div className="card">
        {!appointments?.length ? (
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <h3>No appointments found</h3>
            <p>Book an appointment to get started</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Doctor</th>
                  <th>Specialization</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a, i) => (
                  <tr key={a.id}>
                    <td>{i + 1}</td>
                    <td><strong>Dr. {a.doctor?.user?.name}</strong></td>
                    <td>{a.doctor?.specialization}</td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td><span className={`badge badge-${a.status.toLowerCase()}`}>{a.status}</span></td>
                    <td>
                      {(a.status === 'PENDING' || a.status === 'APPROVED') && (
                        <button
                          className="btn btn-danger btn-sm"
                          onClick={() => cancelMutation.mutate(a.id)}
                          disabled={cancelMutation.isPending}
                        >
                          Cancel
                        </button>
                      )}
                    </td>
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
