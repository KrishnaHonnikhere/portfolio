"use client"

import { useEffect, useRef } from "react"

export function CursorFollower() {
  const follower = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)")
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
    if (!finePointer.matches || reducedMotion.matches) return

    const element = follower.current
    if (!element) return

    let frame = 0
    let x = 0
    let y = 0
    let interactive = false

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return
      x = event.clientX
      y = event.clientY
      const target = event.target
      interactive = target instanceof Element && Boolean(target.closest("a, button, [role='button']"))

      if (frame) return
      frame = window.requestAnimationFrame(() => {
        element.style.setProperty("--cursor-x", `${x}px`)
        element.style.setProperty("--cursor-y", `${y}px`)
        element.dataset.visible = "true"
        element.dataset.interactive = String(interactive)
        frame = 0
      })
    }

    const leave = () => { element.dataset.visible = "false" }
    const press = () => { element.dataset.pressed = "true" }
    const release = () => { element.dataset.pressed = "false" }

    window.addEventListener("pointermove", move, { passive: true })
    document.addEventListener("pointerleave", leave)
    window.addEventListener("pointerdown", press, { passive: true })
    window.addEventListener("pointerup", release, { passive: true })

    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("pointermove", move)
      document.removeEventListener("pointerleave", leave)
      window.removeEventListener("pointerdown", press)
      window.removeEventListener("pointerup", release)
    }
  }, [])

  return <span ref={follower} className="cursor-follower" aria-hidden="true" />
}
