import React, { useEffect, useState } from 'react'
import Card from '../../components/UI/Card'
import VulnerabilityChart from '../../components/Charts/VulnerabilityChart'
import api from '../../utils/api'
import { Link } from 'react-router-dom'
import Badge from '../../components/UI/Badge'

export default function Home() {
  const [scans, setScans] = useState([])
  useEffect(() => {
    api.get('/scans').then(res => setScans(res.data)).catch(() => {})
  }, [])

  const totals = {
    scanned: scans.length,
    critical: 1,
    high: scans.reduce((s, r) => s + (r.high || 0), 0),
    medium: scans.reduce((s, r) => s + (r.medium || 0), 0),
    low: scans.reduce((s, r) => s + (r.low || 0), 0)
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card title="Total Targets">
          <div className="text-3xl font-bold">{totals.scanned}</div>
          <div className="text-sm text-slate-400 mt-1">Scanned applications</div>
        </Card>

        <Card title="Risk Summary">
          <div className="flex gap-2 items-center">
            <Badge tone="Critical">Critical</Badge>
            <Badge tone="High">High</Badge>
            <Badge tone="Medium">Medium</Badge>
            <Badge tone="Low">Low</Badge>
          </div>
        </Card>

        <Card title="Latest Scan">
          {scans[0] ? (
            <div>
              <div className="font-semibold">{scans[0].target}</div>
              <div className="text-sm text-slate-400">Status: <span className="ml-2">{scans[0].status}</span></div>
              <Link to={`/scan/${scans[0].id}`} className="mt-2 inline-block text-cyan-400">View details</Link>
            </div>
          ) : <div className="text-sm text-slate-400">No scans yet</div>}
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <Card title="Vulnerabilities">
          <div className="flex items-center gap-4">
            <VulnerabilityChart data={[1, totals.high, totals.medium, totals.low]} />
            <div className="text-sm">
              <div className="mb-1">High: {totals.high}</div>
              <div className="mb-1">Medium: {totals.medium}</div>
              <div className="mb-1">Low: {totals.low}</div>
            </div>
          </div>
        </Card>

        <Card title="Notifications" className="lg:col-span-2">
          <ul className="space-y-2 text-sm text-slate-300">
            <li className="p-2 rounded hover:bg-white/2">Scan completed: api.example.com <span className="text-slate-400 text-xs">2h ago</span></li>
            <li className="p-2 rounded hover:bg-white/2">New API key created <span className="text-slate-400 text-xs">1d ago</span></li>
          </ul>
        </Card>
      </div>
    </div>
  )
}