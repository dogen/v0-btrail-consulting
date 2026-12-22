import type React from "react"
import type { Metadata } from "next"
import { Archivo, IBM_Plex_Mono, Kalam } from "next/font/google"
import "./globals.css"

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
})

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  preload: false,
})

// The red-pencil notes on the sample statements.
const kalam = Kalam({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-kalam",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://btrail.io"),
  title: {
    default: "Btrail | Royalty and joint interest audits and tracking",
    template: "%s | Btrail",
  },
  description:
    "Royalty and joint interest audits, with concierge monthly tracking, for mineral and working-interest owners. Audits are $1,500 flat plus 20% of money you collect. The first review is free.",
  openGraph: { siteName: "Btrail", type: "website" },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${ibmPlexMono.variable} ${kalam.variable} bg-background`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
