import { createContext, useCallback, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import { MotionConfig } from "framer-motion"
import { Pause, Sparkles } from "lucide-react"

const STORAGE_KEY = "xeito-motion"

type MotionPrefs = { reduced: boolean; toggle: () => void }

const MotionPrefsContext = createContext<MotionPrefs>({ reduced: false, toggle: () => {} })

function initialReduced() {
  if (typeof window === "undefined") return false
  const stored = window.localStorage.getItem(STORAGE_KEY)
  if (stored) return stored === "reduced"
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

export function MotionPrefsProvider({ children }: { children: ReactNode }) {
  const [reduced, setReduced] = useState(initialReduced)

  useEffect(() => {
    document.documentElement.classList.toggle("reduce-motion", reduced)
  }, [reduced])

  const toggle = useCallback(() => {
    setReduced((prev) => {
      const next = !prev
      window.localStorage.setItem(STORAGE_KEY, next ? "reduced" : "full")
      return next
    })
  }, [])

  return (
    <MotionPrefsContext.Provider value={{ reduced, toggle }}>
      <MotionConfig reducedMotion={reduced ? "always" : "never"}>{children}</MotionConfig>
    </MotionPrefsContext.Provider>
  )
}

export function useMotionPrefs() {
  return useContext(MotionPrefsContext)
}

export function MotionToggle() {
  const { reduced, toggle } = useMotionPrefs()
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={reduced}
      aria-label={reduced ? "Activar animaciones" : "Reducir movimiento"}
      className="group fixed bottom-ds-lg left-24 z-[95] flex h-14 w-14 items-center justify-center rounded-full border border-border bg-card/80 text-foreground shadow-[0_12px_40px_rgba(0,0,0,0.25)] backdrop-blur-xl transition-all duration-500 hover:scale-110 hover:border-primary/60" data-oid="2302eb2f1e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false" data-oid-text-source="expression:2491acf44bdb|element:span"
    >
      {reduced ? (
        <Pause aria-hidden="true" className="h-5 w-5 text-warning" data-oid="78503be06e" />
      ) : (
        <Sparkles aria-hidden="true" className="h-5 w-5 text-accent" data-oid="0396deab40" />
      )}
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-[calc(100%+0.75rem)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-lg border border-border bg-card px-ds-sm py-ds-xs type-caption uppercase text-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" data-oid="714a7400d7"
      >
        {reduced ? "Movimiento reducido" : "Reducir movimiento"}
      </span>
    </button>
  )
}
