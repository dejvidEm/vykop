import type { Metadata } from "next"
import { Epilogue, Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/commons/Navbar"
import Footer from "@/components/commons/Footer"
import ServiceArea from "@/components/sections/ServiceArea"
import { rootMetadata } from "@/lib/seo/metadata"
import { businessSchema, websiteSchema } from "@/lib/seo/schema"
import JsonLd from "@/components/seo/JsonLd"

const epilogue = Epilogue({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-epilogue",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-inter",
  display: "swap",
})

export const metadata: Metadata = rootMetadata

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sk" className={`${epilogue.variable} ${inter.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
          rel="stylesheet"
        />
      </head>
      <body>
        <JsonLd data={[businessSchema(), websiteSchema()]} />
        <Navbar />
        {children}
        <ServiceArea />
        <Footer />
      </body>
    </html>
  )
}
