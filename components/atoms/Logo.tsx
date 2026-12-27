import { siteConfig } from "@/data/site"
import { cn } from "@/lib/utils"

interface LogoProps {
  inverted?: boolean
  className?: string
  markClassName?: string
}

export default function Logo({ inverted = false, className, markClassName }: LogoProps) {
  return (
    <span className={cn("inline-flex items-center gap-3", className)}>
      <img
        src="/logo.png"
        alt="Kopnem ti"
        className={cn("w-9 h-9 md:w-10 md:h-10 object-contain", markClassName)}
      />
      <span
        className={cn(
          "font-h2 text-[22px] md:text-[28px] leading-none font-black tracking-tighter",
          inverted ? "text-surface" : "text-primary"
        )}
      >
        {siteConfig.nameLead}{" "}
        <span className="text-accent">{siteConfig.nameAccent}</span>
      </span>
    </span>
  )
}
