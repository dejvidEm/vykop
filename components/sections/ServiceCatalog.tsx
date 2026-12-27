import { services } from "@/data/services"
import FadeInUp from "@/components/utils/FadeInUp"

export default function ServiceCatalog() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl bg-surface-container-low">
      <FadeInUp>
        <span className="font-label-sm text-label-sm uppercase tracking-[0.3em] text-on-secondary-container block mb-md">
          Čo realizujeme
        </span>
        <h2 className="font-h1 text-[clamp(28px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase mb-md">
          Rozsah prác
        </h2>
        <span className="accent-rule mb-lg" />
      </FadeInUp>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-md">
        {services.map((service, i) => (
          <FadeInUp key={service.id} delay={i * 80}>
            <article id={service.id} className="h-full border border-outline-variant bg-surface p-md">
              <span className="font-label-sm text-label-sm text-accent uppercase tracking-widest block mb-base">
                {service.number}
              </span>
              <h3 className="font-h2 text-[clamp(18px,2vw,24px)] leading-[130%] font-semibold uppercase mb-md">
                {service.title}
              </h3>
              <ul className="flex flex-col gap-sm">
                {service.items.map((item) => (
                  <li
                    key={item}
                    className="font-body-md text-body-md text-on-surface-variant flex items-start gap-sm"
                  >
                    <span className="mt-[9px] w-1.5 h-1.5 bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </FadeInUp>
        ))}
      </div>
    </section>
  )
}
