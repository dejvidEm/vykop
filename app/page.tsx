import HomeHero from "@/components/sections/HomeHero"
import FeaturedWorks from "@/components/sections/FeaturedWorks"
import HomeServices from "@/components/sections/HomeServices"
import ServiceCatalog from "@/components/sections/ServiceCatalog"
import ProcessSection from "@/components/sections/ProcessSection"
import StatsSection from "@/components/sections/StatsSection"
import TestimonialsSection from "@/components/sections/TestimonialsSection"
import CTABanner from "@/components/sections/CTABanner"
import OrderSection from "@/components/sections/OrderSection"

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
