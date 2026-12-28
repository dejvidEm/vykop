import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "Stránka sa nenašla",
  robots: {
    index: false,
    follow: true,
  },
  alternates: {
    canonical: null,
  },
}

export default function NotFound() {
  return (
    <main className="mt-[64px] px-6 md:px-container-margin py-xl">
      <p className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-md text-on-secondary-container">
        404
      </p>
      <h1 className="font-display-xl text-[clamp(32px,6vw,72px)] leading-[110%] tracking-[-0.03em] font-bold text-primary">
        Stránka sa nenašla
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant mt-md max-w-xl">
        Táto adresa na webe Kopnem ti neexistuje. Pokračujte na úvod alebo na služby.
      </p>
      <div className="mt-lg flex flex-col sm:flex-row gap-sm">
        <Link
          href="/"
          className="bg-primary text-on-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors text-center"
        >
          Domov
        </Link>
        <Link
          href="/services"
          className="border border-primary text-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors text-center"
        >
          Naše služby
        </Link>
      </div>
    </main>
  )
}
