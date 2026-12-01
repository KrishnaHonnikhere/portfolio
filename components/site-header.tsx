import Link from "next/link"
import { profile } from "@/lib/content/profile"
import { ThemeSwitch } from "./theme-switch"

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link prefetch={false} className="wordmark" href="/">{profile.name}</Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link prefetch={false} href="/#about">About</Link>
            <Link prefetch={false} href="/#work">Work</Link>
            <Link prefetch={false} href="/#certifications">Certifications</Link>
            <Link prefetch={false} href="/#writing">Writing</Link>
            <Link prefetch={false} href="/resume">Résumé</Link>
          </nav>
          <ThemeSwitch />
        </div>
      </header>
    </>
  )
}
