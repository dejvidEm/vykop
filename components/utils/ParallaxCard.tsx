"use client"

import { useEffect, useRef } from "react"

interface Props {
  children: React.ReactNode
  className?: string
  strength?: number
}

export default function ParallaxCard({ children, className = "", strength = 16 }: Props) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const update = () => {
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const relCenter = rect.top + rect.height / 2 - vh / 2
      const y = (relCenter / vh) * strength
      el.style.transform = `translateY(${-y}px)`
    }

    window.addEventListener("scroll", update, { passive: true })
    update()
    return () => window.removeEventListener("scroll", update)
  }, [strength])

  return (
    <div ref={ref} className={`will-change-transform ${className}`}>
      {children}
    </div>
  )
}
