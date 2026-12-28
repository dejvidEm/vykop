"use client"

import { useEffect, useRef } from "react"
import type { Map as LeafletMap } from "leaflet"
import { siteConfig } from "@/data/site"

export default function ServiceAreaMap() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<LeafletMap | null>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container || mapRef.current) return

    let removed = false

    import("leaflet").then((leaflet) => {
      if (removed || !containerRef.current || mapRef.current) return

      const L = leaflet.default
      const map = L.map(containerRef.current, {
        scrollWheelZoom: false,
        zoomControl: true,
        attributionControl: true,
      })
      mapRef.current = map

      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
        maxZoom: 18,
      }).addTo(map)

      const bounds = L.latLngBounds([])

      siteConfig.serviceAreas.forEach((area) => {
        const icon = L.divIcon({
          className: "kopnem-marker",
          html: `<span class="kopnem-marker-inner"><span class="kopnem-marker-label">${area.name}</span><span class="kopnem-marker-dot"></span></span>`,
          iconSize: [148, 40],
          iconAnchor: [74, 40],
        })
        L.marker([area.lat, area.lng], { icon, keyboard: false, title: area.name }).addTo(map)
        bounds.extend([area.lat, area.lng])
      })

      const fit = () => {
        map.invalidateSize()
        map.fitBounds(bounds, { paddingTopLeft: [88, 64], paddingBottomRight: [88, 36] })
      }

      fit()
      window.addEventListener("resize", fit)
      map.once("unload", () => window.removeEventListener("resize", fit))
    })

    return () => {
      removed = true
      mapRef.current?.remove()
      mapRef.current = null
    }
  }, [])

  return <div ref={containerRef} className="service-area-map h-full w-full" />
}
