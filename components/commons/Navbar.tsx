"use client"

import Link from "next/link"
import { useState } from "react"
import { navLinks } from "@/data/navigation"
import { siteConfig } from "@/data/site"
import { useActiveLink } from "@/hooks/useActiveLink"
import { useScrolled } from "@/hooks/useScrolled"
import { cn } from "@/lib/utils"
import Logo from "@/components/atoms/Logo"
import PhoneMark from "@/components/atoms/PhoneMark"

function NavLink({ href, label }: { href: string; label: string }) {
  const active = useActiveLink(href)
  return (
    <Link
      href={href}
      className={cn(
        "font-label-sm text-label-sm uppercase tracking-widest transition-all duration-300 pb-[2px]",
        active
          ? "text-primary border-b border-accent"
          : "text-on-secondary-container hover:text-primary"
      )}
    >
      {label}
    </Link>
  )
}

export default function Navbar() {
  const scrolled = useScrolled(20)
  const [open, setOpen] = useState(false)

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 bg-surface/90 backdrop-blur-md transition-all duration-300 border-b",
        scrolled ? "border-outline-variant" : "border-transparent"
      )}
    >
      <div className="flex justify-between items-center w-full px-6 md:px-container-margin py-base">
        <Link href="/" aria-label={siteConfig.name}>
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-md">
          {navLinks.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-md">
          <a
            href={siteConfig.phoneHref}
            className="font-label-sm text-label-sm uppercase tracking-widest text-primary hover:text-accent transition-colors"
          >
            <PhoneMark iconClassName="w-[14px] h-[14px] text-primary" />
          </a>
          <Link
            href="/#objednavka"
            className="bg-primary text-on-primary px-md py-sm font-label-sm text-label-sm uppercase tracking-widest hover:bg-accent hover:text-on-accent transition-colors duration-300"
          >
            Objednať
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden flex flex-col gap-[5px] p-2"
          aria-label="Otvoriť menu"
        >
          <span className={cn("block h-[1.5px] w-6 bg-primary transition-all duration-300", open && "rotate-45 translate-y-[6.5px]")} />
          <span className={cn("block h-[1.5px] w-6 bg-primary transition-all duration-300", open && "opacity-0")} />
          <span className={cn("block h-[1.5px] w-6 bg-primary transition-all duration-300", open && "-rotate-45 -translate-y-[6.5px]")} />
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-surface border-t border-outline-variant px-6 py-md flex flex-col gap-md">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-label-sm text-label-sm uppercase tracking-widest text-on-secondary-container hover:text-primary py-1 transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={siteConfig.phoneHref}
            className="font-label-sm text-label-sm uppercase tracking-widest text-primary py-1"
          >
            <PhoneMark iconClassName="w-[14px] h-[14px] text-primary" />
          </a>
          <Link
            href="/#objednavka"
            onClick={() => setOpen(false)}
            className="mt-sm bg-primary text-on-primary px-md py-base font-label-sm text-label-sm uppercase tracking-widest text-center hover:bg-accent hover:text-on-accent transition-colors"
          >
            Objednať
          </Link>
        </div>
      )}
    </header>
  )
}
