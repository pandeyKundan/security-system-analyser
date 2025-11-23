const user = {
  id: 'u1',
  name: 'Kundan Pandey',
  email: 'kundan@example.com',
  avatar: null
}

const targets = [
  { id: 1, url: 'https://api.example.com', createdAt: '2025-10-01', lastScanStatus: 'completed' },
  { id: 2, url: 'https://admin.example.com', createdAt: '2025-09-11', lastScanStatus: 'pending' },
  { id: 3, url: 'https://shop.example.com', createdAt: '2025-08-02', lastScanStatus: 'scanning' }
]

const scans = [
  { id: 'scan-1', target: 'https://api.example.com', date: '2025-11-10', status: 'completed', high: 2, medium: 5, low: 12 },
  { id: 'scan-2', target: 'https://admin.example.com', date: '2025-11-15', status: 'scanning', high: 1, medium: 2, low: 0 }
]

const scanResults = [
  {
    id: 'scan-1',
    meta: { target: 'https://api.example.com', duration: '2m30s' },
    vulnerabilities: [
      { id: 'v1', title: 'SQL Injection', severity: 'Critical', description: 'Unsanitized parameter leads to SQLi', path: '/login', evidence: 'payload...' },
      { id: 'v2', title: 'XSS - Reflected', severity: 'High', description: 'Reflected input is not escaped', path: '/search', evidence: '<script>' }
    ],
    raw: { mock: true, details: 'Full JSON payload would be here' }
  }
]

const apiKeys = [
  { id: 'key-1', name: 'CI Pipeline', createdAt: '2025-01-10', lastUsed: '2025-11-01' }
]

export default {
  user,
  targets,
  scans,
  scanResults,
  apiKeys
}