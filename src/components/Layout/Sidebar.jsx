import React from 'react'
import { NavLink } from 'react-router-dom'
import { HomeIcon, ShieldCheckIcon, Cog6ToothIcon, DocumentTextIcon } from '@heroicons/react/24/outline'
import clsx from 'clsx'

const items = [
  { to: '/', label: 'Overview', icon: HomeIcon },
  { to: '/targets', label: 'Targets', icon: DocumentTextIcon },
  { to: '/scan-progress', label: 'Scan Progress', icon: ShieldCheckIcon },
  { to: '/settings', label: 'Settings', icon: Cog6ToothIcon }
]

export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside className={clsx('bg-[#071326] text-slate-200 w-64 min-w-[16rem] transition-all duration-200', collapsed && 'w-20')}>
      <div className="p-4 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded bg-gradient-to-br from-cyan-400 to-teal-400 flex items-center justify-center text-black font-bold">W</div>
          {!collapsed && <div>
            <div className="text-sm font-semibold">WAS Analyzer</div>
            <div className="text-xs text-slate-400">Security Dashboard</div>
          </div>}
        </div>
        <button aria-label="Toggle sidebar" onClick={onToggle} className="text-slate-300/80 hover:text-white">
          {collapsed ? '→' : '←'}
        </button>
      </div>

      <nav className="p-3">
        <ul className="space-y-1">
          {items.map(({ to, label, icon: Icon }) => (
            <li key={to}>
              <NavLink to={to} className={({ isActive }) => clsx('flex items-center gap-3 p-2 rounded-md hover:bg-white/2', isActive && 'bg-white/3')}>
                <Icon className="w-5 h-5" />
                {!collapsed && <span className="text-sm">{label}</span>}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}