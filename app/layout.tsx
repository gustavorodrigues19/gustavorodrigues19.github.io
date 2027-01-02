import type { Metadata } from "next"
import { Schibsted_Grotesk } from "next/font/google"
import type { ReactNode } from "react"
import { Contact } from "@/components/contact"
import { SiteNav } from "@/components/site-nav"
import "./globals.css"

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
})

export const metadata: Metadata = {
  title: "Gustavo Rodrigues",
  description:
    "Full stack developer, teacher and sports fan, living in Lisbon.",
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={schibsted.variable}>
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:bg-white focus:p-3 focus:text-ink"
        >
          Skip to content
        </a>
        <header className="bg-pitch text-white">
          <SiteNav />
        </header>
        <main id="content">{children}</main>
        <Contact />
      </body>
    </html>
  )
}
