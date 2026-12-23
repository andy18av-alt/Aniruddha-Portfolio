'use client'

import { useEffect } from 'react'
import { track } from '@vercel/analytics'

// Lets you see in Vercel Analytics when someone opens a tailored page.
export default function TrackView({ slug }) {
  useEffect(() => { track('tailored_page_view', { slug }) }, [slug])
  return null
}
