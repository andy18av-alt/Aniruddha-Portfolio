'use client'

import { MotionConfig } from 'framer-motion'

// Framer Motion follows the visitor's "reduce motion" setting across the site.
export default function MotionProvider({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
