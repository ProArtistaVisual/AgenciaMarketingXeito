import { useEffect, useRef, useState } from "react"
import type { ComponentType } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"
import type { MotionValue } from "framer-motion"
import { BarChart3, Bot, Gem, Mail, Megaphone, MonitorSmartphone, Search, Users } from "lucide-react"
import { useMotionPrefs } from "./MotionPrefs"

type Tone = "cyan" | "deep" | "blue" | "ice"

type Node = {
  label: string
  desc: string
  x: number
  y: number
  tone: Tone
  icon: ComponentType<{ className?: string; strokeWidth?: number }>
  depth: number
}

const nodes: Node[] = [
  { label: "SEO", desc: "Orgánico", x: 44, y: 30, tone: "cyan", icon: Search, depth: 1.1 },
  { label: "ADS", desc: "Pago", x: 60, y: 18, tone: "deep", icon: Megaphone, depth: 0.8 },
  { label: "WEB", desc: "Conversión", x: 70, y: 46, tone: "blue", icon: MonitorSmartphone, depth: 1.3 },
  { label: "IA", desc: "Automatización", x: 84, y: 24, tone: "blue", icon: Bot, depth: 0.9 },
  { label: "MARCA", desc: "Identidad", x: 58, y: 70, tone: "ice", icon: Gem, depth: 1.2 },
  { label: "DATA", desc: "Analytics", x: 42, y: 62, tone: "deep", icon: BarChart3, depth: 0.7 },
  { label: "SOCIAL", desc: "Comunidad", x: 80, y: 72, tone: "cyan", icon: Users, depth: 1.0 },
  { label: "EMAIL", desc: "Retención", x: 92, y: 48, tone: "deep", icon: Mail, depth: 0.6 },
]
const edges: [number, number][] = [[0, 2], [1, 2], [2, 3], [2, 4], [4, 5], [4, 6], [3, 7], [1, 3], [0, 5], [6, 7], [0, 1]]

/** Small satellite points that make the constellation feel dense without adding visual weight. */
const minors: { x: number; y: number; links: number[]; size: number }[] = [
  { x: 51, y: 8, links: [1], size: 4 },
  { x: 72, y: 11, links: [1, 3], size: 5 },
  { x: 95, y: 12, links: [3], size: 3 },
  { x: 35, y: 20, links: [0], size: 4 },
  { x: 54, y: 40, links: [0, 2], size: 3 },
  { x: 78, y: 36, links: [2, 3], size: 4 },
  { x: 98, y: 32, links: [7], size: 3 },
  { x: 65, y: 58, links: [2, 4], size: 5 },
  { x: 87, y: 60, links: [7, 6], size: 3 },
  { x: 34, y: 46, links: [0, 5], size: 4 },
  { x: 49, y: 82, links: [4, 5], size: 3 },
  { x: 69, y: 86, links: [4, 6], size: 4 },
  { x: 92, y: 84, links: [6], size: 3 },
  { x: 36, y: 76, links: [5], size: 3 },
]

const tones: Record<Tone, { ring: string; icon: string; dot: string }> = {
  cyan: {
    ring: "border-[color-mix(in_srgb,var(--eco-cyan)_55%,transparent)]",
    icon: "text-[color:var(--eco-cyan-text)]",
    dot: "bg-[var(--eco-cyan)]",
  },
  deep: {
    ring: "border-[color-mix(in_srgb,var(--eco-deep)_55%,transparent)]",
    icon: "text-[color:var(--eco-deep-text)]",
    dot: "bg-[var(--eco-deep)]",
  },
  blue: {
    ring: "border-[color-mix(in_srgb,var(--eco-blue)_55%,transparent)]",
    icon: "text-[color:var(--eco-blue-text)]",
    dot: "bg-[var(--eco-blue)]",
  },
  ice: {
    ring: "border-[color-mix(in_srgb,var(--eco-ice)_55%,transparent)]",
    icon: "text-[color:var(--eco-ice-text)]",
    dot: "bg-[var(--eco-ice)]",
  },
}

function NodeChip({ node, index, mx, my }: { node: Node; index: number; mx: MotionValue<number>; my: MotionValue<number> }) {
  const { reduced } = useMotionPrefs()
  const t = tones[node.tone]
  const Icon = node.icon
  const shiftX = useTransform(mx, (v) => (reduced ? 0 : v * node.depth * 28))
  const shiftY = useTransform(my, (v) => (reduced ? 0 : v * node.depth * 20))

  // Touch / pen: hover never fires, so a tap plays the highlight briefly.
  const [active, setActive] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const onTap = (e: { pointerType: string }) => {
    if (e.pointerType === "mouse") return
    setActive(true)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setActive(false), 1100)
  }

  return (
    <motion.div data-active={active} className="group absolute" style={{ left: `${node.x}%`, top: `${node.y}%`, x: shiftX, y: shiftY }} data-oid="601f8ca094" data-oid-instance-targetable="true" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-style-dynamic="left,top,x,y">
      <motion.div
        animate={{ y: [0, index % 2 ? 6 : -6, 0] }}
        transition={{ duration: 5 + (index % 3), repeat: Infinity, ease: "easeInOut" }}
        className="flex -translate-x-1/2 -translate-y-[20px] flex-col items-center" data-oid="0aba8c4f0b" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true"
      >
        <div
          onPointerDown={onTap}
          className={`pointer-events-auto relative flex h-10 w-10 cursor-pointer select-none items-center justify-center rounded-full border bg-card/85 shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_14%,transparent),0_6px_18px_rgba(0,0,0,0.25)] backdrop-blur-md transition-[scale,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] [-webkit-tap-highlight-color:transparent] group-hover:scale-110 group-hover:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_20%,transparent),0_0_22px_color-mix(in_srgb,currentColor_45%,transparent)] group-data-[active=true]:scale-110 group-data-[active=true]:shadow-[inset_0_1px_0_color-mix(in_srgb,var(--foreground)_20%,transparent),0_0_22px_color-mix(in_srgb,currentColor_45%,transparent)] ${t.ring} ${t.icon}`} data-oid="8d3c45d95d" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-classname-dynamic="true"
        >
          <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
        </div>
        <p className="mt-ds-xs font-sans text-[11px] font-medium tracking-[0.16em] text-foreground" data-oid="d48f72b69b" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{node.label}</p>
        <p className="type-caption text-muted-foreground opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-data-[active=true]:opacity-100" data-oid="36024a3523" data-oid-instance-targetable="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true">{node.desc}</p>
      </motion.div>
    </motion.div>
  )
}

