import { siteConfig } from "@/data/site"
import PhoneMark from "@/components/atoms/PhoneMark"

export default function PhoneText({ text }: { text: string }) {
  const parts = text.split(siteConfig.phone)

  if (parts.length === 1) return text

  return parts.map((part, index) => (
    <span key={`${part}-${index}`}>
      {part}
      {index < parts.length - 1 ? <PhoneMark className="align-middle" /> : null}
    </span>
  ))
}
