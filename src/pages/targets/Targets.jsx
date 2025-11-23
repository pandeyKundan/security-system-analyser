import React, { useEffect, useMemo, useState } from 'react'
import Card from '../../components/UI/Card'
import Button from '../../components/UI/Button'
import api from '../../utils/api'
import useDebounce from '../../hooks/useDebounce'
import Badge from '../../components/UI/Badge'

export default function Targets() {
  const [targets, setTargets] = useState([])
  const [query, setQuery] = useState('')
  const debounced = useDebounce(query, 300)
  const [page, setPage] = useState(1)
  const perPage = 5

  useEffect(() => {
    api.get('/targets').then(res => setTargets(res.data)).catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    return targets.filter(t => t.url.includes(debounced))
  }, [targets, debounced])

  const pageData = filtered.slice((page - 1) * perPage, page * perPage)

  function handleAdd(e) {
    e.preventDefault()
    alert('Add target - placeholder')
  }

  return (
    <div className="space-y-4">
      <Card title="Manage Targets">
        <form onSubmit={handleAdd} className="flex gap-2">
          <input placeholder="https://example.com" className="flex-1 p-2 bg-black/20 rounded border border-white/5" />
          <Button type="submit">Add</Button>
        </form>
      </Card>

      <Card title="Scanned Targets">
        <div className="mb-3 flex items-center justify-between">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search targets" className="p-2 rounded bg-black/20 border border-white/5" />
          <div className="text-sm text-slate-400">Results: {filtered.length}</div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="py-2">URL</th>
                <th className="py-2">Created</th>
                <th className="py-2">Status</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageData.map(t => (
                <tr key={t.id} className="border-t border-white/5">
                  <td className="py-3">{t.url}</td>
                  <td className="py-3 text-slate-400">{t.createdAt}</td>
                  <td className="py-3"><Badge tone={t.lastScanStatus}>{t.lastScanStatus}</Badge></td>
                  <td className="py-3">
                    <div className="flex gap-2">
                      <Button onClick={() => alert('Start scan - placeholder')}>Scan</Button>
                      <Button variant="ghost" onClick={() => alert('View - placeholder')}>View</Button>
                    </div>
                  </td>
                </tr>
              ))}
              {pageData.length === 0 && (
                <tr><td colSpan="4" className="py-4 text-slate-400">No targets found.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="text-sm text-slate-400">Page {page}</div>
          <div className="flex gap-2">
            <Button onClick={() => setPage(p => Math.max(1, p - 1))}>Prev</Button>
            <Button onClick={() => setPage(p => p + 1)}>Next</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}