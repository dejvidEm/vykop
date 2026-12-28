import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { works, getWork } from "@/data/works"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { breadcrumbSchema } from "@/lib/seo/schema"
import JsonLd from "@/components/seo/JsonLd"
import FadeInUp from "@/components/utils/FadeInUp"

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const work = getWork(slug)
  if (!work) return {}
  return generatePageMetadata(work.title, work.description, `/work/${work.slug}`)
}

export default async function WorkPage({ params }: Props) {
  const { slug } = await params
  const work = getWork(slug)
  if (!work) notFound()

  const related = works.filter((w) => w.slug !== work.slug).slice(0, 2)

  return (
    <main className="mt-[64px]">
      <JsonLd
        data={breadcrumbSchema([
          { name: "Domov", path: "/" },
          { name: "Realizácie", path: "/works" },
          { name: work.title, path: `/work/${work.slug}` },
        ])}
      />
      <header className="pt-lg md:pt-xl pb-lg px-6 md:px-container-margin">
        <div className="mb-lg max-w-4xl">
          <FadeInUp>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-accent mb-base block">
              {work.category}
            </span>
          </FadeInUp>
          <FadeInUp delay={100}>
            <h1 className="font-display-xl text-[clamp(32px,6vw,80px)] leading-[110%] tracking-[-0.03em] font-bold text-primary">
              {work.title}
            </h1>
          </FadeInUp>
        </div>
        <FadeInUp delay={200}>
          <div className="w-full h-[50vh] md:h-[65vh] overflow-hidden grayscale hover:grayscale-0 transition-all duration-700 bg-surface-variant">
            <img
              src={work.image}
              alt={work.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </FadeInUp>
      </header>

      <section className="py-lg md:py-xl px-6 md:px-container-margin">
        <div className="max-w-3xl">
          <FadeInUp>
            <p className="font-h2 text-[clamp(20px,2.6vw,32px)] leading-[140%] tracking-[-0.01em] font-semibold text-primary mb-md">
              {work.description}
            </p>
          </FadeInUp>
          <FadeInUp delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-md mt-lg border-t border-primary pt-md">
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-container block mb-xs">
                  Rozsah
                </span>
                <p className="font-body-lg text-body-lg">{work.role}</p>
              </div>
              <div>
                <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-container block mb-xs">
                  Termín
                </span>
                <p className="font-body-lg text-body-lg">{work.timeline}</p>
              </div>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-lg md:py-xl px-6 md:px-container-margin bg-on-background text-surface">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
          <FadeInUp>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-accent block mb-md">
              Zadanie
            </span>
            <h2 className="font-h2 text-h2 mb-md">Čo treba vyriešiť na pozemku.</h2>
            <p className="font-body-lg text-body-lg text-surface-container-highest">
              {work.challenge}
            </p>
          </FadeInUp>
          <FadeInUp delay={100}>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-accent block mb-md">
              Postup
            </span>
            <h2 className="font-h2 text-h2 mb-md">Ako prácu zrealizujeme.</h2>
            <p className="font-body-lg text-body-lg text-surface-container-highest">
              {work.solution}
            </p>
          </FadeInUp>
        </div>
      </section>

      <section className="py-lg md:py-xl px-6 md:px-container-margin">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
          <FadeInUp>
            <div className="bg-surface-container overflow-hidden aspect-[16/10]">
              <img
                src={work.gallery[0]?.src}
                alt={work.gallery[0]?.alt}
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </FadeInUp>
          <FadeInUp delay={100}>
            <div className="bg-surface-container overflow-hidden aspect-[16/10]">
              <img
                src={work.gallery[1]?.src}
                alt={work.gallery[1]?.alt}
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </FadeInUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter mt-gutter items-stretch">
          <FadeInUp>
            <div className="bg-surface-container overflow-hidden h-full min-h-[280px]">
              <img
                src={work.gallery[2]?.src}
                alt={work.gallery[2]?.alt}
                className="w-full h-full object-cover grayscale"
              />
            </div>
          </FadeInUp>
          <FadeInUp delay={100} className="flex">
            <div className="bg-on-background p-md md:p-lg text-surface w-full flex flex-col justify-center">
              <h3 className="font-h2 text-h2 mb-md">Pripravené na ďalšiu etapu.</h3>
              <p className="font-body-md text-body-md max-w-md text-surface-container-highest">
                Po dokončení necháme pozemok v stave, na ktorý môžu nadviazať ďalšie remeslá.
                Materiál odvezieme alebo uložíme podľa dohody.
              </p>
            </div>
          </FadeInUp>
        </div>
      </section>

      <section className="py-lg md:py-xl px-6 md:px-container-margin border-y border-outline-variant">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-lg">
          {work.metrics.map((metric, i) => (
            <FadeInUp key={metric.label} delay={i * 80}>
              <span className="font-display-xl text-[clamp(28px,5vw,80px)] leading-[110%] tracking-[-0.03em] font-bold text-primary block mb-xs">
                {metric.value}
              </span>
              <span className="font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-container">
                {metric.label}
              </span>
            </FadeInUp>
          ))}
        </div>
      </section>

      <section className="py-lg md:py-xl px-6 md:px-container-margin">
        <div className="flex justify-between items-end mb-lg">
          <FadeInUp>
            <h2 className="font-h1 text-[clamp(24px,4vw,48px)] leading-[120%] tracking-[-0.02em] font-bold text-primary">
              Ďalšie práce
            </h2>
          </FadeInUp>
          <FadeInUp>
            <Link
              href="/works"
              className="font-label-sm text-label-sm uppercase tracking-widest text-primary border-b border-accent pb-1 hover:text-accent transition-colors duration-300"
            >
              Všetky realizácie
            </Link>
          </FadeInUp>
        </div>

        <div className="grid grid-cols-12 gap-gutter">
          {related.map((rel, i) => (
            <FadeInUp key={rel.slug} className="col-span-12 md:col-span-6 group" delay={i * 100}>
              <Link href={`/work/${rel.slug}`} className="block">
                <div className="overflow-hidden bg-surface-container-low mb-md">
                  <img
                    src={rel.image}
                    alt={rel.imageAlt}
                    className="w-full h-[300px] md:h-[400px] object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="font-h2 text-h2">
                      {rel.title}
                    </h4>
                    <p className="font-body-md text-body-md text-on-secondary-container">
                      {rel.category}
                    </p>
                  </div>
                  <span className="material-symbols-outlined text-primary">arrow_outward</span>
                </div>
              </Link>
            </FadeInUp>
          ))}
        </div>
      </section>

      <section className="py-lg md:py-xl px-6 md:px-container-margin bg-on-background text-surface">
        <div className="max-w-3xl">
          <FadeInUp>
            <span className="font-label-sm text-label-sm uppercase tracking-widest text-accent mb-md block">
              Ďalší krok
            </span>
            <h2 className="font-display-xl text-[clamp(32px,6vw,64px)] leading-[110%] tracking-[-0.03em] font-bold mb-lg">
              Objednajte si prácu.
            </h2>
          </FadeInUp>
          <FadeInUp delay={100}>
            <Link
              href="/#objednavka"
              className="inline-block bg-accent text-on-accent px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-surface hover:text-primary transition-all duration-300"
            >
              Objednať
            </Link>
          </FadeInUp>
        </div>
      </section>
    </main>
  )
}
