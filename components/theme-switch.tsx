"use client"

import { Moon, Sun } from "lucide-react"
import { ThemeProvider, useTheme } from "next-themes"
import { useSyncExternalStore, type ReactNode } from "react"

const subscribe = () => () => {}

export function SiteTheme({ children }: { children: ReactNode }) {
  return (
      <ThemeProvider attribute="data-theme" defaultTheme="light" disableTransitionOnChange>
      {children}
    </ThemeProvider>
  )
}

export function ThemeSwitch() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, () => true, () => false)
  const dark = resolvedTheme === "dark"

  return (
    <button
      className="theme-switch"
      type="button"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={mounted && dark}
      disabled={!mounted}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      <Sun className="theme-sun" size={18} aria-hidden="true" />
      <Moon className="theme-moon" size={18} aria-hidden="true" />
    </button>
  )
}
