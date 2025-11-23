import React from 'react'
import clsx from 'clsx'

export default function Button({ children, className, variant = 'primary', ...props }) {
  const base = 'px-4 py-2 rounded-md text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-offset-2'
  const variants = {
    primary: 'bg-gradient-to-r from-cyan-500 to-teal-400 text-black shadow',
    ghost: 'bg-transparent border border-white/5 text-slate-200',
    danger: 'bg-red-600 text-white'
  }
  return (
    <button className={clsx(base, variants[variant], className)} {...props}>
      {children}
    </button>
  )
}