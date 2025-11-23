// Central axios instance wired to VITE_API_URL and VITE_USE_MOCK.
// To switch to your real backend, set VITE_API_URL in env and set VITE_USE_MOCK=false
import axios from 'axios'
import mockData from '../mocks/data' // lightweight mock used only when VITE_USE_MOCK !== 'false'

// Read environment-driven base URL and mock toggle (Vite exposes env vars via import.meta.env)
const BASE_URL = import.meta.env.VITE_API_URL || '/api'
const USE_MOCK = import.meta.env.VITE_USE_MOCK !== 'false' // default: true (unless explicitly 'false')

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000
})

// Attach token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers['Authorization'] = `Bearer ${token}`
  return config
}, (err) => Promise.reject(err))

// -- Mocking layer (only active when USE_MOCK is true) --
// This makes it easy to run the UI locally with demo data.
// In production set VITE_USE_MOCK=false and point VITE_API_URL to your backend.
if (USE_MOCK) {
  // Response interceptor catches network errors and provides mock responses for demo endpoints.
  api.interceptors.response.use(async (response) => response, async (error) => {
    const { config } = error
    if (!config || !config.url) throw error

    const { url, method, data } = config
    const body = data ? (() => { try { return JSON.parse(data) } catch { return undefined } })() : undefined

    // Simple mock routing
    if (url.endsWith('/auth/login') && method === 'post') {
      return {
        data: { token: 'mock-jwt-token', user: mockData.user },
        status: 200,
        statusText: 'OK',
        headers: {},
        config
      }
    }

    if (url.endsWith('/auth/register') && method === 'post') {
      return {
        data: { token: 'mock-jwt-token', user: { ...mockData.user, email: body?.email } },
        status: 201,
        statusText: 'Created',
        headers: {},
        config
      }
    }

    if (url.endsWith('/auth/me') && method === 'get') {
      return { data: { user: mockData.user }, status: 200, statusText: 'OK', headers: {}, config }
    }

    if (url.endsWith('/targets') && method === 'get') {
      return { data: mockData.targets, status: 200, statusText: 'OK', headers: {}, config }
    }

    if (url.match(/\/targets\/\d+\/scan/) && method === 'post') {
      return { data: { scanId: 'scan-' + Math.random().toString(36).slice(2) }, status: 202, statusText: 'Accepted', headers: {}, config }
    }

    if (url.endsWith('/scans') && method === 'get') {
      return { data: mockData.scans, status: 200, statusText: 'OK', headers: {}, config }
    }

    if (url.match(/\/scans\/.+/) && method === 'get') {
      const id = url.split('/').pop()
      const scan = mockData.scanResults.find(s => s.id === id) || mockData.scanResults[0]
      return { data: scan, status: 200, statusText: 'OK', headers: {}, config }
    }

    if (url.endsWith('/settings/api-keys') && method === 'get') {
      return { data: mockData.apiKeys, status: 200, statusText: 'OK', headers: {}, config }
    }

    // Fallback: forward original error if not matched
    throw error
  })
}

export default api