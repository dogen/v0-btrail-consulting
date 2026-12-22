import type { ReactNode } from "react"
import { Footer } from "./footer"
import { Header } from "./header"

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: ReactNode
}) {
  return (
    <>
      <Header />
      <main className="gutter pb-20 pt-9 lg:pb-28 lg:pt-16">
        <h1 className="text-[clamp(2.4rem,5.4vw,4rem)] font-bold leading-none tracking-[-0.038em]">
          {title}
        </h1>
        <p className="mt-4">Last updated {updated}</p>
        <div className="mt-10 max-w-[68ch] space-y-4 border-t border-foreground pt-2 [&_a]:underline [&_a]:underline-offset-[5px] [&_h2]:pt-7 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-[-0.02em]">
          {children}
        </div>
      </main>
      <Footer />
    </>
  )
}
