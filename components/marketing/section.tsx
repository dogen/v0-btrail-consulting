import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

/** Shared page band: heading on the left, content on the right. */
export function Section({
  id,
  title,
  children,
  className,
}: {
  id?: string
  title: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={cn("gutter scroll-mt-6 py-14 lg:py-24", className)}>
      <div className="grid gap-x-16 gap-y-7 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)]">
        <h2 className="text-balance text-[clamp(1.75rem,2.9vw,2.5rem)] font-bold leading-[1.06] tracking-[-0.028em]">
          {title}
        </h2>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  )
}
