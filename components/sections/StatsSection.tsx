import { siteConfig } from "@/data/site"
import FadeInUp from "@/components/utils/FadeInUp"

export default function StatsSection() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl bg-on-background text-surface">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-sm gap-y-lg md:gap-gutter">
        {siteConfig.stats.map((stat, i) => (
          <FadeInUp key={stat.label} delay={i * 80}>
            <span className="font-h1 text-[clamp(28px,4.6vw,48px)] leading-[120%] tracking-[-0.02em] font-bold block mb-xs whitespace-nowrap">
              {stat.value}
            </span>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.08em] leading-[150%] text-surface-variant block">
              {stat.label}
            </span>
            <span className="font-body-md text-[14px] leading-[150%] text-surface-variant/75 mt-base block">
              {stat.detail}
            </span>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
