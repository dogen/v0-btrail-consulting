import {
  checks,
  monthlyReports,
  questions,
  reports,
  statements,
  type OwnerKind,
  type Receives,
} from "@/lib/marketing-content"
import { ChecksSection } from "./checks-section"
import { ContactSection } from "./contact-section"
import { FaqSection } from "./faq-section"
import { Footer } from "./footer"
import { Header } from "./header"
import { HeroSection } from "./hero-section"
import { MonthlyTracking } from "./monthly-tracking"
import { SampleReport } from "./sample-report"
import { DocumentsSection, HowItWorks, PricingSection, RecordsSection } from "./text-sections"

const receives: Record<OwnerKind, Receives> = {
  royalty: "Royalty checks",
  working: "Joint interest bills",
}

/** The two audience pages share a structure and differ only in content. */
export function AudiencePage({
  kind,
  title,
  intro,
}: {
  kind: OwnerKind
  title: string
  intro: string
}) {
  return (
    <>
      <Header />
      <main>
        <HeroSection title={title} intro={intro} statement={statements[kind]} />
        <ChecksSection checks={checks[kind]} />
        <DocumentsSection kind={kind} />
        <RecordsSection />
        <SampleReport report={reports[kind]} />
        <MonthlyTracking report={monthlyReports[kind]} />
        <HowItWorks />
        <PricingSection />
        <FaqSection questions={questions[kind]} />
        <ContactSection receives={receives[kind]} />
      </main>
      <Footer />
    </>
  )
}
