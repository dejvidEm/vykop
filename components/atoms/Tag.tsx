import { cn } from "@/lib/utils"

interface TagProps {
  children: React.ReactNode
  className?: string
}

export default function Tag({ children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-block font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-container border border-outline-variant px-base py-xs",
        className
      )}
    >
      {children}
    </span>
  )
}
