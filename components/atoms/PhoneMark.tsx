import { siteConfig } from "@/data/site"
import { cn } from "@/lib/utils"
import PhoneIcon from "@/components/atoms/PhoneIcon"

export default function PhoneMark({
  className,
  iconClassName,
}: {
  className?: string
  iconClassName?: string
}) {
  return (
    <span className={cn("inline-flex items-center gap-[0.35em]", className)}>
      <PhoneIcon className={iconClassName ?? "w-[1em] h-[1em]"} />
      <span>{siteConfig.phone}</span>
    </span>
  )
}
