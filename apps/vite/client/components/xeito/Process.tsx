import { useRef } from "react"
import { motion, useScroll, useSpring } from "framer-motion"
import { Reveal } from "./Reveal"

export function Process() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 55%"] })
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })

  return (
    <section id="proceso" className="relative bg-background px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="c04f8262e4" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto max-w-[1720px]" data-oid="525207f05f">
        <Reveal className="flex flex-wrap items-end justify-between gap-ds-xl">
          <div data-oid="7b470fcb1d">
            <div className="flex items-center gap-ds-md" data-oid="43274f93ce">
              <span className="h-px w-10 bg-accent" data-oid="3737cc0ddb" />
              <p className="type-label uppercase text-muted-foreground" data-oid="1e35765ddc">Cómo trabajamos</p>
            </div>
            <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,1.894rem_+_2.589vw,5rem)] text-foreground" data-oid="6ee1a9b1fc">
              Un proceso <em className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="162c7859ae">con xeito.</em>
            </h2>
          </div>
          <p className="max-w-[360px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="c063ab5024">Cuatro etapas claras, sin humo. Sabes en todo momento qué hacemos, por qué y qué resultado esperamos.</p>
        </Reveal>

        <div ref={ref} className="relative mt-ds-2xl" data-oid="e49f73e238">
          <div className="absolute left-0 right-0 top-0 h-px bg-border" data-oid="e296f40616" />
          <motion.div style={{ scaleX: line }} className="absolute left-0 right-0 top-0 h-[2px] origin-left bg-linear-to-r from-accent via-primary to-warning shadow-[0_0_14px_var(--accent)]" data-oid="8fafe18a5b" data-oid-style-dynamic="scaleX" />
          <ol className="grid gap-ds-xl pt-ds-xl md:grid-cols-2 lg:grid-cols-4" data-oid="ada5967487">
            <li data-oid="1dcd6e625f">
              <Reveal delay={0}>
                <p className="type-display text-[length:clamp(5rem,4.394rem_+_2.589vw,7.5rem)] text-transparent [-webkit-text-stroke:1px_var(--accent)]" data-oid="2845261e85">01</p>
                <h3 className="mt-ds-md type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="b7f5cfd80f">Auditoría & diagnóstico</h3>
                <p className="mt-ds-sm font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="b3560b3b29">Analizamos tu situación actual, competencia y oportunidades. Sin asunciones — solo datos reales.</p>
              </Reveal>
            </li>
            <li className="lg:pt-ds-2xl" data-oid="a6a631db65">
              <Reveal delay={0.12}>
                <p className="type-display text-[length:clamp(5rem,4.394rem_+_2.589vw,7.5rem)] text-transparent [-webkit-text-stroke:1px_var(--primary)]" data-oid="0600aff035">02</p>
                <h3 className="mt-ds-md type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="70bbf7b65d">Estrategia a medida</h3>
                <p className="mt-ds-sm font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="eb8fef3ff4">Plan concreto y priorizado con objetivos claros y métricas definidas para tu negocio específico.</p>
              </Reveal>
            </li>
            <li data-oid="a93e699d06">
              <Reveal delay={0.24}>
                <p className="type-display text-[length:clamp(5rem,4.394rem_+_2.589vw,7.5rem)] text-transparent [-webkit-text-stroke:1px_var(--warning)]" data-oid="f13728809a">03</p>
                <h3 className="mt-ds-md type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="e745b6aaf1">Ejecución con maña</h3>
                <p className="mt-ds-sm font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="be4dd5fb78">Implementamos cada acción con precisión artesanal usando las mejores herramientas de IA disponibles.</p>
              </Reveal>
            </li>
            <li className="lg:pt-ds-2xl" data-oid="ed8fe40046">
              <Reveal delay={0.36}>
                <p className="type-display text-[length:clamp(5rem,4.394rem_+_2.589vw,7.5rem)] text-transparent [-webkit-text-stroke:1px_var(--foreground)]" data-oid="d6cdb473c5">04</p>
                <h3 className="mt-ds-md type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="5c648fc9f8">Medición & crecimiento</h3>
                <p className="mt-ds-sm font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="8daa5ab241">Reportes transparentes, optimización continua y adaptación a cada cambio del mercado digital.</p>
              </Reveal>
            </li>
          </ol>
        </div>
      </div>
    </section>
  )
}
