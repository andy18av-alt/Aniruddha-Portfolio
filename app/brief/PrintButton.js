'use client'

import { Printer } from 'lucide-react'
import { track } from '@vercel/analytics'

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => { track('brief_print'); window.print() }}
      className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-white/15 text-[12px] text-neutral-200 hover:border-white/35 hover:bg-white/[0.04] transition"
    >
      <Printer className="w-3.5 h-3.5" /> Save as PDF
    </button>
  )
}
