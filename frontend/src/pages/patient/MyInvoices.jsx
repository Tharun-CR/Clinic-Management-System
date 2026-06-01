import { useQuery } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { invoiceAPI } from '../../services/api'

export default function MyInvoices() {
  const { data: invoices, isLoading } = useQuery({
    queryKey: ['patient-invoices'],
    queryFn: () => invoiceAPI.myInvoices().then(r => r.data),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  return (
    <Layout>
      <div className="page-header">
        <h1>My Invoices</h1>
        <p>Billing records for your appointments</p>
      </div>

      {!invoices?.length ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-state-icon">🧾</div>
            <h3>No invoices yet</h3>
            <p>Invoices are generated after appointment completion</p>
          </div>
        </div>
      ) : (
        invoices.map(inv => (
          <div key={inv.id} className="invoice-card">
            <div className="flex justify-between items-center">
              <div>
                <div className="invoice-amount">₹{inv.amount?.toFixed(2)}</div>
                <div className="text-sm text-muted" style={{ marginTop: 4 }}>
                  Dr. {inv.appointment?.doctor?.user?.name} • {inv.appointment?.date}
                </div>
                <div className="text-xs text-muted" style={{ marginTop: 2 }}>
                  Generated: {new Date(inv.generatedAt).toLocaleDateString()}
                </div>
              </div>
              <span className={`badge badge-${inv.status === 'PAID' ? 'paid' : 'unpaid'}`}>
                {inv.status}
              </span>
            </div>
          </div>
        ))
      )}
    </Layout>
  )
}
