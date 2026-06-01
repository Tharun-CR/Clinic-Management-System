import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Layout from '../../components/Layout'
import { prescriptionAPI } from '../../services/api'

export default function WritePrescription() {
  const [searchParams] = useSearchParams()
  const appointmentId = searchParams.get('appointmentId')
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: { appointmentId: appointmentId || '' }
  })

  const onSubmit = async (data) => {
    setLoading(true)
    setError('')
    try {
      await prescriptionAPI.create({
        appointmentId: parseInt(data.appointmentId),
        medicines: data.medicines,
        notes: data.notes,
      })
      navigate('/doctor/appointments')
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create prescription')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Layout>
      <div className="page-header">
        <h1>Write Prescription</h1>
        <p>Create a prescription for a completed appointment</p>
      </div>

      <div className="card" style={{ maxWidth: 600 }}>
        {error && <div className="alert alert-error">{error}</div>}

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Appointment ID</label>
            <input
              className="form-control"
              type="number"
              placeholder="Enter appointment ID"
              {...register('appointmentId', { required: 'Appointment ID is required' })}
            />
            {errors.appointmentId && <p className="form-error">{errors.appointmentId.message}</p>}
          </div>

          <div className="form-group">
            <label>Medicines</label>
            <textarea
              className="form-control"
              rows={4}
              placeholder="e.g. Paracetamol 500mg - twice daily&#10;Vitamin C - once daily"
              {...register('medicines', { required: 'Medicines are required' })}
              style={{ resize: 'vertical' }}
            />
            {errors.medicines && <p className="form-error">{errors.medicines.message}</p>}
          </div>

          <div className="form-group">
            <label>Notes / Instructions</label>
            <textarea
              className="form-control"
              rows={3}
              placeholder="e.g. Take after meals. Drink plenty of water. Rest for 2 days."
              {...register('notes')}
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="flex gap-3">
            <button className="btn btn-primary" disabled={loading}>
              {loading ? 'Saving...' : '💊 Save Prescription'}
            </button>
            <button type="button" className="btn btn-outline" onClick={() => navigate('/doctor/appointments')}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </Layout>
  )
}
