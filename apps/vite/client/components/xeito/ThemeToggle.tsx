import { useEffect, useState } from "react"
import type { MouseEvent } from "react"
import { flushSync } from "react-dom"
import { useTheme } from "next-themes"
import { Moon, Sun } from "lucide-react"

type ViewTransitionDoc = { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!mounted) return
    const meta = document.querySelector('meta[name="theme-color"]')
    meta?.setAttribute("content", resolvedTheme === "light" ? "#f6f2ea" : "#0c0a07")
  }, [mounted, resolvedTheme])

  const isLight = mounted && resolvedTheme === "light"

  const toggle = (event: MouseEvent<HTMLButtonElement>) => {
    const next = isLight ? "dark" : "light"
    const root = document.documentElement
    const reduce = root.classList.contains("reduce-motion")
    const apply = () => {
      root.classList.remove("light", "dark")
      root.classList.add(next)
      flushSync(() => setTheme(next))
    }

    const doc = document as unknown as ViewTransitionDoc
    if (reduce) {
      apply()
      return
    }
    if (!doc.startViewTransition) {
      root.classList.add("theme-switching")
      apply()
      window.setTimeout(() => root.classList.remove("theme-switching"), 600)
      return
    }

    const rect = event.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))

    const transition = doc.startViewTransition(apply)
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(0.16, 1, 0.3, 1)", pseudoElement: "::view-transition-new(root)" },
        )
      })
      .catch(() => {})
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isLight ? "Cambiar a tema oscuro" : "Cambiar a tema claro"}
      aria-pressed={isLight}
      className="group fixed bottom-ds-lg left-ds-lg z-[95] flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:border-accent/60" data-oid="b6b73517de" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true"
    >
      <span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,var(--primary),var(--accent),var(--primary))] opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-40" data-oid="4bb93676c5" />
      <Sun
        aria-hidden="true"
        className={`absolute h-6 w-6 text-warning transition-all duration-500 ${isLight ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-0 opacity-0"}`} data-oid="f1388adee7" data-oid-classname-dynamic="true"
      />
      <Moon
        aria-hidden="true"
        className={`absolute h-6 w-6 text-primary transition-all duration-500 ${isLight ? "-rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"}`} data-oid="137b8e1cb2" data-oid-classname-dynamic="true"
      />
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+0.75rem)] left-0 whitespace-nowrap rounded-lg border border-border bg-card px-ds-sm py-ds-xs type-caption uppercase text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" data-oid="f8a1fbe583"
      >
        {isLight ? "Tema oscuro" : "Tema claro"}
      </span>
    </button>
  )
}
