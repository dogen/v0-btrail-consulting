import Link from "next/link"

const links = [
  { href: "/royalty-owners", label: "Royalty owners" },
  { href: "/working-interest", label: "Working interest" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
  { href: "/portal", label: "Client portal" },
]

export function Footer() {
  return (
    <footer className="gutter flex flex-wrap items-center gap-x-8 gap-y-4 py-8">
      <Link href="/" className="text-[25px] font-extrabold tracking-[-0.03em]">
        Btrail
      </Link>
      <p>&copy; {new Date().getFullYear()} Btrail Revenue Consulting</p>
      <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-1 lg:ml-auto">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="py-2 underline underline-offset-[5px] hover:text-accent">
            {link.label}
          </Link>
        ))}
      </nav>
    </footer>
  )
}
