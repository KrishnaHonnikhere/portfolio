import type { Metadata, Viewport } from "next"
import { Analytics } from "@vercel/analytics/next"
import localFont from "next/font/local"
import { ContactFooter } from "@/components/contact-footer"
import { CursorFollower } from "@/components/cursor-follower"
import { SiteHeader } from "@/components/site-header"
import { ServiceWorkerRegistration } from "@/components/service-worker-registration"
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
  applicationName: profile.name,
  appleWebApp: { capable: true, title: profile.name, statusBarStyle: "default" },
  icons: { apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }] },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#101912" },
  ],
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
        <ServiceWorkerRegistration />
        <CursorFollower />
        {process.env.VERCEL === "1" && <Analytics />}
      </body>
    </html>
  )
}
