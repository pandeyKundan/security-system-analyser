import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import api from '../../utils/api'
import Card from '../../components/UI/Card'
import Badge from '../../components/UI/Badge'
import Button from '../../components/UI/Button'

export default function ScanViewer() {
  const { scanId } = useParams()
  const [scan, setScan] = useState(null)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    api.get(`/scans/${scanId || 'scan-1'}`).then(res => setScan(res.data)).catch(() => {})
  }, [scanId])

  if (!scan) return <div>Loading...</div>

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        <Card title="Vulnerabilities">
          <div className="space-y-3">
            {scan.vulnerabilities.map(v => (
              <div key={v.id} className="p-3 rounded hover:bg-white/2 flex items-start justify-between">
                <div>
                  <div className="font-semibold">{v.title}</div>
                  <div className="text-xs text-slate-400">{v.path} • {v.description}</div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge tone={v.severity}>{v.severity}</Badge>
                  <Button variant="ghost" onClick={() => setSelected(v)}>Inspect</Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Export">
          <div className="flex gap-2">
            <Button onClick={() => alert('Export PDF placeholder')}>Export PDF</Button>
            <Button onClick={() => alert('Export CSV placeholder')}>Export CSV</Button>
            <Button onClick={() => alert('Export JSON placeholder')}>Export JSON</Button>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card title="Details">
          {selected ? (
            <div>
              <div className="font-semibold">{selected.title}</div>
              <div className="text-sm mt-2">{selected.description}</div>
              <pre className="mt-3 bg-black/20 p-2 rounded text-xs overflow-auto">{JSON.stringify(selected, null, 2)}</pre>
            </div>
          ) : <div className="text-sm text-slate-400">Select a vulnerability to see details</div>}
        </Card>

        <Card title="Raw Output">
          <pre className="bg-black/20 p-2 rounded text-xs overflow-auto">{JSON.stringify(scan.raw, null, 2)}</pre>
        </Card>
      </div>
    </div>
  )
}