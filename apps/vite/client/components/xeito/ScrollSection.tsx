import { useRef } from "react"
import type { ReactNode } from "react"
import { motion, useScroll, useSpring, useTransform } from "framer-motion"
import { useMotionPrefs } from "./MotionPrefs"
import { useIsSmall } from "./useIsSmall"

/** Desktop: un-clips (fixed px, never a % of tall sections), rises, scales and fades in with scroll. */
function DesktopReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.45"] })
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })

  const opacity = useTransform(p, [0, 1], [0.2, 1])
  const y = useTransform(p, [0, 1], [90, 0])
  const scale = useTransform(p, [0, 1], [0.94, 1])
  const clipPath = useTransform(p, (v) => {
    const k = 1 - v
    return `inset(${k * 80}px ${k * 4}% 0px ${k * 4}% round ${k * 24}px)`
  })

  return (
    <div ref={ref} className="relative" data-oid="ff6e32ed98" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ opacity, y, scale, clipPath }} className="origin-top will-change-transform" data-oid="442858d87b" data-oid-style-dynamic="opacity,y,scale,clipPath">
        {children}
      </motion.div>
    </div>
  )
}

/**
 * Mobile / tablet: no clipping (nothing can be cut off), a short lift and fade
 * that completes early, so tall stacked sections are fully readable on entry.
 */
function CompactReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.8"] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.3 })

  const opacity = useTransform(p, [0, 1], [0.55, 1])
  const y = useTransform(p, [0, 1], [32, 0])

  return (
    <div ref={ref} className="relative" data-oid="e7733fe92b" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ opacity, y }} data-oid="17e0497ac5" data-oid-style-dynamic="opacity,y">{children}</motion.div>
    </div>
  )
}

export function ScrollSection({ children }: { children: ReactNode }) {
  const { reduced } = useMotionPrefs()
  const small = useIsSmall()

  if (reduced) return <div data-oid="9923b482e5" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{children}</div>
  return small ? <CompactReveal>{children}</CompactReveal> : <DesktopReveal>{children}</DesktopReveal>
}
