import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import DashboardLayout from './components/Layout/DashboardLayout'
import Home from './pages/dashboard/Home'
import Targets from './pages/targets/Targets'
import ScanViewer from './pages/scan/ScanViewer'
import RealTimeScan from './pages/scan/RealTimeScan'
import Settings from './pages/settings/Settings'
import { useAuth } from './context/AuthContext'

export default function AppRouter() {
  const { user } = useAuth()
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      <Route
        path="/"
        element={user ? <DashboardLayout /> : <Navigate to="/login" replace />}
      >
        <Route index element={<Home />} />
        <Route path="targets" element={<Targets />} />
        <Route path="scan/:scanId" element={<ScanViewer />} />
        <Route path="scan-progress" element={<RealTimeScan />} />
        <Route path="settings" element={<Settings />} />
      </Route>

      <Route path="*" element={<Navigate to={user ? '/' : '/login'} replace />} />
    </Routes>
  )
}