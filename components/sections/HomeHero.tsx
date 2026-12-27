import Link from "next/link"
import FadeInUp from "@/components/utils/FadeInUp"
import { siteConfig } from "@/data/site"

export default function HomeHero() {
  return (
    <section className="px-6 md:px-container-margin pt-lg pb-xl md:pt-xl md:pb-xl">
      <div className="max-w-5xl">
        <FadeInUp>
          <span className="font-label-sm text-label-sm text-on-secondary-container uppercase tracking-[0.3em] mb-md block">
            {siteConfig.tagline}
          </span>
        </FadeInUp>
        <FadeInUp delay={100}>
          <h1 className="font-display-2xl text-[clamp(40px,8vw,96px)] leading-[110%] tracking-[-0.04em] font-extrabold text-primary mb-md">
            Silný základ
            <br />
            pre váš projekt.
          </h1>
          <span className="accent-rule mb-lg" />
        </FadeInUp>
        <FadeInUp delay={200}>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-lg">
            Kopnem ti realizuje zemné a výkopové práce, búranie, dovoz sypkých materiálov
            aj prípojky na kľúč. Pripravíme pozemok tak, aby na ňom mohla stavba stáť pevne.
          </p>
        </FadeInUp>
        <FadeInUp delay={300}>
          <div className="flex flex-col sm:flex-row gap-sm">
            <Link
              href="/#objednavka"
              className="bg-primary text-on-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-200 text-center"
            >
              Objednať prácu
            </Link>
            <Link
              href="/services"
              className="border border-primary text-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 text-center"
            >
              Naše služby
            </Link>
          </div>
        </FadeInUp>
      </div>
    </section>
  )
}
