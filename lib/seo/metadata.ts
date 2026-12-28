import type { Metadata } from "next"
import { siteConfig } from "@/data/site"

export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://kopnemti.sk"

const defaultImage = {
  url: "/hero-excavator.png",
  width: 1200,
  height: 960,
  alt: "Kopnem ti — výkopové a zemné práce",
}

export function generatePageMetadata(
  title: string,
  description?: string,
  path = "/"
): Metadata {
  const pageTitle = `${title} | ${siteConfig.name}`
  const pageDesc = description ?? siteConfig.description
  const url = path === "/" ? SITE_URL : `${SITE_URL}${path}`

  return {
    title,
    description: pageDesc,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url,
      siteName: siteConfig.name,
      type: "website",
      locale: "sk_SK",
      images: [defaultImage],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDesc,
      images: [defaultImage.url],
    },
  }
}

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "výkopové práce",
    "zemné práce",
    "búracie práce",
    "prípojky na kľúč",
    "dovoz štrku",
    "úprava terénu",
    "výkop základov",
    "Kopnem ti",
    "Trebišov",
    "Košice",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  category: "construction",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "sk_SK",
    siteName: siteConfig.name,
    url: SITE_URL,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [defaultImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [defaultImage.url],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
  formatDetection: {
    telephone: true,
    email: false,
    address: false,
  },
}
