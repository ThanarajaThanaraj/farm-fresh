import { useState } from 'react'
import { Link } from 'react-router-dom'
import { KeyRound } from 'lucide-react'
import api from '../api/axios'

export default function ForgotPassword() {
  const [mobile, setMobile] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await api.post('/customers/forgot-password', { mobile_number: mobile })
      setSent(true)
    } catch (err) {
      setError(err.response?.data?.detail || 'Something went wrong.')
    }
  }

  return (
    <div className="min-h-screen flex flex-col justify-center px-6 py-10 max-w-sm mx-auto">
      <div className="flex flex-col items-center mb-8">
        <KeyRound size={30} className="text-forest-600 mb-2" />
        <h1 className="font-display text-2xl text-forest-800">Reset password</h1>
        <p className="text-sm text-forest-500 mt-1 text-center">We'll send an OTP to your registered mobile number.</p>
      </div>

      {sent ? (
        <p className="text-center text-forest-700 text-sm">
          If that number is registered, an OTP has been sent. Please check your messages.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input
            className="input-field"
            placeholder="Mobile Number"
            required
            inputMode="numeric"
            maxLength={10}
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
          />
          {error && <p className="text-clay text-sm">{error}</p>}
          <button type="submit" className="btn-primary mt-2">Send OTP</button>
        </form>
      )}

      <p className="text-center text-sm text-forest-600 mt-6">
        <Link to="/login" className="font-semibold text-forest-800 underline">
          Back to login
        </Link>
      </p>
    </div>
  )
}
