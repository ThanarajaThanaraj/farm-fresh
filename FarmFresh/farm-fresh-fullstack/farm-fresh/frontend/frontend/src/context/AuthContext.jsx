import { createContext, useContext, useEffect, useState } from 'react'
import api from '../api/axios'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [customer, setCustomer] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('ff_token')
    const cached = localStorage.getItem('ff_customer')
    if (token && cached) {
      setCustomer(JSON.parse(cached))
    }
    setLoading(false)
  }, [])

  const login = (token, customerData) => {
    localStorage.setItem('ff_token', token)
    localStorage.setItem('ff_customer', JSON.stringify(customerData))
    setCustomer(customerData)
  }

  const logout = () => {
    localStorage.removeItem('ff_token')
    localStorage.removeItem('ff_customer')
    setCustomer(null)
  }

  const refreshProfile = async () => {
    const { data } = await api.get('/customers/me')
    localStorage.setItem('ff_customer', JSON.stringify(data))
    setCustomer(data)
    return data
  }

  return (
    <AuthContext.Provider value={{ customer, loading, login, logout, refreshProfile, isAuthenticated: !!customer }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
