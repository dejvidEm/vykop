import Link from "next/link"
import { siteConfig } from "@/data/site"
import { formatYear } from "@/lib/utils"
import Logo from "@/components/atoms/Logo"
import PhoneMark from "@/components/atoms/PhoneMark"
import { serviceAreaPages } from "@/data/areas"

export default function Footer() {
  const year = formatYear()

  return (
    <footer className="bg-on-background w-full">
      <div className="flex flex-col md:flex-row justify-between items-start w-full px-6 md:px-container-margin py-lg gap-lg">
        <div className="flex flex-col max-w-xs">
          <div className="flex flex-col gap-[8px]">
            <Logo inverted markClassName="w-12 h-12" />
            <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant">
              {siteConfig.tagline}
            </p>
          </div>
          <p className="mt-md font-body-lg text-body-lg font-semibold tracking-[0.02em] text-surface">
            {siteConfig.slogan}
          </p>
          <a
            href={siteConfig.phoneHref}
            className="mt-base font-h2 text-h2 text-accent hover:text-surface transition-colors"
          >
            <PhoneMark />
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-lg md:gap-xl">
          <div className="flex flex-col gap-base">
            <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface mb-base">
              Navigácia
            </p>
            <Link
              href="/services"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              Služby
            </Link>
            <Link
              href="/works"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              Realizácie
            </Link>
            <Link
              href="/about"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              O nás
            </Link>
            <Link
              href="/#objednavka"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              Objednávka
            </Link>
          </div>

          <div className="flex flex-col gap-base">
            <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface mb-base">
              Informácie
            </p>
            <Link
              href="/privacy"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              Súkromie
            </Link>
            <Link
              href="/info"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              Podmienky
            </Link>
            <Link
              href="/contact"
              className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
            >
              Kontakt
            </Link>
          </div>

          <div className="flex flex-col gap-base col-span-2 md:col-span-1">
            <p className="font-label-sm text-label-sm uppercase tracking-widest text-surface mb-base">
              Kde pôsobíme
            </p>
            {serviceAreaPages.map((area) => (
              <Link
                key={area.slug}
                href={`/posobime/${area.slug}`}
                className="font-label-sm text-label-sm uppercase tracking-widest text-surface-variant hover:text-accent transition-colors opacity-80 hover:opacity-100"
              >
                {area.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 md:px-container-margin py-md border-t border-surface-variant/10 text-surface-variant/50 font-label-sm text-label-sm uppercase tracking-widest">
        © {year} {siteConfig.name}. Všetky práva vyhradené.
      </div>
    </footer>
  )
}
