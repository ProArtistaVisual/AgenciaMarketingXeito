import { useEffect, useState } from "react"
import { motion, useScroll, useSpring } from "framer-motion"

export function Nav() {
  const [solid, setSolid] = useState(false)
  const [hidden, setHidden] = useState(false)
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setSolid(y > 60)
      const delta = y - last
      if (y < 160) {
        setHidden(false)
        last = y
      } else if (Math.abs(delta) > 8) {
        setHidden(delta > 0)
        last = y
      }
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      <motion.div
        data-keep-transform
        style={{ scaleX: progress }}
        className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-linear-to-r from-primary via-primary to-accent shadow-[0_0_12px_var(--accent)]" data-oid="85191fe9d4" data-oid-style-dynamic="scaleX"
      />
      <nav
        data-solid={solid}
        data-hidden={hidden}
        className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-b border-transparent px-ds-xl py-ds-lg transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] data-[solid=true]:border-foreground/10 data-[solid=true]:bg-background/55 data-[solid=true]:py-ds-md data-[solid=true]:shadow-[0_8px_32px_rgba(0,0,0,0.18)] data-[solid=true]:backdrop-blur-2xl data-[solid=true]:backdrop-saturate-150 data-[hidden=true]:not-focus-within:-translate-y-full lg:px-ds-2xl" data-oid="afc77a1b19"
      >
        <a href="#top" className="group type-heading text-[28px] italic text-foreground" data-oid="a8d91e16a8">
          Xeito<span className="inline-block text-accent transition-transform duration-500 group-hover:rotate-[360deg] group-hover:scale-150" data-oid="b8048d7076">.</span>
        </a>
        <ul className="hidden items-center gap-ds-xl md:flex" data-oid="9ad7bb796a">
          <li data-oid="17b9002421">
            <a href="#nosotros" className="type-label uppercase text-foreground/50 [.light_&]:text-foreground/80 transition-colors hover:text-foreground" data-oid="87a8cc756a">Nosotros</a>
          </li>
          <li data-oid="5ccdb7e182">
            <a href="#servicios" className="type-label uppercase text-foreground/50 [.light_&]:text-foreground/80 transition-colors hover:text-foreground" data-oid="baeb236586">Servicios</a>
          </li>
          <li data-oid="9fda32cceb">
            <a href="#casos" className="type-label uppercase text-foreground/50 [.light_&]:text-foreground/80 transition-colors hover:text-foreground" data-oid="edaf33e0e2">Casos</a>
          </li>
          <li data-oid="cdea00b31e">
            <a href="#cursos" className="type-label uppercase text-foreground/50 [.light_&]:text-foreground/80 transition-colors hover:text-foreground" data-oid="f2a0a877a0">Cursos</a>
          </li>
          <li data-oid="5587102573">
            <a href="#auditoria" className="type-label uppercase text-foreground/50 [.light_&]:text-foreground/80 transition-colors hover:text-foreground" data-oid="b0605829ac">Auditoría IA</a>
          </li>
          <li data-oid="dbf074eb26">
            <a href="#contacto" className="ds-button ds-button-secondary uppercase tracking-[0.18em] hover:shadow-[0_0_24px_var(--accent)]" data-oid="55b66302ad">Hablemos</a>
          </li>
        </ul>
      </nav>
    </>
  )
}
