import React from 'react'

export default function Card({ children, title, className }) {
  return (
    <section className={`card-panel rounded-lg p-4 ${className || ''}`} aria-labelledby={title ? `${title}-id` : undefined}>
      {title ? <h3 id={`${title}-id`} className="text-sm font-medium text-slate-200 mb-2 neon">{title}</h3> : null}
      {children}
    </section>
  )
}