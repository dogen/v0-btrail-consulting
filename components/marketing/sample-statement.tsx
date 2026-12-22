import type { Statement } from "@/lib/marketing-content"

export function SampleStatement({ statement }: { statement: Statement }) {
  const { title, subject, columns, row, marked, note, correction, footnote } = statement
  return (
    <figure className="gutter border-y border-foreground bg-muted pb-11 pt-7">
      <figcaption className="mb-6 flex flex-wrap justify-between gap-x-8 gap-y-1">
        <span className="font-bold">{title}</span>
        <span>{subject}</span>
      </figcaption>

      {/* One real table; on phones each cell becomes a labelled line. */}
      <table role="table" className="w-full tabular-nums max-md:block">
        <thead className="max-md:sr-only">
          <tr role="row">
            {columns.map((column) => (
              <th
                key={column}
                role="columnheader"
                scope="col"
                className="border-b border-foreground pb-2 pr-3 text-left text-[15px] font-medium"
              >
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="max-md:block">
          <tr role="row" className="max-md:block">
            {row.map((value, i) => (
              <td
                key={columns[i]}
                role="cell"
                className="whitespace-nowrap pb-5 pr-3 pt-6 text-[clamp(1.05rem,1.9vw,1.7rem)] [font-stretch:88%] max-md:flex max-md:items-baseline max-md:justify-between max-md:border-b max-md:border-border max-md:px-0 max-md:py-2.5"
              >
                <span aria-hidden="true" className="text-[15px] [font-stretch:100%] md:hidden">
                  {columns[i]}
                </span>
                {i === marked ? <Circled>{value}</Circled> : <span>{value}</span>}
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      <div className="mt-4 grid items-end gap-x-16 gap-y-4 font-hand text-[clamp(1.25rem,1.9vw,1.7rem)] leading-[1.3] text-accent md:grid-cols-[1fr_auto]">
        <p className="max-w-[19em] md:justify-self-end">{note}</p>
        <p className="border-t-2 border-accent pt-2 text-right text-[1.2em]">
          {correction[0]}
          <br />
          {correction[1]}
        </p>
      </div>
      <p className="mt-6 text-sm">{footnote}</p>
    </figure>
  )
}

function Circled({ children }: { children: string }) {
  return (
    <span className="relative inline-block max-md:mr-2">
      {children}
      <svg
        viewBox="0 0 200 80"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute -inset-x-3.5 -inset-y-2 h-[calc(100%+1rem)] w-[calc(100%+1.75rem)] overflow-visible md:-inset-x-5 md:-inset-y-4 md:h-[calc(100%+2rem)] md:w-[calc(100%+2.5rem)]"
      >
        <path
          pathLength={1}
          d="M108 6C40 2 6 20 7 42c1 24 48 33 100 31 54-2 88-16 86-38C191 12 138 3 84 9"
          className="pencil-circle"
        />
      </svg>
    </span>
  )
}
