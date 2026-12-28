import type { Metadata } from "next"
import { generatePageMetadata } from "@/lib/seo/metadata"

export const metadata: Metadata = generatePageMetadata(
  "Podmienky",
  "Obchodné podmienky, storno a podpora pre zákazky Kopnem ti.",
  "/info"
)

export default function InfoLayout({ children }: { children: React.ReactNode }) {
  return children
}
