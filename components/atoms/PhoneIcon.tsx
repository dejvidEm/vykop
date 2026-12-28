import { cn } from "@/lib/utils"

export default function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M7.2 3.8h2.4c.4 0 .8.3.9.7l.8 2.7c.1.4 0 .8-.3 1.1L9.6 9.6a12.2 12.2 0 0 0 4.8 4.8l1.3-1.4c.3-.3.7-.4 1.1-.3l2.7.8c.4.1.7.5.7.9v2.4c0 .7-.6 1.3-1.3 1.3C10.4 18.1 5.9 13.6 5.9 5.1c0-.7.6-1.3 1.3-1.3Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  )
}
