import React, { useEffect, useState } from 'react'
import Card from '../../components/UI/Card'
import Button from '../../components/UI/Button'
import api from '../../utils/api'

export default function Settings() {
  const [apiKeys, setApiKeys] = useState([])

  useEffect(() => {
    api.get('/settings/api-keys').then(res => setApiKeys(res.data)).catch(() => {})
  }, [])

  return (
    <div className="space-y-4">
      <Card title="Profile">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input placeholder="Full name" className="p-2 rounded bg-black/20" />
          <input placeholder="Email" className="p-2 rounded bg-black/20" />
          <div className="col-span-2 flex justify-end">
            <Button>Save profile</Button>
          </div>
        </div>
      </Card>

      <Card title="Change password">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <input placeholder="Current password" type="password" className="p-2 rounded bg-black/20" />
          <input placeholder="New password" type="password" className="p-2 rounded bg-black/20" />
          <div className="col-span-2 flex justify-end">
            <Button>Change password</Button>
          </div>
        </div>
      </Card>

      <Card title="API Keys">
        <div className="space-y-3">
          {apiKeys.map(k => (
            <div key={k.id} className="p-2 rounded bg-black/20 flex items-center justify-between">
              <div>
                <div className="font-semibold">{k.name}</div>
                <div className="text-xs text-slate-400">Last used: {k.lastUsed}</div>
              </div>
              <div className="flex gap-2">
                <Button variant="ghost">Revoke</Button>
                <Button>Copy</Button>
              </div>
            </div>
          ))}
          <div className="flex justify-end">
            <Button>Generate Key</Button>
          </div>
        </div>
      </Card>
    </div>
  )
}