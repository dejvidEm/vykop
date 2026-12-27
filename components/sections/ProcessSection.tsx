import FadeInUp from "@/components/utils/FadeInUp"
import { process } from "@/data/team"

export default function ProcessSection() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg items-center">
        <FadeInUp className="overflow-hidden aspect-[4/3] bg-surface-container">
          <img
            src="https://images.unsplash.com/photo-1652303518335-949c16edc6d9?auto=format&fit=crop&w=1400&q=80"
            alt="Bager pri výkopových prácach"
            className="w-full h-full object-cover grayscale"
          />
        </FadeInUp>

        <div>
          <FadeInUp>
            <span className="font-label-sm text-label-sm text-accent uppercase tracking-widest block mb-md">
              Ako pracujeme
            </span>
            <h2 className="font-h1 text-[clamp(24px,3.5vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase mb-lg">
              Od dopytu po odovzdanie
            </h2>
          </FadeInUp>

          <div className="space-y-md">
            {process.map((step, i) => (
              <FadeInUp key={step.title} delay={i * 100}>
                <div className={i < process.length - 1 ? "border-b border-outline-variant pb-md" : ""}>
                  <h4 className="font-label-sm text-label-sm uppercase font-bold text-primary mb-xs">
                    {step.number} / {step.title}
                  </h4>
                  <p className="font-body-md text-body-md text-on-surface-variant">{step.description}</p>
                </div>
              </FadeInUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
