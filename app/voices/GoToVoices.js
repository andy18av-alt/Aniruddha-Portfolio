'use client'

import { useEffect } from 'react'

export default function GoToVoices() {
  useEffect(() => {
    window.location.replace('/#voices')
  }, [])
  return null
}
