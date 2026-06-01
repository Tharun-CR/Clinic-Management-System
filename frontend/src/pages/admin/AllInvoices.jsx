import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import Layout from '../../components/Layout'
import { invoiceAPI } from '../../services/api'

export default function AllInvoices() {
  const queryClient = useQueryClient()

  const { data: invoices, isLoading } = useQuery({
    queryKey: ['admin-invoices'],
    queryFn: () => invoiceAPI.allInvoices().then(r => r.data),
  })

  const payMutation = useMutation({
    mutationFn: (id) => invoiceAPI.markPaid(id),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-invoices'] }),
  })

  if (isLoading) return <Layout><div className="loading"><div className="spinner" /> Loading...</div></Layout>

  const totalRevenue = invoices?.filter(i => i.status === 'PAID').reduce((sum, i) => sum + i.amount, 0) || 0

  return (
    <Layout>
      <div className="page-header">
        <h1>All Invoices</h1>
        <p>Billing records across all patients</p>
      </div>

      <div className="stats-grid" style={{ marginBottom: 24 }}>
        <div className="stat-card">
          <div className="stat-icon green">💰</div>
          <div className="stat-info">
            <h3>₹{totalRevenue.toFixed(2)}</h3>
            <p>Total Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon blue">🧾</div>
          <div className="stat-info">
            <h3>{invoices?.length || 0}</h3>
            <p>Total Invoices</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon orange">⏳</div>
          <div className="stat-info">
            <h3>{invoices?.filter(i => i.status === 'PENDING').length || 0}</h3>
            <p>Pending Payment</p>
          </div>
        </div>
      </div>

      <div className="card">
        {!invoices?.length ? (
          <div className="empty-state">
            <div className="empty-state-icon">🧾</div>
            <h3>No invoices yet</h3>
            <p>Invoices are auto-generated when appointments are completed</p>
          </div>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Patient</th>
                  <th>Doctor</th>
                  <th>Date</th>
                  <th>Amount</th>
                  <th>Generated</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv, i) => (
                  <tr key={inv.id}>
                    <td>{i + 1}</td>
                    <td>{inv.appointment?.patient?.user?.name}</td>
                    <td>Dr. {inv.appointment?.doctor?.user?.name}</td>
                    <td>{inv.appointment?.date}</td>
                    <td><strong>₹{inv.amount?.toFixed(2)}</strong></td>
                    <td>{new Date(inv.generatedAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge badge-${inv.status === 'PAID' ? 'paid' : 'unpaid'}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td>
                      {inv.status === 'PENDING' && (
                        <button
                          className="btn btn-success btn-sm"
                          onClick={() => payMutation.mutate(inv.id)}
                          disabled={payMutation.isPending}
                        >
                          Mark Paid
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
