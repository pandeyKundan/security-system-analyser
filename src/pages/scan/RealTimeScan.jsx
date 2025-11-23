import React, { useEffect, useRef, useState } from 'react'
import Card from '../../components/UI/Card'
import Button from '../../components/UI/Button'

export default function RealTimeScan() {
  const [progress, setProgress] = useState(0)
  const [logs, setLogs] = useState([])
  const [running, setRunning] = useState(false)
  const logsRef = useRef(null)

  useEffect(() => {
    let interval
    if (running) {
      interval = setInterval(() => {
        setProgress(p => {
          const next = Math.min(100, p + Math.floor(Math.random() * 8) + 2)
          setLogs(l => [...l, `${new Date().toLocaleTimeString()} - scanning... ${next}%`])
          return next
        })
      }, 800)
    }
    return () => clearInterval(interval)
  }, [running])

  useEffect(() => {
    if (logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight
    }
  }, [logs])

  function start() {
    setRunning(true)
    setLogs([`${new Date().toLocaleTimeString()} - scan started`])
    setProgress(0)
  }

  function stop() {
    setRunning(false)
    setLogs(l => [...l, `${new Date().toLocaleTimeString()} - scan stopped`])
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      <div className="lg:col-span-2 space-y-4">
        <Card title="Live Scan">
          <div className="mb-3">
            <div className="w-full bg-white/5 rounded h-4 overflow-hidden">
              <div style={{ width: `${progress}%` }} className="h-4 bg-gradient-to-r from-cyan-400 to-teal-400"></div>
            </div>
            <div className="text-xs text-slate-400 mt-2">Progress: {progress}%</div>
            <div className="mt-3">
              {!running ? <Button onClick={start}>Start Scan</Button> : <Button variant="danger" onClick={stop}>Stop</Button>}
            </div>
          </div>

          <div className="p-2 bg-black/20 rounded">
            <div ref={logsRef} className="h-48 overflow-auto text-xs">
              {logs.map((l, i) => <div key={i} className="py-1 text-slate-300">{l}</div>)}
            </div>
          </div>
        </Card>
      </div>

      <div className="space-y-4">
        <Card title="Scan Controls">
          <div className="text-sm text-slate-400">Configure scan options (placeholders):</div>
          <div className="mt-2">
            <div className="text-xs">Depth</div>
            <input type="range" min="1" max="5" defaultValue="3" className="w-full" />
          </div>
          <div className="mt-2">
            <div className="text-xs">Threads</div>
            <input type="range" min="1" max="10" defaultValue="4" className="w-full" />
          </div>
        </Card>

        <Card title="Recent Scans">
          <ul className="text-sm space-y-2">
            <li className="p-2 rounded hover:bg-white/2">scan-1 • Completed</li>
            <li className="p-2 rounded hover:bg-white/2">scan-2 • Running</li>
          </ul>
        </Card>
      </div>
    </div>
  )
}