"use client"

import { useEffect, useRef, ReactNode } from "react"
import { INTERSECTION_THRESHOLD } from "@/lib/animations"

interface FadeInUpProps {
  children: ReactNode
  className?: string
  delay?: number
}

export default function FadeInUp({ children, className = "", delay = 0 }: FadeInUpProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`
          el.classList.add("visible")
          observer.unobserve(el)
        }
      },
      { threshold: INTERSECTION_THRESHOLD, rootMargin: "0px 0px -40px 0px" }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [delay])

  return (
    <div ref={ref} className={`fade-in-up ${className}`}>
      {children}
    </div>
  )
}
