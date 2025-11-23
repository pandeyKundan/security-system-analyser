import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../../components/UI/Button'
import { useAuth } from '../../context/AuthContext'

export default function Register() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    try {
      await register(form)
      navigate('/')
    } catch (err) {
      // handle error
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md card-panel p-6 rounded-lg">
        <header className="mb-4">
          <h1 className="text-2xl font-bold neon">Create account</h1>
          <p className="text-sm text-slate-400">Register to start scanning</p>
        </header>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs text-slate-300">Full name</label>
            <input required value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} className="w-full mt-1 p-2 rounded bg-black/20 border border-white/5" />
          </div>
          <div>
            <label className="text-xs text-slate-300">Email</label>
            <input required type="email" value={form.email} onChange={(e) => setForm({...form, email: e.target.value})} className="w-full mt-1 p-2 rounded bg-black/20 border border-white/5" />
          </div>
          <div>
            <label className="text-xs text-slate-300">Password</label>
            <input required type="password" value={form.password} onChange={(e) => setForm({...form, password: e.target.value})} className="w-full mt-1 p-2 rounded bg-black/20 border border-white/5" />
          </div>

          <div className="flex justify-end">
            <Button type="submit" variant="primary" disabled={loading}>{loading ? 'Creating...' : 'Create account'}</Button>
          </div>
        </form>
      </div>
    </div>
  )
}