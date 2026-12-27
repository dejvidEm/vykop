export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ")
}

export function formatYear(date: Date = new Date()): number {
  return date.getFullYear()
}
