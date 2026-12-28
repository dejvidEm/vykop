import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { siteConfig } from "@/data/site"
import HomeHero from "@/components/sections/HomeHero"
import FeaturedWorks from "@/components/sections/FeaturedWorks"
import HomeServices from "@/components/sections/HomeServices"
import ServiceCatalog from "@/components/sections/ServiceCatalog"
import ProcessSection from "@/components/sections/ProcessSection"
import StatsSection from "@/components/sections/StatsSection"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import CTABanner from "@/components/sections/CTABanner"
import OrderSection from "@/components/sections/OrderSection"

const homeTitle = `${siteConfig.name} — ${siteConfig.tagline}`

export const metadata: Metadata = {
  ...generatePageMetadata(siteConfig.tagline, siteConfig.description, "/"),
  title: {
    absolute: homeTitle,
  },
  openGraph: {
    title: homeTitle,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: "sk_SK",
    images: [
      {
        url: "/hero-excavator.png",
        width: 1200,
        height: 960,
        alt: "Kopnem ti — výkopové a zemné práce",
      },
    ],
  },
}

export default function HomePage() {
  return (
    <main className="mt-[64px]">
      <HomeHero />
      <FeaturedWorks />
      <HomeServices />
      <ServiceCatalog />
      <ProcessSection />
      <StatsSection />
      <TestimonialsSection />
      <CTABanner />
      <OrderSection />
    </main>
  )
}
