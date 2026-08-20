import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Sprout } from 'lucide-react'
import api from '../api/axios'
import { useAuth } from '../context/AuthContext'

const initialForm = {
  full_name: '',
  mobile_number: '',
  email: '',
  village: '',
  password: '',
  confirm_password: '',
}

export default function Register() {
  const [form, setForm] = useState(initialForm)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()
  const { login } = useAuth()

  const handleChange = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirm_password) {
      setError('Passwords do not match.')
      return
    }
    if (!/^[0-9]{10}$/.test(form.mobile_number)) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }

    setSubmitting(true)
    try {
      const { data } = await api.post('/customers/register', {
        full_name: form.full_name,
        mobile_number: form.mobile_number,
        email: form.email,
        village: form.village,
        password: form.password,
      })
      login(data.access_token, data.customer)
      navigate('/customer/dashboard')
    } catch (err) {
      setError(err.response?.data?.detail || 'Registration failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-10 max-w-sm mx-auto">
      <div className="flex flex-col items-center mb-6">
        <Sprout size={32} className="text-forest-600 mb-2" />
        <h1 className="font-display text-2xl text-forest-800">Create your account</h1>
        <p className="text-sm text-forest-500 mt-1 text-center">Join Farm Fresh and order straight from the village.</p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input className="input-field" placeholder="Full Name" required value={form.full_name} onChange={handleChange('full_name')} />
        <input className="input-field" placeholder="Mobile Number" required inputMode="numeric" maxLength={10} value={form.mobile_number} onChange={handleChange('mobile_number')} />
        <input className="input-field" placeholder="Email Address" type="email" required value={form.email} onChange={handleChange('email')} />
        <input className="input-field" placeholder="Village / Location" required value={form.village} onChange={handleChange('village')} />
        <input className="input-field" placeholder="Password" type="password" required minLength={6} value={form.password} onChange={handleChange('password')} />
        <input className="input-field" placeholder="Confirm Password" type="password" required minLength={6} value={form.confirm_password} onChange={handleChange('confirm_password')} />

        {error && <p className="text-clay text-sm">{error}</p>}

        <button type="submit" disabled={submitting} className="btn-primary mt-2">
          {submitting ? 'Creating account...' : 'Register'}
        </button>
      </form>

      <p className="text-center text-sm text-forest-600 mt-6">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-forest-800 underline">
          Login
        </Link>
      </p>
    </div>
  )
}
