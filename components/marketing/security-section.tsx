import { UserCheck, Server, FileLock, Lock } from "lucide-react"

const safeguards = [
  {
    icon: UserCheck,
    title: "A person checks every finding",
    description:
      "Software reads your statements and does the arithmetic. Nothing goes into your report until a person has checked it against the source document.",
  },
  {
    icon: Server,
    title: "Who handles your documents",
    description:
      "Files you upload are stored with our cloud database provider, Neon, and read by an AI service from Anthropic. We name them here so you can decide before you send anything.",
  },
  {
    icon: FileLock,
    title: "Used only for your audit",
    description:
      "We use your division orders, JIBs, production data, and revenue statements to do your audit. Findings go to you, and to no one else unless you ask us to share them.",
  },
]

export function SecuritySection() {
  return (
    <section id="security" className="py-20 px-6 bg-primary text-primary-foreground">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-primary-foreground/60 font-medium mb-3 tracking-wide uppercase text-sm">
            Privacy &amp; Security
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-4 text-balance">
            How we handle your records
          </h2>
          <p className="text-primary-foreground/80 text-lg">
            Royalty records are sensitive financial documents. Here is where yours go,
            who reads them, and what we use them for.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {safeguards.map((safeguard, index) => (
            <div
              key={index}
              className="rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 p-8"
            >
              <div className="w-12 h-12 rounded-md bg-primary-foreground/10 flex items-center justify-center mb-6">
                <safeguard.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{safeguard.title}</h3>
              <p className="text-primary-foreground/80 leading-relaxed">
                {safeguard.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center gap-3 rounded-lg border border-primary-foreground/15 bg-primary-foreground/5 px-6 py-5">
          <Lock className="w-5 h-5 flex-shrink-0" />
          <p className="text-lg font-medium text-balance">
            Have a question about how a document will be used? Ask us before you send it.
          </p>
        </div>
      </div>
    </section>
  )
}
