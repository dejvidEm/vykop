import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { getServiceArea, serviceAreaPages } from "@/data/areas"
import { services } from "@/data/services"
import { siteConfig } from "@/data/site"
import { generatePageMetadata } from "@/lib/seo/metadata"
import { areaSchema, breadcrumbSchema } from "@/lib/seo/schema"
import JsonLd from "@/components/seo/JsonLd"
import FadeInUp from "@/components/utils/FadeInUp"
import PhoneMark from "@/components/atoms/PhoneMark"

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return serviceAreaPages.map((area) => ({ slug: area.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const area = getServiceArea(slug)
  if (!area) return {}
  return generatePageMetadata(area.title, area.description, `/posobime/${area.slug}`)
}

export default async function ServiceAreaPage({ params }: Props) {
  const { slug } = await params
  const area = getServiceArea(slug)
  if (!area) notFound()

  const path = `/posobime/${area.slug}`

  return (
    <main className="mt-[64px]">
      <JsonLd
        data={[
          areaSchema(area.name, path, area.description),
          breadcrumbSchema([
            { name: "Domov", path: "/" },
            { name: area.label, path },
          ]),
        ]}
      />
      <header className="px-6 md:px-container-margin pt-lg pb-lg md:pt-xl">
        <div className="max-w-3xl">
          <FadeInUp>
            <p className="font-label-sm text-label-sm uppercase tracking-[0.3em] mb-md text-on-secondary-container">
              Kde pôsobíme
            </p>
          </FadeInUp>
          <FadeInUp delay={100}>
            <h1 className="font-display-xl text-[clamp(32px,6vw,72px)] leading-[110%] tracking-[-0.03em] font-bold text-primary">
              {area.title}
            </h1>
          </FadeInUp>
          <FadeInUp delay={180}>
            <p className="font-body-lg text-body-lg text-on-surface-variant mt-md max-w-2xl">
              {area.intro}
            </p>
          </FadeInUp>
        </div>
      </header>

      <section className="px-6 md:px-container-margin pb-lg md:pb-xl grid grid-cols-1 md:grid-cols-12 gap-lg">
        <div className="md:col-span-7">
          <FadeInUp>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
              {area.detail}
            </p>
          </FadeInUp>
          <FadeInUp delay={80}>
            <ul className="mt-lg flex flex-col gap-sm">
              {services.map((service) => (
                <li
                  key={service.id}
                  className="border-b border-outline-variant pb-sm font-body-md text-body-md text-primary"
                >
                  {service.title}
                </li>
              ))}
            </ul>
          </FadeInUp>
          {area.nearby.length > 0 && (
            <FadeInUp delay={120}>
              <p className="mt-lg font-body-md text-body-md text-on-surface-variant">
                V okolí: {area.nearby.join(", ")}.
              </p>
            </FadeInUp>
          )}
        </div>
        <div className="md:col-span-5">
          <FadeInUp>
            <div className="border-l border-accent pl-md py-base">
              <p className="font-label-sm text-label-sm uppercase text-on-secondary-container mb-xs">
                Telefón
              </p>
              <a
                href={siteConfig.phoneHref}
                className="font-h2 text-[clamp(18px,2.5vw,32px)] leading-[130%] font-semibold text-primary hover:text-accent inline-flex"
              >
                <PhoneMark />
              </a>
            </div>
          </FadeInUp>
          <FadeInUp delay={80}>
            <div className="mt-lg flex flex-col sm:flex-row gap-sm">
              <Link
                href="/#objednavka"
                className="bg-primary text-on-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors text-center"
              >
                Objednať prácu
              </Link>
              <Link
                href="/services"
                className="border border-primary text-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-primary hover:text-on-primary transition-colors text-center"
              >
                Naše služby
              </Link>
            </div>
          </FadeInUp>
        </div>
      </section>
    </main>
  )
}
