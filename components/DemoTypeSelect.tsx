'use client'
import { useState } from 'react'

const demoTypes = [
  { id: 'websites', label: 'Websites', color: 'text-cyan-400' },
  { id: 'sales-closer', label: 'Sales Closer', color: 'text-orange-400' },
  { id: 'support-agent', label: '24/7 Support Agent', color: 'text-emerald-400' },
  { id: 'content-studio', label: 'Content Studio', color: 'text-fuchsia-400' },
  { id: 'package', label: 'Full Package Demo', color: 'text-amber-400' },
]

export default function DemoTypeSelect({
  value,
  onChangeAction,
}: {
  value: string
  onChangeAction: (val: string) => void
}) {
  const [open, setOpen] = useState(false)
  const selected = demoTypes.find((d) => d.id === value)

  return (
    <div className="relative">
      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center"
      >
        <span className={selected?.color || 'text-white/70'}>
          {selected ? selected.label : 'Choose demo type'}
        </span>
        <span className="text-white/50">▾</span>
      </button>

      {/* Options */}
      {open && (
        <ul className="absolute left-0 right-0 mt-2 bg-black border border-white/10 rounded-xl shadow-xl z-50">
          {demoTypes.map((opt) => (
            <li
              key={opt.id}
              onClick={() => {
                onChangeAction(opt.id)
                setOpen(false)
              }}
              className={`px-4 py-3 hover:bg-white/10 cursor-pointer ${opt.color}`}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
