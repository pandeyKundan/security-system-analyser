import React, { useState } from 'react'
import { BellIcon, MoonIcon, SunIcon } from '@heroicons/react/24/outline'
import { useTheme } from '../../context/ThemeContext'
import { useAuth } from '../../context/AuthContext'

export default function Navbar({ onToggleSidebar }) {
  const { dark, toggle } = useTheme()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  return (
    <header className="flex items-center justify-between p-4 border-b border-white/5">
      <div className="flex items-center gap-3">
        <button aria-label="Toggle sidebar" onClick={onToggleSidebar} className="p-2 rounded-md hover:bg-white/2">
          ☰
        </button>
        <div className="text-xs text-slate-400">Welcome back</div>
        <div className="ml-4 text-sm font-semibold neon">Threat Overview</div>
      </div>

      <div className="flex items-center gap-4">
        <button aria-label="Notifications" className="p-2 rounded-md hover:bg-white/2">
          <BellIcon className="w-5 h-5" />
        </button>

        <button aria-label="Toggle theme" onClick={toggle} className="p-2 rounded-md hover:bg-white/2">
          {dark ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
        </button>

        <div className="relative">
          <button onClick={() => setOpen(v => !v)} className="flex items-center gap-2 p-2 rounded-md hover:bg-white/2">
            <div className="w-8 h-8 rounded-full bg-slate-600 flex items-center justify-center text-sm">{user?.name?.[0] || 'U'}</div>
            <div className="hidden md:block text-sm">{user?.name}</div>
          </button>

          {open && (
            <div role="menu" className="absolute right-0 mt-2 w-48 bg-[#071326] border border-white/5 rounded-md p-2 shadow-neon z-20">
              <button className="block w-full text-left p-2 rounded hover:bg-white/2" onClick={() => { /* navigate to profile */ }}>Profile</button>
              <button className="block w-full text-left p-2 rounded hover:bg-white/2" onClick={() => { logout() }}>Sign out</button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}