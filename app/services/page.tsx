import type { Metadata } from "next"
import Link from "next/link"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { breadcrumbSchema, servicesSchema } from "@/lib/seo/schema"
import JsonLd from "@/components/seo/JsonLd"
import PageHeader from "@/components/sections/PageHeader"
import ServicesGrid from "@/components/sections/ServicesGrid"
import FadeInUp from "@/components/utils/FadeInUp"

export const metadata: Metadata = generatePageMetadata(
  "Výkopové a zemné práce — služby",
  "Zemné a výkopové práce, búracie práce, dovoz sypkých materiálov a prípojky na kľúč.",
  "/services"
)

export default function ServicesPage() {
  return (
    <main className="mt-[64px]">
      <JsonLd
        data={[
          servicesSchema(),
          breadcrumbSchema([
            { name: "Domov", path: "/" },
            { name: "Služby", path: "/services" },
          ]),
        ]}
      />
      <PageHeader
        eyebrow="Ponuka služieb"
        title="Naše služby."
        description="Zemné a výkopové práce, búranie, dovoz a odvoz sypkých materiálov aj prípojky na kľúč. Pripravíme pozemok na ďalšiu etapu stavby."
        titleClass="font-display-xl text-[clamp(32px,6vw,80px)] leading-[110%] tracking-[-0.03em] font-bold text-primary"
      />
      <ServicesGrid />
      <section className="bg-primary text-on-primary px-6 md:px-container-margin py-lg md:py-xl flex flex-col items-start">
        <FadeInUp>
          <h2 className="font-display-xl text-[clamp(32px,6vw,80px)] leading-[110%] tracking-[-0.03em] font-bold mb-md">
            Pripravení začať?
          </h2>
          <p className="font-body-lg text-body-lg text-on-primary-container max-w-lg mb-lg">
            Pošlite dopyt alebo zavolajte. Dohodneme obhliadku a termín realizácie.
          </p>
        </FadeInUp>
        <FadeInUp delay={100}>
          <Link
            href="/#objednavka"
            className="inline-block bg-accent text-on-accent px-md py-sm font-label-sm text-label-sm uppercase tracking-[0.2em] hover:bg-surface hover:text-primary transition-colors duration-200"
          >
            Objednať prácu
          </Link>
        </FadeInUp>
      </section>
    </main>
  )
}
