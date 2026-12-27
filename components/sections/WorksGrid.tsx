"use client"

import Link from "next/link"
import { works } from "@/data/works"
import FadeInUp from "@/components/utils/FadeInUp"
import ParallaxImage from "@/components/utils/ParallaxImage"

export default function WorksGrid() {
  return (
    <div className="px-6 md:px-container-margin pb-lg md:pb-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-gutter gap-y-lg">
        {works.map((work, i) => (
          <FadeInUp key={work.slug} className="group" delay={(i % 2) * 100}>
            <Link href={`/work/${work.slug}`} className="block">
              <div className="overflow-hidden bg-surface-container mb-md aspect-[16/10]">
                <ParallaxImage
                  src={work.image}
                  alt={work.imageAlt}
                  imgClassName="grayscale group-hover:grayscale-0 transition-all duration-700"
                  strength={20}
                />
              </div>
              <div className="flex justify-between items-start gap-md">
                <div>
                  <span className="font-label-sm text-label-sm uppercase text-on-secondary-container block mb-xs">
                    {work.category}
                  </span>
                  <h3 className="font-h2 text-h2">{work.title}</h3>
                </div>
                <span className="material-symbols-outlined text-[28px] group-hover:translate-x-1 transition-transform duration-300">
                  north_east
                </span>
              </div>
            </Link>
          </FadeInUp>
        ))}
      </div>
    </div>
  )
}
