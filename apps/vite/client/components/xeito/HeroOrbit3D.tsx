import { useEffect, useState } from "react"
import type { ComponentType } from "react"
import { motion, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"
import { BarChart3, CircleDollarSign, Heart, Mail, Megaphone, Search, Target } from "lucide-react"
import { useMotionPrefs } from "./MotionPrefs"

type Item = {
  key: string
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  label: string
  x: number
  y: number
  size: number
  depth: number
  dur: number
  round?: boolean
  spin?: boolean
  face: string
  layer: string
  iconClass: string
  chip: string
  /** Compact layout for 1024–1535px: [left %, top %, size px] placed in the gaps between stat cards. */
  c: [number, number, number]
}

const items: Item[] = [
  { key: "ads", icon: Megaphone, label: "Ads", x: 84.4, y: 8.1, size: 84, depth: 1.1, dur: 7, face: "border-warning/60 shadow-[0_0_40px_color-mix(in_srgb,var(--warning)_35%,transparent)]", layer: "bg-warning/40", iconClass: "text-warning", chip: "text-warning", c: [55, 0, 44] },
  { key: "roi", icon: BarChart3, label: "ROI", x: 75.6, y: 28.3, size: 72, depth: 0.8, dur: 8, face: "border-primary/60 shadow-[0_0_40px_color-mix(in_srgb,var(--primary)_35%,transparent)]", layer: "bg-primary/40", iconClass: "text-primary", chip: "text-primary", c: [72, 25, 52] },
  { key: "target", icon: Target, label: "Target", x: 10.1, y: 39.2, size: 76, depth: 1.2, dur: 6.5, face: "border-accent/60 shadow-[0_0_40px_color-mix(in_srgb,var(--accent)_30%,transparent)]", layer: "bg-accent/35", iconClass: "text-accent", chip: "text-accent", c: [4, 65.3, 52] },
  { key: "mail", icon: Mail, label: "Email", x: 57.3, y: 18.3, size: 56, depth: 0.5, dur: 9, face: "border-primary/50 shadow-[0_0_30px_color-mix(in_srgb,var(--primary)_25%,transparent)]", layer: "bg-primary/30", iconClass: "text-primary", chip: "text-primary", c: [8, 24.3, 46] },
  { key: "seo", icon: Search, label: "SEO", x: 61.9, y: 68.1, size: 80, depth: 1.0, dur: 7.5, face: "border-accent/60 shadow-[0_0_40px_color-mix(in_srgb,var(--accent)_30%,transparent)]", layer: "bg-accent/35", iconClass: "text-accent", chip: "text-accent", c: [76, 64.6, 56] },
  { key: "social", icon: Heart, label: "Social", x: 76.5, y: 86.1, size: 60, depth: 0.7, dur: 6, face: "border-warning/50 shadow-[0_0_30px_color-mix(in_srgb,var(--warning)_25%,transparent)]", layer: "bg-warning/35", iconClass: "text-warning", chip: "text-warning", c: [80, 0, 42] },
  { key: "coin", icon: CircleDollarSign, label: "Ventas", x: 15.1, y: 60.8, size: 64, depth: 0.9, dur: 5, round: true, spin: true, face: "border-accent/70 shadow-[0_0_40px_color-mix(in_srgb,var(--accent)_35%,transparent)]", layer: "bg-accent/45", iconClass: "text-accent", chip: "text-accent", c: [44, 69, 44] },
]

const LAYERS = [2, 4, 6, 8, 10, 12]

const WIDE_QUERY = "(min-width: 1536px)"

function useIsWide() {
  const [wide, setWide] = useState(() => typeof window !== "undefined" && window.matchMedia(WIDE_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY)
    const onChange = () => setWide(mq.matches)
    onChange()
    mq.addEventListener("change", onChange)
    return () => mq.removeEventListener("change", onChange)
  }, [])
  return wide
}

