import { siteConfig } from "@/data/site"
import FadeInUp from "@/components/utils/FadeInUp"

export default function StatsSection() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl bg-on-background text-surface">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-lg md:gap-gutter">
        {siteConfig.stats.map((stat, i) => (
          <FadeInUp key={stat.label} delay={i * 80}>
            <span className="font-h1 text-[clamp(32px,5vw,48px)] leading-[120%] tracking-[-0.02em] font-bold block mb-xs">
              {stat.value}
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant">
              {stat.label}
            </span>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
