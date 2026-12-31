import FadeInUp from "@/components/utils/FadeInUp"
import ServiceAreaMap from "@/components/sections/ServiceAreaMap"
import "leaflet/dist/leaflet.css"

export default function ServiceArea() {
  return (
    <section aria-label="Kde pôsobíme">
      <div className="px-6 md:px-container-margin pt-lg pb-md md:pt-xl md:pb-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-md md:gap-gutter items-end">
          <FadeInUp className="md:col-span-7">
            <h2 className="font-h1 text-[clamp(28px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase text-primary">
              Kde pôsobíme
            </h2>
            <span className="accent-rule" />
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-md max-w-xl md:max-w-2xl">
              Pôsobíme v okresoch Trebišov a Košice, pričom naše služby poskytujeme aj v ich
              širokom okolí.{" "}
              <span className="hidden md:inline">
                Sídlo spoločnosti máme v Trebišove, odkiaľ zabezpečujeme realizáciu
                zemných a výkopových prác pre súkromných aj firemných zákazníkov.
              </span>
            </p>
            <ul className="flex flex-wrap gap-x-md gap-y-sm mt-md">
              {["Okres Trebišov", "Košice", "Okolité okresy"].map((area) => (
                <li
                  key={area}
                  className="flex items-center gap-base font-label-sm text-label-sm uppercase tracking-widest text-primary"
                >
                  <span className="w-2.5 h-2.5 bg-accent" aria-hidden="true" />
                  {area}
                </li>
              ))}
            </ul>
          </FadeInUp>
          <FadeInUp delay={120} className="md:col-span-5">
            <p className="font-body-lg text-body-lg text-primary md:text-right md:ml-auto">
              Po dohode vieme zabezpečiť práce po{" "}
              <span className="whitespace-nowrap">celom Slovensku</span>.
            </p>
          </FadeInUp>
        </div>
      </div>
      <div className="h-[420px] md:h-[560px] w-full border-y border-outline-variant">
        <ServiceAreaMap />
      </div>
    </section>
  )
}
