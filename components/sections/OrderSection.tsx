import FadeInUp from "@/components/utils/FadeInUp"
import ContactForm from "@/components/sections/ContactForm"
import { siteConfig } from "@/data/site"
import PhoneMark from "@/components/atoms/PhoneMark"

export default function OrderSection() {
  return (
    <section id="objednavka" className="px-6 md:px-container-margin py-lg md:py-xl bg-surface-container-low scroll-mt-24">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-lg items-start">
        <div className="md:col-span-5">
          <FadeInUp>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] text-accent block mb-md">
              Objednávka
            </span>
            <h2 className="font-h1 text-[clamp(28px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase mb-md">
              Objednajte si prácu
            </h2>
            <span className="accent-rule mb-lg" />
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-md mb-lg">
              Vyplňte formulár. Ozveme sa, dohodneme obhliadku a pripravíme ponuku podľa rozsahu.
            </p>
            <a
              href={siteConfig.phoneHref}
              className="font-h2 text-h2 text-primary hover:text-accent transition-colors inline-flex"
            >
              <PhoneMark />
            </a>
          </FadeInUp>
        </div>
        <div className="md:col-span-7">
          <FadeInUp delay={100}>
            <ContactForm />
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}
