import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { breadcrumbSchema } from "@/lib/seo/schema"
import { philosophy, aboutProcess } from "@/data/team"
import { siteConfig } from "@/data/site"
import FadeInUp from "@/components/utils/FadeInUp"
import PhoneMark from "@/components/atoms/PhoneMark"
import JsonLd from "@/components/seo/JsonLd"

export const metadata: Metadata = generatePageMetadata(
  "O nás — zemné práce Trebišov",
  "Kopnem ti — výkopové a zemné práce. Silný základ pre váš projekt.",
  "/about"
)

export default function AboutPage() {
  return (
    <main className="mt-[64px]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Domov", path: "/" },
          { name: "O nás", path: "/about" },
        ])}
      />
      <section className="px-6 md:px-container-margin pt-lg pb-lg md:pt-xl md:pb-xl">
        <div className="max-w-4xl">
          <FadeInUp>
            <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-md block text-on-secondary-container">
              O firme
            </span>
          </FadeInUp>
          <FadeInUp delay={100}>
            <h1 className="font-display-xl text-[clamp(40px,8vw,88px)] leading-[110%] tracking-[-0.04em] font-extrabold text-primary mb-md">
              KOPNEM <span className="text-accent">TI.</span>
            </h1>
          </FadeInUp>
          <FadeInUp delay={200}>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed max-w-2xl">
              Kopnem ti sa venuje výkopovým a zemným prácam. Pripravíme pozemok, vykopeme
              základy a jamy, upravíme terén, zbúrame objekty, dovezieme materiál a zrealizujeme
              prípojky na kľúč. Cieľ je jednoduchý: silný základ pre váš projekt.
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="px-6 md:px-container-margin py-lg md:py-xl bg-on-background text-surface">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {philosophy.map((item, i) => (
            <FadeInUp key={item.title} delay={i * 100}>
              <div className="border-l border-accent pl-md">
                <h3 className="font-h2 text-h2 mb-base">{item.title}</h3>
                <p className="font-body-md text-body-md opacity-70">{item.description}</p>
              </div>
            </FadeInUp>
          ))}
        </div>
      </section>

      <section className="px-6 md:px-container-margin py-lg md:py-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-center">
          <FadeInUp className="overflow-hidden aspect-square">
            <img
              src="/logo.png"
              alt="Logo Kopnem ti"
              className="w-full h-full object-contain bg-surface-container p-xl"
            />
          </FadeInUp>
          <div>
            <FadeInUp>
              <h2 className="font-display-xl text-[clamp(32px,6vw,64px)] leading-[110%] tracking-[-0.03em] font-bold mb-md">
                VÝKOPOVÉ A ZEMNÉ PRÁCE
              </h2>
              <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg">
                Pracujeme pre stavby, pozemky aj menšie zákazky. Rozsah prispôsobíme terénu,
                prístupu techniky a tomu, čo má na mieste vzniknúť.
              </p>
              <a
                href={siteConfig.phoneHref}
                className="font-h2 text-h2 text-primary hover:text-accent transition-colors inline-flex"
              >
                <PhoneMark />
              </a>
            </FadeInUp>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-container-margin py-lg md:py-xl bg-surface-container-low border-y border-outline-variant">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-start">
          <div>
            <FadeInUp>
              <h2 className="font-h1 text-[clamp(24px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold mb-md">
                POSTUP.
              </h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-lg">
                Od prvého dopytu po odovzdanie pozemku držíme jasný postup. Viete, čo bude
                nasledovať a kedy.
              </p>
            </FadeInUp>
          </div>

          <div>
            <div className="flex flex-col gap-md">
              {aboutProcess.map((step, i) => (
                <FadeInUp key={step.number} delay={i * 80}>
                  <div className={`flex items-start gap-md ${i < aboutProcess.length - 1 ? "border-b border-outline-variant pb-md" : ""}`}>
                    <span className="font-h2 text-h2 text-accent opacity-80 flex-shrink-0 leading-none">
                      {step.number}
                    </span>
                    <div>
                      <h5 className="font-label-sm text-label-sm uppercase tracking-widest font-bold mb-xs">
                        {step.title}
                      </h5>
                      <p className="font-body-md text-body-md text-on-surface-variant">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </FadeInUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 md:px-container-margin py-lg md:py-xl flex flex-col items-start">
        <div className="max-w-4xl">
          <FadeInUp>
            <h2 className="font-display-xl text-[clamp(32px,6vw,80px)] leading-[110%] tracking-[-0.03em] font-bold mb-md">
              ZAČNIME VÝKOPOM.
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-lg">
              Pošlite dopyt alebo zavolajte. Pozrieme si zadanie a navrhneme ďalší postup.
            </p>
          </FadeInUp>
          <FadeInUp delay={100}>
            <Link
              href="/#objednavka"
              className="inline-flex items-center gap-base font-h2 text-h2 group"
            >
              OBJEDNAŤ PRÁCU
              <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform duration-300">
                arrow_forward
              </span>
            </Link>
          </FadeInUp>
        </div>
      </section>
    </main>
  )
}
