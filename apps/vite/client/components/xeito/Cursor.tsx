import { useEffect, useState } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const rx = useSpring(x, { stiffness: 180, damping: 22 })
  const ry = useSpring(y, { stiffness: 180, damping: 22 })
  const [big, setBig] = useState(false)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    setEnabled(true)
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
      const t = e.target as HTMLElement | null
      setBig(!!t?.closest("a,button,article,input,textarea,label"))
    }
    window.addEventListener("pointermove", move)
    return () => window.removeEventListener("pointermove", move)
  }, [x, y])

  if (!enabled) return null
  return (
    <>
      <motion.div data-cursor style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[100] -ml-1 -mt-1 h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" data-oid="7238b942d4" data-oid-style-dynamic="x,y" />
      <motion.div
        data-cursor
        style={{ x: rx, y: ry }}
        animate={{ scale: big ? 1.9 : 1, opacity: big ? 0.9 : 0.5 }}
        transition={{ duration: 0.3 }}
        className="pointer-events-none fixed left-0 top-0 z-[100] -ml-5 -mt-5 h-10 w-10 rounded-full border border-accent/60" data-oid="61b6081a2b" data-oid-style-dynamic="x,y"
      />
    </>
  )
}
