"use client"

import { useState } from "react"
import { infoPages } from "@/data/info"
import InfoContent from "@/components/sections/InfoContent"
import FadeInUp from "@/components/utils/FadeInUp"
import { cn } from "@/lib/utils"

export default function InfoPage() {
  const [active, setActive] = useState(infoPages[0].slug)
  const page = infoPages.find((p) => p.slug === active) ?? infoPages[0]

  return (
    <main className="mt-[64px]">
      {/* Hero */}
      <section className="px-6 md:px-container-margin pt-lg pb-lg md:pt-xl border-b border-outline-variant">
        <FadeInUp>
          <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-md block text-on-secondary-container">
            Právne informácie
          </span>
        </FadeInUp>
        <FadeInUp delay={100}>
          <h1 className="font-display-xl text-[clamp(32px,6vw,80px)] leading-[110%] tracking-[-0.03em] font-bold text-primary">
            {page.title}
          </h1>
        </FadeInUp>
        <FadeInUp delay={200}>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-md max-w-lg">
            {page.subtitle}
          </p>
        </FadeInUp>

        {/* Tabs */}
        <div className="flex flex-wrap gap-base mt-lg">
          {infoPages.map((p) => (
            <button
              key={p.slug}
              onClick={() => setActive(p.slug)}
              className={cn(
                "font-label-sm text-label-sm uppercase tracking-widest px-md py-base border transition-colors duration-200",
                active === p.slug
                  ? "bg-primary text-on-primary border-primary"
                  : "text-on-secondary-container border-outline-variant hover:border-primary hover:text-primary"
              )}
            >
              {p.title}
            </button>
          ))}
        </div>
      </section>

      <InfoContent page={page} />
    </main>
  )
}
