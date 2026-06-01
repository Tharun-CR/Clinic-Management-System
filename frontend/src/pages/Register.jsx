import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { useAuth } from '../context/AuthContext'
import { authAPI } from '../services/api'

export default function Register() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [role, setRole] = useState('PATIENT')
  const [selectedSlots, setSelectedSlots] = useState([])
  const [showPassword, setShowPassword] = useState(false)

  const ALL_SLOTS = [
    '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
    '12:00', '14:00', '14:30', '15:00', '15:30', '16:00',
    '16:30', '17:00', '17:30', '18:00'
  ]

  const toggleSlot = (slot) => {
    setSelectedSlots(prev =>
      prev.includes(slot) ? prev.filter(s => s !== slot) : [...prev, slot]
    )
  }

  const { register, handleSubmit, formState: { errors } } = useForm()

  const onSubmit = async (data) => {
    setLoading(true)
    setError('')
    try {
      const payload = { ...data, role, availableSlots: JSON.stringify(selectedSlots) }
      const res = await authAPI.register(payload)
      login(res.data)
      if (role === 'PATIENT') navigate('/patient')
      else if (role === 'DOCTOR') navigate('/doctor')
      else navigate('/admin')
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-logo">
          <h1>🏥 SmartClinic</h1>
          <p>Clinic Management System</p>
        </div>

        <h2 className="auth-title">Create account</h2>
        <p className="auth-subtitle">Register as a new user</p>

        {error && <div className="alert alert-error">{error}</div>}

        {/* Role Selector */}
        <div className="role-tabs" style={{ marginBottom: 20 }}>
          {['PATIENT', 'DOCTOR', 'ADMIN'].map(r => (
            <button
              key={r}
              type="button"
              className={`role-tab${role === r ? ' active' : ''}`}
              onClick={() => setRole(r)}
            >
              {r === 'PATIENT' ? '🧑‍🦱' : r === 'DOCTOR' ? '👨‍⚕️' : '⚙️'} {r}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label>Full Name</label>
            <input className="form-control" placeholder="Enter your full name"
              {...register('name', { required: 'Name is required' })} />
            {errors.name && <p className="form-error">{errors.name.message}</p>}
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" placeholder="you@example.com"
              {...register('email', { required: 'Email is required' })} />
            {errors.email && <p className="form-error">{errors.email.message}</p>}
          </div>

          <div className="form-group">
            <label>Password</label>
            <div style={{ position: 'relative' }}>
              <input
                className="form-control"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                style={{ paddingRight: 44 }}
                {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 characters' } })}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: 18,
                  color: '#00ffff',
                  padding: 0,
                  display: 'flex',
                  alignItems: 'center',
                  filter: 'drop-shadow(0 0 4px rgba(0,255,255,0.6))'
                }}
              >
                {showPassword ? '🙈' : '👁️'}
              </button>
            </div>
            {errors.password && <p className="form-error">{errors.password.message}</p>}
          </div>

          {/* Patient-specific fields */}
          {role === 'PATIENT' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                <div className="form-group">
                  <label>Age</label>
                  <input className="form-control" type="number" placeholder="25"
                    {...register('age')} />
                </div>
                <div className="form-group">
                  <label>Blood Group</label>
                  <select className="form-control" {...register('bloodGroup')}>
                    <option value="">Select</option>
                    {['A+','A-','B+','B-','O+','O-','AB+','AB-'].map(bg => (
                      <option key={bg} value={bg}>{bg}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Contact Number</label>
                <input
                  className="form-control"
                  placeholder="+91 XXXXXXXXXX"
                  type="tel"
                  maxLength={10}
                  onKeyPress={(e) => !/[0-9]/.test(e.key) && e.preventDefault()}
                  {...register('contact', {
                    required: 'Contact number is required',
                    pattern: { value: /^[0-9]{10}$/, message: 'Enter valid 10 digit number' }
                  })}
                />
                {errors.contact && <p className="form-error">{errors.contact.message}</p>}
              </div>
            </>
          )}

          {/* Doctor-specific fields */}
          {role === 'DOCTOR' && (
            <>
              <div className="form-group">
                <label>Specialization</label>
                <select className="form-control" {...register('specialization', { required: 'Specialization is required' })}>
                  <option value="">-- Select Specialization --</option>
                  <option value="General Physician">🩺 General Physician</option>
                  <option value="Cardiologist">❤️ Cardiologist</option>
                  <option value="Neurologist">🧠 Neurologist</option>
                  <option value="Orthopedic">🦴 Orthopedic</option>
                  <option value="Pediatrician">👶 Pediatrician</option>
                  <option value="Dermatologist">🧴 Dermatologist</option>
                  <option value="Gynecologist">🌸 Gynecologist</option>
                  <option value="ENT Specialist">👂 ENT Specialist</option>
                  <option value="Ophthalmologist">👁️ Ophthalmologist</option>
                  <option value="Psychiatrist">🧘 Psychiatrist</option>
                  <option value="Dentist">🦷 Dentist</option>
                  <option value="Urologist">💉 Urologist</option>
                  <option value="Gastroenterologist">🫁 Gastroenterologist</option>
                  <option value="Oncologist">🔬 Oncologist</option>
                  <option value="Endocrinologist">⚗️ Endocrinologist</option>
                </select>
                {errors.specialization && <p className="form-error">{errors.specialization.message}</p>}
              </div>
              <div className="form-group">
                <label>Experience (years)</label>
                <input className="form-control" type="number" placeholder="5"
                  {...register('experience')} />
              </div>
              <div className="form-group">
                <label>Available Time Slots <span style={{ color: 'var(--text-light)', fontSize: 12 }}>(click to select)</span></label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 6 }}>
                  {ALL_SLOTS.map(slot => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => toggleSlot(slot)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 6,
                        border: selectedSlots.includes(slot) ? '2px solid var(--primary)' : '1px solid var(--border)',
                        background: selectedSlots.includes(slot) ? '#eff6ff' : 'var(--white)',
                        color: selectedSlots.includes(slot) ? 'var(--primary)' : 'var(--text)',
                        fontWeight: selectedSlots.includes(slot) ? 600 : 400,
                        fontSize: 13,
                        cursor: 'pointer',
                        transition: 'all 0.15s'
                      }}
                    >
                      {selectedSlots.includes(slot) ? '✓ ' : ''}{slot}
                    </button>
                  ))}
                </div>
                {selectedSlots.length === 0 && (
                  <p style={{ fontSize: 12, color: 'var(--text-light)', marginTop: 6 }}>
                    No slots selected yet
                  </p>
                )}
                {selectedSlots.length > 0 && (
                  <p style={{ fontSize: 12, color: 'var(--secondary)', marginTop: 6 }}>
                    ✅ {selectedSlots.length} slot(s) selected: {selectedSlots.join(', ')}
                  </p>
                )}
              </div>
            </>
          )}

          <button className="btn btn-primary w-full" style={{ marginTop: 8, padding: '12px' }} disabled={loading}>
            {loading ? 'Creating account...' : 'Create Account'}
          </button>
        </form>

        <p className="auth-footer">
          Already have an account? <Link to="/login">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
