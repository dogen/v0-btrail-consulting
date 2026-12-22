"use client"

import { useState } from "react"
import { Lock } from "lucide-react"
import { receivesOptions, type Receives } from "@/lib/marketing-content"

const field =
  "w-full min-h-12 border border-white/70 bg-transparent px-3 py-2.5 text-base text-white outline-none focus-visible:ring-[3px] focus-visible:ring-white/60"

export function ContactSection({ receives = "Not sure" }: { receives?: Receives }) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    const data = Object.fromEntries(new FormData(e.currentTarget).entries())
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) {
        const body = await res.json().catch(() => null)
        throw new Error(body?.detail ?? "Something went wrong")
      }
      setSubmitted(true)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="gutter bg-primary py-14 text-primary-foreground lg:py-24">
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)]">
        <div>
          <h2 className="text-[clamp(1.75rem,2.9vw,2.5rem)] font-bold leading-[1.06] tracking-[-0.028em]">
            Request a free review
          </h2>
          <p className="mt-4 max-w-[46ch]">
            Tell us what you receive and what looks off. Don’t send documents yet. We’ll reply by
            email within one business day.
          </p>
          <address className="mt-6 space-y-1 not-italic">
            <p>
              <a href="mailto:austin@btrail.io" className="underline underline-offset-[5px]">
                austin@btrail.io
              </a>
            </p>
            <p>Bismarck, North Dakota</p>
          </address>
        </div>

        {submitted ? (
          <div role="status">
            <h3 className="text-[21px] font-bold">Your request was sent</h3>
            <p className="mt-2">We’ll reply by email within one business day.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
            {/* Honeypot field: hidden from humans, catches bots */}
            <div className="hidden" aria-hidden="true">
              <label htmlFor="company">Company</label>
              <input id="company" name="company" tabIndex={-1} autoComplete="off" />
            </div>
            <Field label="Name" htmlFor="name">
              <input id="name" name="name" required maxLength={200} autoComplete="name" className={field} />
            </Field>
            <Field label="Email" htmlFor="email">
              <input id="email" name="email" type="email" required maxLength={320} autoComplete="email" className={field} />
            </Field>
            <Field label="State or county of the wells (optional)" htmlFor="location" className="sm:col-span-2">
              <input id="location" name="location" maxLength={200} className={field} />
            </Field>
            <fieldset className="sm:col-span-2">
              <legend className="mb-1 font-semibold">I receive</legend>
              <div className="flex flex-wrap gap-x-6">
                {receivesOptions.map((option) => (
                  <label key={option} className="flex min-h-11 items-center gap-2">
                    <input
                      type="radio"
                      name="receives"
                      value={option}
                      defaultChecked={option === receives}
                      className="size-5 accent-accent outline-none focus-visible:ring-[3px] focus-visible:ring-white/60"
                    />
                    {option}
                  </label>
                ))}
              </div>
            </fieldset>
            <Field label="What looks off?" htmlFor="message" className="sm:col-span-2">
              <textarea id="message" name="message" rows={4} maxLength={5000} className={field} />
            </Field>
            <p className="flex items-start gap-2.5 sm:col-span-2">
              <Lock aria-hidden="true" className="mt-1 size-4 shrink-0" />
              <span>
                We use this only to answer you. Please leave out account, tax and Social Security
                numbers.
              </span>
            </p>
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="min-h-12 bg-white px-6 font-bold text-primary outline-none hover:bg-white/85 focus-visible:ring-[3px] focus-visible:ring-white/60 disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send request"}
              </button>
              {error && (
                <p className="mt-4" role="alert">
                  Your request wasn’t sent: {error}. You can email austin@btrail.io instead.
                </p>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  className = "",
  children,
}: {
  label: string
  htmlFor: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <div className={`grid content-end gap-1.5 ${className}`}>
      <label htmlFor={htmlFor} className="font-semibold">
        {label}
      </label>
      {children}
    </div>
  )
}
