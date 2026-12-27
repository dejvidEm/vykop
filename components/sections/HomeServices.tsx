import Link from "next/link"
import { homeServices } from "@/data/services"
import FadeInUp from "@/components/utils/FadeInUp"

export default function HomeServices() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl">
      <FadeInUp>
        <h2 className="font-h1 text-[clamp(28px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase">
          Ponuka služieb
        </h2>
        <span className="accent-rule mb-lg" />
      </FadeInUp>

      <div className="flex flex-col">
        {homeServices.map((service, i) => (
          <FadeInUp key={service.number} delay={i * 80}>
            <Link
              href={service.href}
              className="group grid grid-cols-1 md:grid-cols-12 gap-sm md:gap-gutter border-t border-primary py-md"
            >
              <span className="md:col-span-1 font-label-sm text-label-sm text-accent pt-1">
                {service.number}
              </span>
              <h3 className="md:col-span-4 font-h2 text-[clamp(20px,2.4vw,32px)] leading-[130%] tracking-[-0.01em] font-semibold uppercase">
                {service.title}
              </h3>
              <p className="md:col-span-6 font-body-md text-body-md text-on-surface-variant">
                {service.description}
              </p>
              <span className="md:col-span-1 material-symbols-outlined justify-self-end transition-transform group-hover:translate-x-1">
                arrow_forward
              </span>
            </Link>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
