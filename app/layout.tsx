import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import localFont from "next/font/local"
import { ContactFooter } from "@/components/contact-footer"
import { SiteHeader } from "@/components/site-header"
import { SiteTheme } from "@/components/theme-switch"
import { profile } from "@/lib/content/profile"
import { isVercelPreview, pageMetadata, siteOrigin, sitePages } from "@/lib/metadata"
import "./globals.css"

const geist = localFont({
  src: "../node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-geist",
  display: "swap",
})

const homeTitle = `${profile.name} | ${sitePages.home.title}`

export const metadata: Metadata = {
  ...pageMetadata(sitePages.home),
  metadataBase: new URL(siteOrigin),
  title: { default: homeTitle, template: `%s | ${profile.name}` },
  robots: isVercelPreview ? { index: false, follow: false } : undefined,
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteOrigin,
  jobTitle: profile.role,
  worksFor: { "@type": "Organization", name: profile.company },
  image: new URL(profile.portrait.src, siteOrigin).href,
  sameAs: profile.links.map(({ href }) => href),
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={geist.variable} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
        />
        <SiteTheme>
          <SiteHeader />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <ContactFooter />
        </SiteTheme>
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
