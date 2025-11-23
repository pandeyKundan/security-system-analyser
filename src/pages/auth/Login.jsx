import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../../components/UI/Button'
import { useAuth } from '../../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await login(form)
      navigate('/')
    } catch (err) {
      setError('Invalid credentials')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md card-panel p-6 rounded-lg">
        <header className="mb-4">
          <h1 className="text-2xl font-bold neon">WAS Analyzer</h1>
          <p className="text-sm text-slate-400">Sign in to continue to your dashboard</p>
        </header>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-300">Email</label>
            <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full mt-1 p-2 rounded bg-black/20 border border-white/5" />
          </div>
          <div>
            <label className="text-xs text-slate-300">Password</label>
            <input required type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="w-full mt-1 p-2 rounded bg-black/20 border border-white/5" />
          </div>

          {error && <div className="text-sm text-red-400">{error}</div>}

          <div className="flex items-center justify-between">
            <Button type="submit" variant="primary" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</Button>
            <Link to="/forgot-password" className="text-sm text-slate-400 hover:underline">Forgot?</Link>
          </div>

          <div className="text-center text-sm text-slate-400">
            Don't have an account? <Link to="/register" className="text-cyan-400 hover:underline">Register</Link>
          </div>
        </form>
      </div>
    </div>
  )
}