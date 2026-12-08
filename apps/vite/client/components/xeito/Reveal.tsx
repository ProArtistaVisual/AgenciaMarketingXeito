import { useState } from "react"
import type { ReactNode } from "react"
import { motion } from "framer-motion"
import { useMotionPrefs } from "./MotionPrefs"
import { useIsSmall } from "./useIsSmall"

const ease = [0.16, 1, 0.3, 1] as const

type Dir = "up" | "left" | "right" | "scale"

const offsets: Record<Dir, { x?: number; y?: number; scale?: number }> = {
  up: { y: 48 },
  left: { x: -56 },
  right: { x: 56 },
  scale: { scale: 0.92 },
}

export function Reveal({
  children,
  className,
  dir = "up",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  dir?: Dir
  delay?: number
}) {
  const { reduced } = useMotionPrefs()
  const small = useIsSmall()
  const [revealed, setRevealed] = useState(false)
  const offset = small ? { y: 24 } : offsets[dir]
  return (
    <motion.div
      key={small ? "compact" : "wide"}
      className={className}
      onViewportEnter={() => setRevealed(true)}
      initial={revealed || reduced ? false : reduced ? { opacity: 0 } : { opacity: 0, filter: small ? "blur(4px)" : "blur(10px)", ...offset }}
      whileInView={reduced ? { opacity: 1 } : { opacity: 1, filter: "blur(0px)", x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: small ? 0.05 : 0.15 }}
      transition={reduced ? { duration: 0.4 } : { duration: small ? 0.7 : 1, ease, delay: small ? Math.min(delay, 0.1) : delay }} data-oid="129a49d51a" data-oid-component-root="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
    >
      {children}
    </motion.div>
  )
}
