import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { adminAPI } from '../../services/api'

export default function ManageDoctors() {
  const queryClient = useQueryClient()

  const { data: doctors, isLoading } = useQuery({
    queryKey: ['admin-doctors'],
    queryFn: () => adminAPI.getDoctors().then(r => r.data),
  })

  const deleteMutation = useMutation({
    mutationFn: (id) => adminAPI.deleteDoctor(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-doctors'] }),
  })

  const handleDelete = (id, name) => {
    if (confirm(`Remove Dr. ${name} from the system?`)) {
      deleteMutation.mutate(id)
    }
  }

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>Manage Doctors</h1>
        <p>View and remove doctors from the system</p>
      </div>

      <div className="card">
        {!doctors?.length ? (
          <div className="empty-state">
            <div className="empty-state-icon">👨‍⚕️</div>
            <h3>No doctors registered</h3>
            <p>Doctors will appear here after registration</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Specialization</th>
                  <th>Experience</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {doctors.map((doc, i) => (
                  <tr key={doc.id}>
                    <td>{i + 1}</td>
                    <td>
                      <div className="flex items-center gap-2">
                        <div style={{
                          width: 32, height: 32, borderRadius: '50%',
                          background: 'linear-gradient(135deg, var(--primary), #7c3aed)',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                          color: 'white', fontWeight: 700, fontSize: 14, flexShrink: 0
                        }}>
                          {doc.user?.name?.charAt(0)}
                        </div>
                        <strong>Dr. {doc.user?.name}</strong>
                      </div>
                    </td>
                    <td>{doc.user?.email}</td>
                    <td>{doc.specialization}</td>
                    <td>{doc.experience} yrs</td>
                    <td>
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(doc.id, doc.user?.name)}
                        disabled={deleteMutation.isPending}
                      >
                        Remove
                      </button>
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
