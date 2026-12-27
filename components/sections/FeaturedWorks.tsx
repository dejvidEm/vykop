"use client"

import Link from "next/link"
import { getFeaturedWorks } from "@/data/works"
import FadeInUp from "@/components/utils/FadeInUp"
import ParallaxImage from "@/components/utils/ParallaxImage"

export default function FeaturedWorks() {
  const works = getFeaturedWorks().slice(0, 4)

  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl bg-on-background text-surface">
      <div className="flex justify-between items-end mb-lg">
        <FadeInUp>
          <h2 className="font-h1 text-[clamp(28px,5vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase">
            Realizácie
          </h2>
        </FadeInUp>
        <FadeInUp>
          <Link
            href="/works"
            className="font-label-sm text-label-sm tracking-widest text-surface-variant uppercase hidden md:block hover:text-accent transition-colors"
          >
            Všetky realizácie
          </Link>
        </FadeInUp>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-lg">
        {works.map((work, i) => (
          <FadeInUp key={work.slug} delay={(i % 2) * 100}>
            <Link href={`/work/${work.slug}`} className="group block">
              <div className="overflow-hidden mb-md aspect-[16/10] bg-surface-container-highest">
                <ParallaxImage
                  src={work.image}
                  alt={work.imageAlt}
                  imgClassName="grayscale group-hover:grayscale-0 transition-all duration-700"
                />
              </div>
              <div className="flex justify-between items-start gap-md">
                <div>
                  <p className="font-label-sm text-label-sm text-surface-variant uppercase mb-xs">
                    {work.category}
                  </p>
                  <h3 className="font-h2 text-h2 uppercase">{work.title}</h3>
                </div>
                <span className="material-symbols-outlined text-[28px] mt-1 group-hover:translate-x-1 transition-transform">
                  arrow_outward
                </span>
              </div>
            </Link>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
