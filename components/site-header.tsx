import Link from "next/link"
import { profile } from "@/lib/content/profile"
import { ThemeSwitch } from "./theme-switch"

export function SiteHeader() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <div className="shell header-inner">
          <Link className="wordmark" href="/">{profile.name}</Link>
          <nav className="site-nav" aria-label="Main navigation">
            <Link href="/#work">Work</Link>
            <Link href="/about">About</Link>
            <Link href="/notes">Writing</Link>
            <Link href="/resume">Résumé</Link>
          </nav>
          <ThemeSwitch />
        </div>
      </header>
    </>
  )
}
