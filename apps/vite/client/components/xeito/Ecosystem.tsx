import { useEffect, useRef, useState } from "react"
import { animate, motion, useInView, useScroll, useTransform } from "framer-motion"
import { ImageOff, Pointer } from "lucide-react"
import { assetPath } from "../../lib/assetPath"
import { useMotionPrefs } from "./MotionPrefs"
import { EcoNetwork3D } from "./EcoNetwork3D"

const BAND_IMG = assetPath("mercury-stock/adobe-stock-656826290-5282ef0cb1ff.jpg")


function Count({ to, suffix, decimals = 0 }: { to: number; suffix: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  const { reduced } = useMotionPrefs()
  useEffect(() => {
    if (reduced) {
      setV(to)
      return
    }
    if (!inView) return
    const c = animate(0, to, { duration: 2, ease: [0.16, 1, 0.3, 1], onUpdate: setV })
    return () => c.stop()
  }, [inView, to, reduced])
  return <span ref={ref} data-oid="c90fbdbae1" data-oid-instance-targetable="true" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-editable="true" data-oid-text-editable="false" data-oid-text-source="expression:2e95e445bfeb|expression:ec87faca4cba">{v.toFixed(decimals)}{suffix}</span>
}

export function Ecosystem() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bgY = useTransform(scrollYProgress, [0, 1], ["-20%", "20%"])
  const nodesY = useTransform(scrollYProgress, [0, 1], [100, -100])
  const textY = useTransform(scrollYProgress, [0, 1], [60, -60])
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <>
      <section ref={ref} className="group relative h-[820px] overflow-hidden bg-background" data-failed={imgFailed} data-oid="258fef4011">
        <motion.div style={{ y: bgY }} className="absolute -inset-y-[20%] inset-x-0 bg-muted" data-oid="e160769798" data-oid-style-dynamic="y">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_35%,color-mix(in_srgb,var(--primary)_30%,transparent),transparent_55%),radial-gradient(ellipse_at_90%_80%,color-mix(in_srgb,var(--accent)_18%,transparent),transparent_50%),radial-gradient(ellipse_at_55%_70%,color-mix(in_srgb,var(--warning)_14%,transparent),transparent_50%),linear-gradient(120deg,var(--card),var(--muted))]" data-oid="0713122923" />
          <img
            src={BAND_IMG}
            alt=""
            aria-hidden="true"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            width={1024}
            height={683}
            sizes="100vw"
            className="h-full w-full object-cover opacity-50"
            onError={(event) => {
              event.currentTarget.hidden = true
              setImgFailed(true)
            }} data-oid="918bf074ae"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/80 to-background/30" data-oid="be3b963609" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-background via-transparent to-background" data-oid="51de7a0b8a" />
        <div className="absolute bottom-ds-xl right-ds-xl z-10 hidden items-center gap-ds-sm rounded-lg border border-border bg-card/80 px-ds-md py-ds-sm backdrop-blur group-data-[failed=true]:flex" data-oid="9bbdfdda6f">
          <ImageOff aria-hidden="true" className="h-4 w-4 text-primary" strokeWidth={1.5} data-oid="f0952ddc0c" />
          <p className="type-caption uppercase text-muted-foreground" data-oid="198aca5ebc">Imagen de fondo no disponible · Ecosistema de marketing digital</p>
        </div>

        <div className="pointer-events-none absolute bottom-ds-xl left-ds-xl z-10 hidden items-center gap-ds-sm rounded-full border border-border/60 bg-background/95 px-ds-md py-ds-xs backdrop-blur md:[@media(hover:none)]:flex lg:left-ds-2xl" data-oid="323d4463ae">
          <Pointer aria-hidden="true" className="h-4 w-4 text-muted-foreground" strokeWidth={1.6} data-oid="d398bc4db6" />
          <p className="type-caption uppercase text-muted-foreground" data-oid="f8e2b2b83e">Toca un nodo para resaltarlo</p>
        </div>

        <motion.div style={{ y: nodesY }} className="absolute inset-0 hidden md:block" data-oid="f4a68a8d93" data-oid-style-dynamic="y">
          <EcoNetwork3D />
        </motion.div>

        <motion.div style={{ y: textY }} className="pointer-events-none relative z-10 mx-auto flex h-full max-w-[1720px] items-center px-ds-xl lg:px-ds-2xl" data-oid="e63a1e9110" data-oid-style-dynamic="y">
          <div className="pointer-events-auto max-w-[460px]" data-oid="01c83db775">
            <div className="flex items-center gap-ds-md" data-oid="63911aa722">
              <span className="h-px w-10 bg-accent" data-oid="28ecc28387" />
              <p className="type-label uppercase text-muted-foreground" data-oid="3bfd8a1b72">Ecosistema digital</p>
            </div>
            <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,1.954rem_+_2.33vw,4.75rem)] text-foreground" data-oid="d4e21a4358">
              El marketing <em className="block bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="40f68d029c">en movimiento.</em>
            </h2>
            <p className="mt-ds-lg font-sans text-base font-light leading-[1.8] text-foreground/60 [.light_&]:text-foreground/85" data-oid="88d3dbd214">Cada nodo es una palanca de crecimiento. Todos conectados. Todos orientados a resultados.</p>
          </div>
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-linear-to-br from-primary/40 via-secondary to-card px-ds-xl py-ds-2xl lg:px-ds-2xl" data-oid="2664d61539">
        <div className="mx-auto grid max-w-[1720px] items-center gap-ds-2xl lg:grid-cols-4" data-oid="986973c748">
          <h2 className="type-heading text-[length:clamp(2rem,1.818rem_+_0.777vw,2.75rem)] italic text-foreground" data-oid="befe92f9a3">Orientados a resultados.</h2>
          <div className="border-l border-foreground/15 pl-ds-xl" data-oid="760f1962c9">
            <p className="type-display text-[length:clamp(3.5rem,3.014rem_+_2.071vw,5.5rem)] text-foreground" data-oid="0e07ae55cd"><Count to={200} suffix="+" /></p>
            <p className="mt-ds-sm font-sans text-sm font-light text-foreground/70" data-oid="4a750d3063">Proyectos ejecutados con éxito</p>
          </div>
          <div className="border-l border-foreground/15 pl-ds-xl" data-oid="b694372dbd">
            <p className="type-display text-[length:clamp(3.5rem,3.014rem_+_2.071vw,5.5rem)] text-foreground" data-oid="f9bee6bdbf"><Count to={35} suffix="+" /></p>
            <p className="mt-ds-sm font-sans text-sm font-light text-foreground/70" data-oid="8ffa1c429c">Empresas acompañadas en crecimiento</p>
          </div>
          <div className="border-l border-foreground/15 pl-ds-xl" data-oid="0440f65f79">
            <p className="type-display text-[length:clamp(3.5rem,3.014rem_+_2.071vw,5.5rem)] text-accent" data-oid="59f36e020d"><Count to={4.8} suffix="×" decimals={1} /></p>
            <p className="mt-ds-sm font-sans text-sm font-light text-foreground/70" data-oid="813cfde7d2">ROI promedio en campañas de pago</p>
          </div>
        </div>
      </section>
    </>
  )
}
