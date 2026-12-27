"use client"

import { useState } from "react"
import { faqs } from "@/data/faq"
import FadeInUp from "@/components/utils/FadeInUp"

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl">
      <FadeInUp>
        <h3 className="font-h1 text-[clamp(24px,3.5vw,48px)] leading-[120%] tracking-[-0.02em] font-bold text-primary mb-lg">
          Časté otázky
        </h3>
      </FadeInUp>

      <div className="max-w-4xl">
        {faqs.map((faq, i) => (
          <FadeInUp key={i} delay={i * 80}>
            <div className="border-b border-outline-variant">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center py-md gap-md text-left"
              >
                <div className="flex items-center gap-md">
                  <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-container hidden sm:block flex-shrink-0 w-28">
                    {faq.category}
                  </span>
                  <h4 className="font-h2 text-[clamp(16px,2.2vw,28px)] leading-[130%] tracking-[-0.01em] font-semibold text-primary">
                    {faq.question}
                  </h4>
                </div>
                <span className="material-symbols-outlined text-primary flex-shrink-0 transition-transform duration-300" style={{ transform: openIndex === i ? "rotate(45deg)" : "rotate(0deg)" }}>
                  add
                </span>
              </button>
              {openIndex === i && (
                <p className="font-body-md text-body-md text-on-surface-variant pb-md sm:pl-[8.5rem] max-w-2xl">
                  {faq.answer}
                </p>
              )}
            </div>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
