import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:5002/api',
})

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// ===== AUTH =====
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
}

// ===== APPOINTMENTS =====
export const appointmentAPI = {
  // Patient
  book: (data) => api.post('/patient/appointments', data),
  myAppointments: () => api.get('/patient/appointments'),
  cancel: (id) => api.patch(`/patient/appointments/${id}/cancel`),
  getDoctors: () => api.get('/patient/doctors'),
  // Doctor
  doctorAppointments: () => api.get('/doctor/appointments'),
  updateStatus: (id, status) => api.patch(`/doctor/appointments/${id}/status?status=${status}`),
  // Admin
  allAppointments: () => api.get('/admin/appointments'),
}

// ===== PRESCRIPTIONS =====
export const prescriptionAPI = {
  create: (data) => api.post('/doctor/prescriptions', data),
  getByAppointment: (id) => api.get(`/doctor/prescriptions/${id}`),
  myPrescriptions: () => api.get('/patient/prescriptions'),
}

// ===== INVOICES =====
export const invoiceAPI = {
  myInvoices: () => api.get('/patient/invoices'),
  allInvoices: () => api.get('/admin/invoices'),
  markPaid: (id) => api.patch(`/admin/invoices/${id}/pay`),
}

// ===== ADMIN =====
export const adminAPI = {
  dashboard: () => api.get('/admin/dashboard'),
  getDoctors: () => api.get('/admin/doctors'),
  deleteDoctor: (id) => api.delete(`/admin/doctors/${id}`),
  getUsers: () => api.get('/admin/users'),
}

export default api
