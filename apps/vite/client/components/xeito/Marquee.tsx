import { motion } from "framer-motion"

const items = ["Diseño con IA", "SEO & Posicionamiento", "Media Buyer", "Páginas Web", "Publicidad Digital", "Auditorías con IA", "Branding & Cultura"]

export function Marquee() {
  const loop = [...items, ...items]
  return (
    <div className="relative -rotate-1 overflow-hidden border-y border-border bg-card py-ds-lg" data-oid="0a73aebb29" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.ul
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="flex w-max items-center gap-ds-2xl whitespace-nowrap" data-oid="16cbd70190"
      >
        {loop.map((label, index) => (
          <li key={`${label}-${index}`} className="flex items-center gap-ds-2xl" data-oid="d1b12ef399" data-oid-shared="true" data-oid-instance-targetable="true">
            <span className="type-heading text-[length:clamp(1.75rem,1.568rem_+_0.777vw,2.5rem)] italic text-foreground/80 [.light_&]:text-foreground" data-oid="3c1ab87927" data-oid-shared="true" data-oid-instance-targetable="true">{label}</span>
            <span className="h-2 w-2 rounded-full bg-accent shadow-[0_0_14px_var(--accent)]" data-oid="ee6a45de80" data-oid-shared="true" data-oid-instance-targetable="true" />
          </li>
        ))}
      </motion.ul>
    </div>
  )
}
