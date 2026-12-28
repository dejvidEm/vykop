import type { MetadataRoute } from "next"
import { serviceAreaPages } from "@/data/areas"
import { works } from "@/data/works"
import { SITE_URL } from "@/lib/seo/metadata"

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const pages = ["", "/services", "/works", "/about", "/contact", "/privacy", "/info"].map(
    (path) => ({
      url: `${SITE_URL}${path || "/"}`,
      lastModified: now,
      changeFrequency: path === "" ? ("weekly" as const) : ("monthly" as const),
      priority: path === "" ? 1 : 0.8,
    })
  )

  const workPages = works.map((work) => ({
    url: `${SITE_URL}/work/${work.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }))

  const areaPages = serviceAreaPages.map((area) => ({
    url: `${SITE_URL}/posobime/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }))

  return [...pages, ...workPages, ...areaPages]
}
