import { AudienceSplit } from "@/components/marketing/audience-split"
import { ChecksSection } from "@/components/marketing/checks-section"
import { ContactSection } from "@/components/marketing/contact-section"
import { FaqSection } from "@/components/marketing/faq-section"
import { Footer } from "@/components/marketing/footer"
import { Header } from "@/components/marketing/header"
import { HeroSection } from "@/components/marketing/hero-section"
import { MonthlyTracking } from "@/components/marketing/monthly-tracking"
import { SampleReport } from "@/components/marketing/sample-report"
import {
  AboutSection,
  HowItWorks,
  OwnersOnly,
  PricingSection,
  RecordsSection,
} from "@/components/marketing/text-sections"
import { checks, monthlyReports, questions, reports, statements } from "@/lib/marketing-content"

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <HeroSection
          title="Check what the operator paid you against what you’re owed"
          intro="Btrail audits your royalty checks and joint interest bills, then tracks them for you month after month. You get a person who knows your wells, questions the line items that don’t belong, and tells you what to do about them."
          statement={statements.royalty}
        />
        <AudienceSplit />
        <ChecksSection checks={checks.all} className="pt-0 lg:pt-0" />
        <RecordsSection />
        <SampleReport report={reports.royalty} />
        <MonthlyTracking report={monthlyReports.working} />
        <HowItWorks />
        <PricingSection />
        <OwnersOnly />
        <AboutSection />
        <FaqSection questions={questions.all} className="lg:pt-0" />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
