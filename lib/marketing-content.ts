// All marketing copy that appears on more than one page. Sample figures are
// fictional; the arithmetic is worked in the comments so it can be rechecked.

export type OwnerKind = "royalty" | "working"

export const FICTIONAL = "Fictional example. Not a client result."

export type Statement = {
  title: string
  subject: string
  columns: string[]
  row: string[]
  /** Index of the column circled in red. */
  marked: number
  note: string
  correction: [string, string]
  footnote: string
}

export type Report = {
  subject: string
  checked: string
  found: string
  worth: string
  worthDetail: string
  next: string
}

// Royalty: 8,400 bbl x $68.00 = $571,200.00
//   160 ac / 1,280 ac x 1/8 = 0.01562500 -> $8,925.00
//   128 ac / 1,280 ac x 1/8 = 0.01250000 -> $7,140.00, short $1,785.00
// Joint interest: $48,000.00 x 5.000% = $2,400.00; x 3.750% = $1,800.00, over $600.00
export const statements: Record<OwnerKind, Statement> = {
  royalty: {
    title: "Owner revenue statement",
    subject: "Example 1-12H, oil",
    columns: ["Month", "Barrels", "Price", "Gross value", "Your decimal", "Your share"],
    row: ["Mar 2026", "8,400", "$68.00", "$571,200.00", "0.01250000", "$7,140.00"],
    marked: 4,
    note: "Division order says 0.01562500. Paid as 128 acres. You own 160.",
    correction: ["should be $8,925.00", "short $1,785.00"],
    footnote: `${FICTIONAL} Before taxes and deductions.`,
  },
  working: {
    title: "Joint interest bill",
    subject: "Example 1-12H, workover",
    columns: ["Month", "Charge", "Invoice total", "Your interest", "Your share"],
    row: ["Mar 2026", "Workover rig", "$48,000.00", "5.000%", "$2,400.00"],
    marked: 3,
    note: "Ownership records say 3.750%.",
    correction: ["should be $1,800.00", "overbilled $600.00"],
    footnote: FICTIONAL,
  },
}

export const reports: Record<OwnerKind, Report> = {
  royalty: {
    subject: "Example 1-12H, March 2026 oil",
    checked: "The March 2026 revenue statement, the division order, and the lease.",
    found:
      "The operator paid on a decimal of 0.01250000. The division order says 0.01562500. The lower figure matches 128 acres, and you own 160.",
    worth: "$1,785.00",
    worthDetail: "for this month, before taxes and deductions.",
    next: "Send the operator the attached written request to correct the decimal and pay the difference.",
  },
  working: {
    subject: "Example 1-12H, March 2026 workover",
    checked: "The March 2026 joint interest bill, the operating agreement, and the ownership records.",
    found:
      "The operator billed you for 5.000% of a $48,000.00 invoice. The ownership records say your share is 3.750%.",
    worth: "$600.00",
    worthDetail: "on this one invoice.",
    next: "Send the operator the attached written exception before the audit window in your operating agreement closes.",
  },
}

export type Check = { name: string; compare: string; error: string }

const decimal: Check = {
  name: "Your decimal",
  compare: "Statement and division order",
  error: "Paid at 0.01250000 when the order says 0.01562500",
}
const volumes: Check = {
  name: "Oil volumes",
  compare: "Statement and state production records",
  error: "Barrels reported to the state that never reach your check",
}
const deductions: Check = {
  name: "Deductions",
  compare: "Statement and lease",
  error: "Costs taken out that your lease doesn’t allow",
}
const missing: Check = {
  name: "Missing months",
  compare: "Statements and production records",
  error: "A well that produced, with no payment for the month",
}
const interest: Check = {
  name: "Billed interest",
  compare: "Joint interest bill and ownership records",
  error: "Billed at 5.000% on a 3.750% interest",
}
const repeats: Check = {
  name: "Repeat charges",
  compare: "This bill and earlier bills",
  error: "The same invoice billed twice",
}
const overhead: Check = {
  name: "Overhead",
  compare: "Joint interest bill and accounting procedure",
  error: "A monthly rate higher than your agreement sets",
}
const lateCharges: Check = {
  name: "Old charges",
  compare: "Service dates and your agreement’s time limits",
  error: "A cost billed long after the work was done",
}

