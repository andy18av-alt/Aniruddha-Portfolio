'use client'

import { useEffect, useState } from 'react'
import { FaWhatsapp } from 'react-icons/fa'

// On phones the floating button used to sit on top of the text while reading.
// There it is now smaller and shows only near the end of the page (Contact and
// footer), so it never covers the sections above. Desktop is unchanged.
export default function WhatsAppButton() {
  const phoneNumber = '919739299852'
  const message = encodeURIComponent(
    'Hi Aniruddha, I came across your portfolio and would like to connect.'
  )
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)')
    const update = () => {
      if (!mq.matches) { setHidden(false); return }
      const contact = document.getElementById('contact')
      const nearEnd = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.6
        : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 160
      setHidden(!nearEnd)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    mq.addEventListener?.('change', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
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
