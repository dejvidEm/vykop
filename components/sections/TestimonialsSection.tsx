import FadeInUp from "@/components/utils/FadeInUp"
import { siteConfig } from "@/data/site"

export default function TestimonialsSection() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl overflow-hidden">
      <div className="max-w-3xl">
        <FadeInUp>
          <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] text-accent mb-md block">
            {siteConfig.name}
          </span>
          <h2 className="font-h1 text-[clamp(28px,4.5vw,56px)] leading-[120%] tracking-[-0.02em] font-bold mb-md">
            {siteConfig.slogan}
          </h2>
          <span className="accent-rule mb-lg" />
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
            Zemné práce sú začiatok každej stavby. Pripravíme výkop, terén aj prípojky tak,
            aby ďalšie remeslá mohli nadviazať bez zbytočných prestojov.
          </p>
        </FadeInUp>
      </div>
    </section>
  )
}
