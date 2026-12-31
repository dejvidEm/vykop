import Link from "next/link"
import FadeInUp from "@/components/utils/FadeInUp"
import { siteConfig } from "@/data/site"

function HeroVisual({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={
        compact
          ? "relative mx-auto w-full max-w-[420px] aspect-[5/4] flex items-center justify-center"
          : "relative mx-auto w-full max-w-[620px] aspect-[5/4] sm:aspect-square flex items-center justify-center"
      }
    >
      <span
        aria-hidden="true"
        className="absolute w-[78%] aspect-square rounded-full bg-[#F5C400]"
      />
      <span
        aria-hidden="true"
        className="absolute w-[90%] aspect-square rounded-full border border-[#F5C400]/55"
      />
      <img
        src="/hero-excavator-turquoise.png?v=logo"
        alt="Bager pripravený na výkopové a zemné práce"
        className="relative z-10 w-full h-auto object-contain"
      />
    </div>
  )
}

function HeroActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col sm:flex-row [@media(max-height:430px)]:flex-row gap-sm ${className}`}>
      <Link
        href="/#objednavka"
        className="bg-primary text-on-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-200 text-center whitespace-nowrap"
      >
        Objednať prácu
      </Link>
      <Link
        href="/services"
        className="border border-primary text-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-all duration-300 text-center whitespace-nowrap"
      >
        Naše služby
      </Link>
    </div>
  )
}

export default function HomeHero() {
  return (
    <section className="px-6 md:px-container-margin pt-sm pb-lg md:pt-xl md:pb-xl overflow-hidden [@media(max-height:430px)]:pt-xs">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-md lg:gap-gutter items-center">
        <div className="lg:col-span-6">
          <FadeInUp>
            <span className="font-label-sm text-label-sm text-on-secondary-container uppercase tracking-[0.3em] mb-sm lg:mb-md [@media(max-height:430px)]:mb-xs block">
              {siteConfig.tagline}
            </span>
          </FadeInUp>
          <FadeInUp delay={100}>
            <h1 className="font-display-2xl text-[clamp(36px,5.6vw,76px)] [@media(max-height:430px)]:text-[28px] leading-[110%] tracking-[-0.04em] font-extrabold text-primary mb-sm lg:mb-md [@media(max-height:430px)]:mb-xs">
              Silný základ
              <br />
              pre váš projekt.
            </h1>
            <span className="accent-rule mb-md lg:mb-lg [@media(max-height:430px)]:mt-xs [@media(max-height:430px)]:mb-sm" />
          </FadeInUp>

          <FadeInUp delay={150} className="lg:hidden mb-md [@media(max-height:430px)]:mb-sm">
            <HeroActions />
          </FadeInUp>

          <FadeInUp delay={200} className="lg:hidden mb-md">
            <HeroVisual compact />
          </FadeInUp>

          <FadeInUp delay={250}>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl mb-lg">
              Kopnem ti realizuje zemné a výkopové práce, búranie, dovoz sypkých materiálov
              aj prípojky na kľúč. Pripravíme pozemok tak, aby na ňom mohla stavba stáť pevne.
            </p>
          </FadeInUp>

          <FadeInUp delay={300} className="hidden lg:block">
            <HeroActions />
          </FadeInUp>
        </div>

        <FadeInUp delay={150} className="hidden lg:block lg:col-span-6">
          <HeroVisual />
        </FadeInUp>
      </div>
    </section>
  )
}
