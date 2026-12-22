import type { Check } from "@/lib/marketing-content"
import { Section } from "./section"

export function ChecksSection({ checks, className }: { checks: Check[]; className?: string }) {
  return (
    <Section id="checks" title="What we check" className={className}>
      <table role="table" className="w-full text-left max-md:block">
        <thead className="max-md:sr-only">
          <tr role="row" className="text-[15px]">
            <th role="columnheader" scope="col" className="pb-2.5 pr-5 font-medium">Check</th>
            <th role="columnheader" scope="col" className="pb-2.5 pr-5 font-medium">What we compare</th>
            <th role="columnheader" scope="col" className="pb-2.5 font-medium">What an error looks like</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {checks.map((check) => (
            <tr
              key={check.name}
              role="row"
              className="border-t border-input align-top max-md:block max-md:py-4 md:[&>td]:py-4"
            >
              <td role="cell" className="pr-5 font-bold max-md:block">{check.name}</td>
              <td role="cell" className="pr-5 max-md:block">
                <span aria-hidden="true" className="font-semibold md:hidden">Compare: </span>
                {check.compare}
              </td>
              <td role="cell" className="text-accent max-md:block">
                <span aria-hidden="true" className="font-semibold md:hidden">Error: </span>
                {check.error}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
