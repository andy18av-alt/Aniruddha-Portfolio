'use client'

import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'

// On phones the button used to sit on top of the text. There it is now smaller,
// stays out of the first screen, and slides away while the reader scrolls down
// (it comes back on scroll up or near the end of the page). Desktop is unchanged.
export default function WhatsAppButton() {
  const phoneNumber = '919739299852'
  const message = encodeURIComponent(
    'Hi Aniruddha, I came across your portfolio and would like to connect.'
  )
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    let lastY = window.scrollY
    const update = () => {
      if (!mq.matches) { setHidden(false); return }
      const y = window.scrollY
      const pastFirstScreen = y > window.innerHeight * 0.9
      const nearEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 160
      const goingDown = y > lastY + 2
      const goingUp = y < lastY - 2
      lastY = y
      setHidden((was) => {
        if (nearEnd) return false
        if (!pastFirstScreen) return true
        if (goingDown) return true
        if (goingUp) return false
        return was
      })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    mq.addEventListener?.('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      mq.removeEventListener?.('change', update)
    }
  }, [])

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`whatsapp-fab fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-11 h-11 md:w-14 md:h-14 rounded-full bg-green-500/90 backdrop-blur-md text-white shadow-2xl hover:scale-110 transition-all duration-300 ${
        hidden ? 'translate-y-24 opacity-0 pointer-events-none' : ''
      }`}
      aria-label="Chat on WhatsApp"
      aria-hidden={hidden || undefined}
      tabIndex={hidden ? -1 : undefined}
    >
      <FaWhatsapp className="w-6 h-6 md:w-[30px] md:h-[30px]" />
    </a>
  )
}
