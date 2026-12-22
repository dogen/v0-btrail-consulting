import Link from "next/link"
import { Lock } from "lucide-react"
import { SampleStatement } from "./sample-statement"
import type { Statement } from "@/lib/marketing-content"

export function HeroSection({
  title,
  intro,
  statement,
}: {
  title: string
  intro: string
  statement: Statement
}) {
  return (
    <section>
      <div className="gutter grid items-end gap-x-16 gap-y-7 pb-10 pt-9 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:pb-14 lg:pt-16">
        <h1 className="text-balance text-[clamp(2.4rem,5.4vw,4.85rem)] font-bold leading-[0.98] tracking-[-0.038em]">
          {title}
        </h1>
        <div>
          <p className="max-w-[60ch] text-lg">{intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="#contact" className="marketing-button">
              Request a free review
            </Link>
            <Link href="#report" className="py-3 underline underline-offset-[5px] hover:text-accent">
              See a sample report
            </Link>
          </div>
          <p className="mt-5 flex items-start gap-2.5">
            <Lock aria-hidden="true" className="mt-1 size-4 shrink-0" />
            <span>
              Private by default.{" "}
              <Link href="#records" className="underline underline-offset-[5px] hover:text-accent">
                See how we protect your records
              </Link>
            </span>
          </p>
        </div>
      </div>
      <SampleStatement statement={statement} />
    </section>
  )
}
