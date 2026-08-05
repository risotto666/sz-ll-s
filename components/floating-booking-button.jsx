"use client"

import { useState, useEffect } from "react"
import { Calendar } from "lucide-react"

export default function FloatingBookingButton({ onBook }) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Hero section megközelítőleg 600px magas
      setIsVisible(window.scrollY > 600)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      {isVisible && (
        <button
          onClick={onBook}
          className="fixed bottom-6 right-6 bg-accent text-accent-foreground p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 z-40 md:bottom-8 md:right-8 animate-bounce"
          aria-label="Foglalás"
        >
          <Calendar size={28} />
        </button>
      )}
    </>
  )
}
