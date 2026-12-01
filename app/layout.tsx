import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import "@fontsource-variable/geist"
import { ContactFooter } from "@/components/contact-footer"
import { SiteHeader } from "@/components/site-header"
import { SiteTheme } from "@/components/theme-switch"
import { pages, profile } from "@/lib/content/profile"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: `${profile.name} | ${pages.home.title}`,
    template: `%s | ${profile.name}`,
  },
  description: pages.home.description,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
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
