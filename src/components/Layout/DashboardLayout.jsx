import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false)
  return (
    <div className="min-h-screen flex">
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((c) => !c)} />
      <div className="flex-1 flex flex-col">
        <Navbar onToggleSidebar={() => setCollapsed((c) => !c)} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}