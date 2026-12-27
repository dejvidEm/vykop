import type { Metadata } from "next"
import { siteConfig } from "@/data/site"

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kopnemti.sk"

export function generatePageMetadata(title: string, description?: string): Metadata {
  const pageTitle = `${title} | ${siteConfig.name}`
  const pageDesc = description ?? siteConfig.description

  return {
    title,
    description: pageDesc,
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: BASE_URL,
      siteName: siteConfig.name,
      type: "website",
      locale: "sk_SK",
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
    },
  }
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "výkopové práce",
    "zemné práce",
    "búracie práce",
    "prípojky na kľúč",
    "dovoz štrku",
    "úprava terénu",
    "výkop základov",
    "Kopnem ti",
  ],
  openGraph: {
    type: "website",
    locale: "sk_SK",
    siteName: siteConfig.name,
  },
}
