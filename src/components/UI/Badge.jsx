import React from 'react'
import clsx from 'clsx'

const severityMap = {
  Critical: 'bg-red-600 text-white',
  High: 'bg-orange-500 text-black',
  Medium: 'bg-yellow-400 text-black',
  Low: 'bg-emerald-500 text-black',
  pending: 'bg-gray-600 text-white',
  scanning: 'bg-indigo-600 text-white',
  completed: 'bg-green-600 text-white'
}

export default function Badge({ children, tone }) {
  return (
    <span className={clsx('px-2 py-1 rounded-full text-xs font-semibold', severityMap[tone] || 'bg-slate-700')}>
      {children}
    </span>
  )
}