function Tile({ item, sx, sy, progress, compact }: { item: Item; sx: MotionValue<number>; sy: MotionValue<number>; progress: MotionValue<number>; compact: boolean }) {
  const mx = compact ? 26 : 50
  const my = compact ? 18 : 36
  const sc = compact ? 150 : 220
  const x = useTransform(sx, (v) => v * item.depth * mx)
  const y = useTransform([sy, progress], ([a, b]: number[]) => a * item.depth * my - b * item.depth * sc)
  const Icon = item.icon
  const radius = item.round ? "rounded-full" : "rounded-xl"
  const [left, top, size] = compact ? item.c : [item.x, item.y, item.size]
  const { reduced } = useMotionPrefs()
  const tiltY = useTransform(sx, (v) => (reduced ? 0 : v * (compact ? 28 : 36)))
  const tiltX = useTransform(sy, (v) => (reduced ? 0 : v * (compact ? -22 : -28)))

  return (
    <motion.div
      style={{ left: `${left}%`, top: `${top}%`, x, y, width: size, height: size }}
      className="absolute [perspective:900px]" data-oid="979eda7387" data-oid-instance-targetable="true" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="left,top,x,y,width,height"
    >
      <motion.div style={{ rotateX: tiltX, rotateY: tiltY, transformStyle: "preserve-3d" }} className="h-full w-full" data-oid="68dc4f6559" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="rotateX,rotateY">
      <motion.div
        data-keep-transform
        initial={{ rotateX: 18, rotateY: -24 }}
        animate={
          item.spin
            ? { rotateY: [0, 360], rotateX: [14, 14] }
            : { rotateY: [-28, 26, -28], rotateX: [18, -12, 18], y: [0, -10, 0] }
        }
        transition={{ duration: item.dur, repeat: Infinity, ease: item.spin ? "linear" : "easeInOut" }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative h-full w-full" data-oid="34460c8146" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:b80ca5fc2977|element:div|expression:411c5a5336ed"
      >
        {LAYERS.map((z) => (
          <div
            key={z}
            data-keep-transform
            style={{ transform: `translateZ(-${z}px)` }}
            className={`absolute inset-0 ${radius} ${item.layer} border border-foreground/10`} data-oid="c64a8fab1a" data-oid-shared="true" data-oid-style-dynamic="transform" data-oid-classname-dynamic="true"
          />
        ))}
        <div
          data-keep-transform
          style={{ transform: "translateZ(1px)" }}
          className={`absolute inset-0 flex items-center justify-center ${radius} border bg-card/90 ${item.face}`} data-oid="d8bf99f514" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
        >
          <Icon className={`h-1/2 w-1/2 ${item.iconClass}`} strokeWidth={1.4} />
          <span className={`pointer-events-none absolute inset-0 ${radius} bg-[linear-gradient(135deg,color-mix(in_srgb,var(--foreground)_18%,transparent),transparent_55%)]`} data-oid="e2a80d67ef" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true" />
        </div>
        {!compact && (
        <span
          data-keep-transform
          style={{ transform: "translateZ(28px)" }}
          className={`absolute -bottom-ds-lg left-1/2 -ml-[2.25rem] w-[4.5rem] rounded-sm border border-border bg-background/90 py-[2px] text-center type-caption uppercase ${item.chip}`} data-oid="2477f341bf" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
        >
          {item.label}
        </span>
        )}
      </motion.div>
      </motion.div>
    </motion.div>
  )
}

export function HeroOrbit3D({ sx, sy, progress }: { sx: MotionValue<number>; sy: MotionValue<number>; progress: MotionValue<number> }) {
  const { reduced } = useMotionPrefs()
  const fadeOut = useTransform(progress, [0, 0.07], [1, 0])
  const wide = useIsWide()
  return (
    <motion.div style={{ opacity: reduced ? 1 : fadeOut }} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block" data-oid="65015778e8" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-style-dynamic="opacity">
      {items.map((item) => (
        <Tile key={item.key} item={item} sx={sx} sy={sy} progress={progress} compact={!wide} />
      ))}
    </motion.div>
  )
}
