import React, { createContext, useContext, useState, useEffect } from 'react'
import api from '../utils/api'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const token = localStorage.getItem('token')
    if (token) {
      api.get('/auth/me').then((res) => {
        setUser(res.data.user)
        setLoading(false)
      }).catch(() => {
        setUser(null)
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [])

  async function login({ email, password }) {
    const res = await api.post('/auth/login', { email, password })
    localStorage.setItem('token', res.data.token)
    setUser(res.data.user)
    return res
  }

  async function register(payload) {
    const res = await api.post('/auth/register', payload)
    localStorage.setItem('token', res.data.token)
    setUser(res.data.user)
    return res
  }

  function logout() {
    localStorage.removeItem('token')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}