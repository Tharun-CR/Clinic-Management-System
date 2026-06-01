import { useQuery } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { prescriptionAPI } from '../../services/api'

export default function MyPrescriptions() {
  const { data: prescriptions, isLoading } = useQuery({
    queryKey: ['patient-prescriptions'],
    queryFn: () => prescriptionAPI.myPrescriptions().then(r => r.data),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>My Prescriptions</h1>
        <p>Prescriptions from your doctors</p>
      </div>

      {!prescriptions?.length ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">💊</div>
            <h3>No prescriptions yet</h3>
            <p>Prescriptions will appear here after your consultation</p>
          </div>
        </div>
      ) : (
        prescriptions.map(p => (
          <div key={p.id} className="prescription-card">
            <div className="prescription-header">
              <div>
                <strong>Dr. {p.appointment?.doctor?.user?.name}</strong>
                <div className="text-sm text-muted">{p.appointment?.doctor?.specialization}</div>
              </div>
              <div className="prescription-date">
                {p.appointment?.date} at {p.appointment?.time}
              </div>
            </div>
            <div className="prescription-medicines">
              <strong style={{ fontSize: 12, color: 'var(--text-light)', textTransform: 'uppercase' }}>
                Medicines
              </strong>
              <p style={{ marginTop: 6 }}>{p.medicines}</p>
            </div>
            {p.notes && (
              <div className="prescription-notes">
                📝 {p.notes}
              </div>
            )}
          </div>
        ))
      )}
    </Layout>
  )
}
