import React, { useState } from 'react'
import Button from '../../components/UI/Button'

export default function ForgotPassword() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // placeholder: call API to send reset email
    setSent(true)
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md card-panel p-6 rounded-lg">
        <h1 className="text-xl font-bold neon">Reset password</h1>
        <p className="text-sm text-slate-400">We will send you a password reset link if the account exists.</p>

        {!sent ? (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <div>
              <label className="text-xs text-slate-300">Email</label>
              <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full mt-1 p-2 rounded bg-black/20 border border-white/5" />
            </div>
            <div className="flex justify-end">
              <Button type="submit" variant="primary">Send link</Button>
            </div>
          </form>
        ) : (
          <div className="mt-4 text-green-400">A reset link has been sent if the account exists.</div>
        )}
      </div>
    </div>
  )
}