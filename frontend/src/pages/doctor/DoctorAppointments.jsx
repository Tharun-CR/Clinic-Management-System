import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { appointmentAPI } from '../../services/api'
import { useNavigate } from 'react-router-dom'

export default function DoctorAppointments() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { data: appointments, isLoading } = useQuery({
    queryKey: ['doctor-appointments'],
    queryFn: () => appointmentAPI.doctorAppointments().then(r => r.data),
  })

  const statusMutation = useMutation({
    mutationFn: ({ id, status }) => appointmentAPI.updateStatus(id, status),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['doctor-appointments'] }),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>Appointments</h1>
        <p>Manage patient appointments</p>
      </div>

      <div className="card">
        {!appointments?.length ? (
          <div className="empty-state">
            <div className="empty-state-icon">📅</div>
            <h3>No appointments yet</h3>
            <p>Patient appointments will appear here</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Date</th>
                  <th>Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a, i) => (
                  <tr key={a.id}>
                    <td>{i + 1}</td>
                    <td><strong>{a.patient?.user?.name}</strong></td>
                    <td>{a.date}</td>
                    <td>{a.time}</td>
                    <td><span className={`badge badge-${a.status.toLowerCase()}`}>{a.status}</span></td>
                    <td>
                      <div className="flex gap-2">
                        {a.status === 'PENDING' && (
                          <>
                            <button
                              className="btn btn-success btn-sm"
                              onClick={() => statusMutation.mutate({ id: a.id, status: 'APPROVED' })}
                            >
                              Approve
                            </button>
                            <button
                              className="btn btn-danger btn-sm"
                              onClick={() => statusMutation.mutate({ id: a.id, status: 'REJECTED' })}
                            >
                              Reject
                            </button>
                          </>
                        )}
                        {a.status === 'APPROVED' && (
                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => statusMutation.mutate({ id: a.id, status: 'COMPLETED' })}
                          >
                            Mark Done
                          </button>
                        )}
                        {a.status === 'COMPLETED' && (
                          <button
                            className="btn btn-outline btn-sm"
                            onClick={() => navigate(`/doctor/prescriptions/new?appointmentId=${a.id}`)}
                          >
                            💊 Prescribe
                          </button>
                        )}
                      </div>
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
