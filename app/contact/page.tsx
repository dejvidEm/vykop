import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { siteConfig } from "@/data/site"
import ContactForm from "@/components/sections/ContactForm"
import FAQSection from "@/components/sections/FAQSection"
import FadeInUp from "@/components/utils/FadeInUp"
import PhoneMark from "@/components/atoms/PhoneMark"
import JsonLd from "@/components/seo/JsonLd"
import { breadcrumbSchema, faqSchema } from "@/lib/seo/schema"

export const metadata: Metadata = generatePageMetadata(
  "Kontakt — výkopové práce Trebišov a Košice",
  "Objednajte si výkopové a zemné práce. Zavolajte na 0917 349 360 alebo vyplňte formulár.",
  "/contact"
)

export default function ContactPage() {
  return (
    <main className="mt-[64px]">
      <JsonLd
        data={[
          faqSchema(),
          breadcrumbSchema([
            { name: "Domov", path: "/" },
            { name: "Kontakt", path: "/contact" },
          ]),
        ]}
      />
      <section className="px-6 md:px-container-margin pt-lg pb-lg md:pt-xl">
        <div className="max-w-3xl">
          <FadeInUp>
            <p className="font-label-sm text-label-sm uppercase tracking-[0.2em] mb-sm text-accent">
              Objednávka
            </p>
            <h1 className="font-display-xl text-[clamp(36px,7vw,80px)] leading-[110%] tracking-[-0.03em] font-extrabold text-primary mb-md">
              Ozvite sa.
              <br />
              Kopneme to.
            </h1>
          </FadeInUp>
          <FadeInUp delay={150}>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              Napíšte typ práce, lokalitu a krátky popis. Alebo zavolajte — dohodneme obhliadku
              a termín.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="px-6 md:px-container-margin pb-lg md:pb-xl grid grid-cols-1 md:grid-cols-12 gap-lg items-start">
        <div className="md:col-span-7">
          <ContactForm />
        </div>

        <div className="md:col-span-5 flex flex-col gap-lg">
          <FadeInUp>
            <div className="border-l border-accent pl-md py-base">
              <p className="font-label-sm text-label-sm uppercase text-on-secondary-container mb-xs">
                Telefón
              </p>
              <a
                href={siteConfig.phoneHref}
                className="font-h2 text-[clamp(18px,2.5vw,32px)] leading-[130%] tracking-[-0.01em] font-semibold text-primary hover:text-accent inline-flex"
              >
                <PhoneMark />
              </a>
            </div>
          </FadeInUp>

          <FadeInUp delay={100}>
            <div className="border-l border-accent pl-md py-base">
              <p className="font-label-sm text-label-sm uppercase text-on-secondary-container mb-xs">
                Služby
              </p>
              <p className="font-body-lg text-body-lg text-primary">
                {siteConfig.tagline}
                <br />
                {siteConfig.slogan}
              </p>
            </div>
          </FadeInUp>

          <FadeInUp delay={150}>
            <div className="aspect-square overflow-hidden group bg-surface-container flex items-center justify-center p-xl">
              <img
                src="/logo.png"
                alt="Logo Kopnem ti"
                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="px-6 md:px-container-margin py-lg md:py-xl bg-on-background text-surface">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
          <FadeInUp>
            <h2 className="font-display-xl text-[clamp(28px,5vw,80px)] leading-[110%] tracking-[-0.03em] font-bold w-full md:w-1/2">
              Silný základ
              <br />
              pre váš projekt.
            </h2>
          </FadeInUp>
          <FadeInUp delay={100} className="w-full md:w-1/3 flex flex-col gap-sm items-start">
            <p className="font-body-lg text-body-lg opacity-80">
              Zemné práce, búranie, materiál aj prípojky. Jeden kontakt na celý priebeh stavby.
            </p>
            <a
              href={siteConfig.phoneHref}
              className="inline-flex items-center gap-xs font-label-sm text-label-sm uppercase tracking-widest border-b border-accent pb-1 group"
            >
              Zavolať <PhoneMark />
              <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
                arrow_forward
              </span>
            </a>
          </FadeInUp>
        </div>
      </section>

      <FAQSection />
    </main>
  )
}
