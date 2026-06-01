import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useForm } from 'react-hook-form'
import Layout from '../../components/Layout'
import { appointmentAPI } from '../../services/api'

export default function BookAppointment() {
  const [selectedDoctor, setSelectedDoctor] = useState(null)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm()

  const { data: doctors, isLoading } = useQuery({
    queryKey: ['doctors'],
    queryFn: () => appointmentAPI.getDoctors().then(r => r.data),
  })

  const onSubmit = async (data) => {
    if (!selectedDoctor) return setError('Please select a doctor')
    setLoading(true)
    setError('')
    try {
      await appointmentAPI.book({
        doctorId: selectedDoctor.id,
        date: data.date,
        time: data.time,
      })
      setSuccess('Appointment booked successfully! Waiting for doctor approval.')
      setSelectedDoctor(null)
      reset()
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to book appointment')
    } finally {
      setLoading(false)
    }
  }

  const getSlots = (doctor) => {
    if (!doctor?.availableSlots) return []
    try {
      const parsed = JSON.parse(doctor.availableSlots)
      if (Array.isArray(parsed)) return parsed
    } catch {
      return doctor.availableSlots.split(',').map(s => s.trim())
    }
    return []
  }

  return (
    <Layout>
      <div className="page-header">
        <h1>Book Appointment</h1>
        <p>Choose a doctor and schedule your visit</p>
      </div>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      {isLoading ? (
        <div className="loading"><div className="spinner" /> Loading doctors...</div>
      ) : (
        <>
          <div className="card" style={{ marginBottom: 24 }}>
            <div className="card-header">
              <h3 className="card-title">Available Doctors</h3>
            </div>
            <div className="doctors-grid">
              {doctors?.map(doc => (
                <div
                  key={doc.id}
                  className="doctor-card"
                  style={{
                    border: selectedDoctor?.id === doc.id ? '2px solid var(--primary)' : undefined,
                    cursor: 'pointer'
                  }}
                  onClick={() => setSelectedDoctor(doc)}
                >
                  <div className="doctor-avatar">
                    {doc.user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div className="doctor-name">Dr. {doc.user?.name}</div>
                  <div className="doctor-spec">{doc.specialization}</div>
                  <div className="doctor-info">
                    {doc.experience} years experience
                  </div>
                  {selectedDoctor?.id === doc.id && (
                    <div style={{ color: 'var(--primary)', fontSize: 13, fontWeight: 600 }}>
                      ✓ Selected
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {selectedDoctor && (
            <div className="card">
              <div className="card-header">
                <h3 className="card-title">Schedule with Dr. {selectedDoctor.user?.name}</h3>
              </div>
              <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: 400 }}>
                <div className="form-group">
                  <label>Appointment Date</label>
                  <input
                    className="form-control"
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    {...register('date', { required: 'Date is required' })}
                  />
                  {errors.date && <p className="form-error">{errors.date.message}</p>}
                </div>

                <div className="form-group">
                  <label>Time Slot</label>
                  <select className="form-control" {...register('time', { required: 'Time is required' })}>
                    <option value="">-- Select a time slot --</option>
                    {getSlots(selectedDoctor).map(slot => (
                      <option key={slot} value={slot}>{slot}</option>
                    ))}
                  </select>
                  {errors.time && <p className="form-error">{errors.time.message}</p>}
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  <button className="btn btn-primary" disabled={loading}>
                    {loading ? 'Booking...' : '📅 Book Appointment'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => setSelectedDoctor(null)}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}
        </>
      )}
    </Layout>
  )
}
