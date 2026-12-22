"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "/royalty-owners", label: "Royalty owners" },
  { href: "/working-interest", label: "Working interest" },
  { href: "/#tracking", label: "Monthly tracking" },
  { href: "/#price", label: "Pricing" },
  { href: "/#records", label: "Your privacy" },
  { href: "/#who", label: "About" },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  // Audience pages have their own form with the right option already picked.
  const contactHref = ["/royalty-owners", "/working-interest"].includes(pathname)
    ? "#contact"
    : "/#contact"

  return (
    <header className="gutter py-4">
      <div className="flex items-center gap-4 xl:gap-7">
        <Link href="/" className="text-[25px] font-extrabold tracking-[-0.03em]">
          Btrail
        </Link>
        <nav aria-label="Main" className="ml-auto hidden gap-6 xl:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={pathname === link.href ? "page" : undefined}
              className="py-2 underline-offset-[5px] hover:underline aria-[current=page]:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/portal" className="hidden py-2 underline-offset-[5px] hover:underline sm:block max-xl:ml-auto">
          Client portal
        </Link>
        <Link href={contactHref} className="marketing-button min-h-11! px-4! max-sm:ml-auto">
          Free review
        </Link>
        <button
          type="button"
          className="-mr-2 grid size-11 place-items-center xl:hidden"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="mt-3 border-t border-foreground xl:hidden">
        {[...navLinks, { href: "/portal", label: "Client portal" }].map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="block border-b border-border py-3"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
