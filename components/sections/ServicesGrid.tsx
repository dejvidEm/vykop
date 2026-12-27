"use client"

import Link from "next/link"
import { services } from "@/data/services"
import FadeInUp from "@/components/utils/FadeInUp"

export default function ServicesGrid() {
  return (
    <section className="px-6 md:px-container-margin pb-lg md:pb-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-lg">
        {services.map((service, i) => (
          <FadeInUp key={service.id} className="group" delay={(i % 2) * 80}>
            <article id={service.id} className="scroll-mt-28">
              <div className="aspect-[16/10] mb-md overflow-hidden bg-surface-container">
                <img
                  src={service.image}
                  alt={service.imageAlt}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <span className="font-label-sm text-label-sm text-accent uppercase tracking-widest mb-base block">
                {service.number}
              </span>
              <h2 className="font-h2 text-h2 mb-base">{service.title}</h2>
              <p className="font-body-md text-body-md text-on-surface-variant mb-md">
                {service.description}
              </p>
              <ul className="mb-md flex flex-col gap-xs">
                {service.items.map((item) => (
                  <li key={item} className="font-body-md text-body-md text-on-surface-variant flex items-start gap-sm">
                    <span className="mt-[9px] w-1.5 h-1.5 bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link
                href="/#objednavka"
                className="inline-flex items-center gap-xs font-label-sm text-label-sm uppercase tracking-widest border-b border-accent pb-xs hover:gap-base transition-all"
              >
                Objednať{" "}
                <span className="material-symbols-outlined text-[16px]">arrow_right_alt</span>
              </Link>
            </article>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
