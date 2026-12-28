import Link from "next/link"
import FadeInUp from "@/components/utils/FadeInUp"
import { siteConfig } from "@/data/site"
import PhoneMark from "@/components/atoms/PhoneMark"

export default function CTABanner() {
  return (
    <section className="px-6 md:px-container-margin py-lg md:py-xl">
      <FadeInUp>
        <div className="bg-primary text-on-primary px-6 md:px-lg py-lg md:py-xl relative overflow-hidden group">
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-gutter items-center">
            <div className="md:col-span-8">
              <h2 className="font-h1 text-[clamp(24px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold uppercase mb-md">
                Máte pozemok a zadanie?
              </h2>
              <p className="font-body-lg text-body-lg text-on-primary-container max-w-lg mb-lg">
                Zavolajte na <PhoneMark className="align-middle" /> alebo vyplňte objednávku. Ozveme sa a dohodneme
                obhliadku aj termín.
              </p>
              <div className="flex flex-col sm:flex-row gap-sm">
                <Link
                  href="/#objednavka"
                  className="inline-block bg-accent text-on-accent px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface hover:text-primary transition-all duration-300 text-center"
                >
                  Objednať prácu
                </Link>
                <a
                  href={siteConfig.phoneHref}
                  className="inline-flex items-center justify-center border border-surface text-surface px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface hover:text-primary transition-all duration-300 text-center"
                >
                  <PhoneMark />
                </a>
              </div>
            </div>
            <div className="hidden md:flex md:col-span-4 justify-end">
              <img
                src="/logo.png"
                alt=""
                className="w-[140px] h-[140px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </FadeInUp>
    </section>
  )
}