export function EcoNetwork3D() {
  const { reduced } = useMotionPrefs()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 50, damping: 18 })
  const my = useSpring(rawY, { stiffness: 50, damping: 18 })
  const fieldX = useTransform(mx, (v) => (reduced ? 0 : v * 10))
  const fieldY = useTransform(my, (v) => (reduced ? 0 : v * 8))

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return
    const move = (e: PointerEvent) => {
      rawX.set(e.clientX / window.innerWidth - 0.5)
      rawY.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener("pointermove", move, { passive: true })
    return () => window.removeEventListener("pointermove", move)
  }, [rawX, rawY])

  return (
    <div aria-hidden="true" className="eco-cool pointer-events-none absolute inset-0" data-oid="28541ac4b0" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true" data-oid-text-editable="false">
      {/* hairline connections + satellites move as one gentle layer */}
      <motion.div style={{ x: fieldX, y: fieldY }} className="absolute inset-0" data-oid="80b0e34c56" data-oid-text-editable="false" data-oid-text-source="element:svg|expression:51ac238ce4ac|expression:bde4f31175f8|element:div" data-oid-style-dynamic="x,y">
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none" data-oid="d9a8ad4734" data-oid-text-editable="false" data-oid-text-source="element:defs|expression:0f73a71debf8|expression:3eafee98bba1">
          <defs>
            <linearGradient id="eco-edge" x1="30" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="var(--eco-deep)" />
              <stop offset="50%" stopColor="var(--eco-blue)" />
              <stop offset="100%" stopColor="var(--eco-cyan)" />
            </linearGradient>
          </defs>
          {minors.map((m, mi) =>
            m.links.map((l) => (
              <line key={`m-${mi}-${l}`} x1={m.x} y1={m.y} x2={nodes[l].x} y2={nodes[l].y} stroke="var(--eco-ice)" strokeOpacity={0.18} strokeWidth={1} vectorEffect="non-scaling-stroke" />
            )),
          )}
          {edges.map(([a, b], index) => (
            <motion.line
              key={index}
              x1={nodes[a].x}
              y1={nodes[a].y}
              x2={nodes[b].x}
              y2={nodes[b].y}
              stroke="url(#eco-edge)"
              strokeOpacity={0.5}
              strokeWidth={1}
              vectorEffect="non-scaling-stroke"
              strokeDasharray="2 6"
              animate={reduced ? undefined : { strokeDashoffset: [0, -32] }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            />
          ))}
        </svg>

        {minors.map((m, mi) => (
          <motion.span
            key={`dot-${mi}`}
            style={{ left: `${m.x}%`, top: `${m.y}%`, width: m.size, height: m.size }}
            animate={reduced ? undefined : { opacity: [0.35, 0.9, 0.35] }}
            transition={{ duration: 3 + (mi % 4), repeat: Infinity, ease: "easeInOut", delay: mi * 0.2 }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--eco-ice)] opacity-60" data-oid="2283fdee8f" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="left,top,width,height"
          />
        ))}

        {/* tiny data pulses along the main connections */}
        {!reduced &&
          edges.map(([a, b], index) => (
            <motion.span
              key={`pulse-${index}`}
              className="absolute -ml-[2px] -mt-[2px] h-[4px] w-[4px] rounded-full bg-[var(--eco-cyan)] shadow-[0_0_8px_var(--eco-cyan)]"
              initial={{ left: `${nodes[a].x}%`, top: `${nodes[a].y}%`, opacity: 0 }}
              animate={{ left: [`${nodes[a].x}%`, `${nodes[b].x}%`], top: [`${nodes[a].y}%`, `${nodes[b].y}%`], opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3 + (index % 3) * 0.7, repeat: Infinity, ease: "easeInOut", delay: index * 0.45 }} data-oid="6989e6d0a0" data-oid-shared="true" data-oid-instance-targetable="true"
            />
          ))}

        {/* slow orbit around the WEB hub */}
        <div className="absolute" style={{ left: `${nodes[2].x}%`, top: `${nodes[2].y}%` }} data-oid="c0ba5a096e" data-oid-style-dynamic="left,top">
          <motion.div
            animate={reduced ? undefined : { rotate: 360 }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -left-[60px] -top-[60px] h-[120px] w-[120px] rounded-full border border-dashed border-[color-mix(in_srgb,var(--eco-blue)_30%,transparent)]" data-oid="b476701b36"
          >
            <span className="absolute -top-[3px] left-1/2 h-[6px] w-[6px] -translate-x-1/2 rounded-full bg-[var(--eco-cyan)]" data-oid="5633493f68" />
          </motion.div>
        </div>
      </motion.div>

      {nodes.map((node, index) => (
        <NodeChip key={node.label} node={node} index={index} mx={mx} my={my} />
      ))}
    </div>
  )
}
