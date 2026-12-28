import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { privacySections } from "@/data/privacy"
import FadeInUp from "@/components/utils/FadeInUp"
import PhoneText from "@/components/atoms/PhoneText"

export const metadata: Metadata = generatePageMetadata(
  "Ochrana súkromia",
  "Informácie o spracovaní osobných údajov na webe Kopnem ti.",
  "/privacy"
)

export default function PrivacyPage() {
  return (
    <main className="mt-[64px]">
      <section className="px-6 md:px-container-margin pt-lg pb-lg md:pt-xl border-b border-outline-variant">
        <FadeInUp>
          <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-md block text-on-secondary-container">
            Právne informácie
          </span>
        </FadeInUp>
        <FadeInUp delay={100}>
          <h1 className="font-display-xl text-[clamp(32px,6vw,80px)] leading-[110%] tracking-[-0.03em] font-bold text-primary">
            Ochrana súkromia
          </h1>
        </FadeInUp>
        <FadeInUp delay={200}>
          <p className="font-body-lg text-body-lg text-on-surface-variant mt-md max-w-lg">
            Ako Kopnem ti spracúva údaje z objednávkového formulára a telefonického dopytu.
          </p>
          <p className="font-label-sm text-label-sm text-on-secondary-container uppercase tracking-widest mt-md">
            Posledná aktualizácia: december 2026
          </p>
        </FadeInUp>
      </section>

      <article className="px-6 md:px-container-margin py-lg md:py-xl max-w-4xl">
        {privacySections.map((section, i) => (
          <FadeInUp key={i} delay={i * 60} className="mb-lg">
            <h2 className="font-h2 text-h2 text-primary mb-md border-t border-outline-variant pt-md">
              {section.title}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
              <PhoneText text={section.content} />
            </p>
          </FadeInUp>
        ))}
      </article>
    </main>
  )
}
