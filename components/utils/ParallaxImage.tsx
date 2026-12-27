"use client"

import { useEffect, useRef } from "react"

interface ParallaxImageProps {
  src: string
  alt: string
  imgClassName?: string
  strength?: number
}

export default function ParallaxImage({ src, alt, imgClassName = "", strength = 28 }: ParallaxImageProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrapperRef.current
    if (!el) return

    const update = () => {
      const parent = el.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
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
    <div
      ref={wrapperRef}
      className="w-full will-change-transform"
      style={{ height: `calc(100% + ${strength * 2}px)`, marginTop: `-${strength}px` }}
    >
      <img
        src={src}
        alt={alt}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  )
}
