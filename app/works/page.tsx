import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { breadcrumbSchema } from "@/lib/seo/schema"
import JsonLd from "@/components/seo/JsonLd"
import PageHeader from "@/components/sections/PageHeader"
import WorksGrid from "@/components/sections/WorksGrid"

export const metadata: Metadata = generatePageMetadata(
  "Realizácie zemných a výkopových prác",
  "Výkop základov, úprava terénu, búracie práce, prípojky na kľúč a dovoz materiálov.",
  "/works"
)

export default function WorksPage() {
  return (
    <main className="mt-[64px]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Domov", path: "/" },
          { name: "Realizácie", path: "/works" },
        ])}
      />
      <PageHeader
        eyebrow="Čo vieme urobiť"
        title="Realizácie"
        description="Prehľad typov prác, ktoré pre vás vieme pripraviť. Od výkopu základov cez úpravu terénu až po prípojky a dovoz materiálu."
      />
      <WorksGrid />
      <section className="px-6 md:px-container-margin py-lg md:py-xl bg-on-background text-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-end">
          <div>
            <h2 className="font-display-xl text-[clamp(32px,6vw,64px)] leading-[110%] tracking-[-0.03em] font-bold">
              Máte zadanie?
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="font-body-lg text-body-lg mb-md text-surface-variant">
              Napíšte nám rozsah práce a lokalitu. Ozveme sa a dohodneme ďalší postup.
            </p>
            <a href="/#objednavka" className="group flex items-center gap-sm">
              <span className="font-h2 text-h2 border-b border-accent pb-1 group-hover:bg-accent group-hover:text-primary transition-all duration-300">
                OBJEDNAŤ
              </span>
              <span className="material-symbols-outlined text-[32px]">arrow_forward</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