export const checks = {
  all: [decimal, volumes, deductions, missing, interest, repeats],
  royalty: [decimal, volumes, deductions, missing],
  working: [interest, repeats, overhead, lateCharges],
}

export type Question = { q: string; a: string }

const mess: Question = {
  q: "My paperwork is a mess. Can we still start?",
  a: "Yes. A few recent statements and a division order are usually enough for the free review. We’ll tell you what’s missing.",
}
const nothingWrong: Question = {
  q: "What if you find nothing wrong?",
  a: "You get a report saying what we checked and that it was right. The flat fee still applies. If the free review suggests an audit isn’t worth paying for, we’ll say so.",
}
const whoSees: Question = {
  q: "Who can see my documents?",
  a: "You and Btrail. Neon stores the files and an AI service from Anthropic reads them for the audit. Operators, buyers and other clients never see them unless you choose to share something.",
}
const lawFirm: Question = {
  q: "Are you a law firm?",
  a: "No. We don’t give legal advice. We do the accounting, and your attorney can use the report.",
}
const checksRight: Question = {
  q: "How do I know if my royalty checks are right?",
  a: "Start with the decimal. Compare the one on your check statement with the one on your division order. If they differ, there may be a good reason, such as a new title opinion, but you should be able to get that reason in writing.",
}

export const questions = {
  all: [
    checksRight,
    whoSees,
    mess,
    {
      q: "How far back can you go?",
      a: "It depends on your state, your lease and your contracts. For joint interest bills, standard COPAS terms generally close charges 24 months after the calendar year ends. Your operating agreement may say something different, so we check it first.",
    },
    nothingWrong,
    lawFirm,
  ],
  royalty: [
    checksRight,
    {
      q: "I inherited these minerals and don’t know what I own. Can you help?",
      a: "We can check what you’re being paid against the documents you have, and point out where they disagree. If the ownership itself is in question, you may need a title attorney, and we’ll tell you that.",
    },
    {
      q: "Do you work with trusts and estates?",
      a: "Yes. The report is written so a trustee, a co-owner or an accountant can follow each figure back to its source.",
    },
    whoSees,
    mess,
    nothingWrong,
    lawFirm,
  ],
  working: [
    {
      q: "How long do I have to question a charge?",
      a: "Standard COPAS terms generally make charges final 24 months after the end of the calendar year they were billed in. On those terms, a charge billed in 2025 would close at the end of 2027. Your operating agreement may set a different limit, so check it first.",
    },
    {
      q: "Should I keep paying while we question a bill?",
      a: "Many operating agreements expect you to pay and then dispute. Withholding payment can have consequences, so read your agreement or ask your attorney before you hold anything back.",
    },
    {
      q: "Is this a full joint interest audit at the operator’s office?",
      a: "No. We work from the bills and agreements you already receive. If what we find calls for a full audit of the operator’s books, we’ll say so.",
    },
    whoSees,
    nothingWrong,
    lawFirm,
  ],
}

export const documents: Record<OwnerKind, { name: string; why: string }[]> = {
  royalty: [
    { name: "Recent check statements", why: "Three to six months is a good start." },
    { name: "Your division order", why: "It states the decimal you should be paid on." },
    { name: "Your lease", why: "It says which costs can come out of your check." },
  ],
  working: [
    { name: "Recent joint interest bills", why: "Include the invoice detail pages." },
    { name: "Your operating agreement", why: "With its accounting procedure, often labeled Exhibit C." },
    { name: "Proof of your interest", why: "A division order, title opinion or assignment." },
  ],
}

export const receivesOptions = [
  "Royalty checks",
  "Joint interest bills",
  "Both",
  "Not sure",
] as const

export type Receives = (typeof receivesOptions)[number]
