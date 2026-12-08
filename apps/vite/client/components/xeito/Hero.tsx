import { useRef } from "react"
import type { MouseEvent } from "react"
import { motion, useMotionValue, useScroll, useSpring, useTransform } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useMotionPrefs } from "./MotionPrefs"
import { HeroOrbit3D } from "./HeroOrbit3D"

const ease = [0.16, 1, 0.3, 1] as const
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } } }
const rise = { hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0, transition: { duration: 1, ease } } }
const pop = { hidden: { opacity: 0, x: 40, scale: 0.9 }, visible: { opacity: 1, x: 0, scale: 1, transition: { duration: 0.9, ease } } }

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const yText = useTransform(scrollYProgress, [0, 1], [0, 200])
  const yWord = useTransform(scrollYProgress, [0, 1], [0, -280])
  const yStage = useTransform(scrollYProgress, [0, 1], [0, 140])
  const yFar = useTransform(scrollYProgress, [0, 1], [0, 360])
  const fadeOnScroll = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const { reduced } = useMotionPrefs()
  const fade = reduced ? 1 : fadeOnScroll

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 })
  const sy = useSpring(my, { stiffness: 50, damping: 18 })
  const nearX = useTransform(sx, (v) => v * 60)
  const nearY = useTransform(sy, (v) => v * 40)
  const farX = useTransform(sx, (v) => v * -30)
  const farY = useTransform(sy, (v) => v * -20)

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative min-h-screen overflow-hidden bg-background" data-oid="3065a8259e" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      {/* atmosphere */}
      <motion.div style={{ y: yFar }} className="pointer-events-none absolute inset-0" data-oid="c44630fef5" data-oid-style-dynamic="y">
        <div className="absolute -right-[10%] top-[5%] h-[70vh] w-[70vh] rounded-full bg-primary/20 blur-[140px]" data-oid="d97122da42" />
        <div className="absolute bottom-[-10%] left-[30%] h-[50vh] w-[50vh] rounded-full bg-accent/10 blur-[140px]" data-oid="6781549b9a" />
        <div className="absolute left-[-10%] top-[20%] h-[40vh] w-[40vh] rounded-full bg-warning/10 blur-[120px]" data-oid="2676fb09bd" />
      </motion.div>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_srgb,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[size:96px_96px] [mask-image:radial-gradient(ellipse_at_60%_40%,black,transparent_75%)]" data-oid="7b51451a0d" />

      {/* giant word */}
      <motion.div style={{ y: yWord }} className="pointer-events-none absolute -right-[4vw] bottom-[-6vw] select-none" data-oid="6ccb0a87a4" data-oid-style-dynamic="y">
        <p className="type-display text-[26vw] italic leading-none text-transparent [-webkit-text-stroke:1px_color-mix(in_srgb,var(--accent)_22%,transparent)]" aria-hidden="true" data-oid="8abdb9faeb">Xeito</p>
      </motion.div>

      <div className="relative z-10 mx-auto grid min-h-screen max-w-[1720px] grid-cols-1 items-center gap-ds-2xl px-ds-xl pb-ds-2xl pt-[8rem] lg:grid-cols-12 lg:px-ds-2xl" data-oid="d717412a23">
        {/* copy */}
        <motion.div style={{ y: yText, opacity: fade }} className="lg:col-span-7" data-oid="225b8fed2b" data-oid-style-dynamic="y,opacity">
          <motion.div variants={stagger} initial="hidden" animate="visible" data-oid="2f940384c1">
            <motion.div variants={rise} className="mb-ds-xl flex items-center gap-ds-md" data-oid="3fbe9a87a4">
              <span className="h-px w-12 bg-accent shadow-[0_0_10px_var(--accent)]" data-oid="a8d6f7bcc4" />
              <p className="type-label uppercase text-foreground/50 [.light_&]:text-foreground/80" data-oid="f2bdd79bf2">Agencia de Marketing Digital · Resultados medibles</p>
            </motion.div>
            <motion.div variants={rise} data-oid="1fffd4c568">
              <h1 className="type-display text-[length:clamp(4rem,2.725rem_+_5.44vw,9.25rem)] text-foreground" data-oid="37b35086ed">Más clientes,</h1>
            </motion.div>
            <motion.div variants={rise} data-oid="939f59d1f9">
              <p className="type-display bg-linear-to-r from-primary via-primary to-accent bg-clip-text pb-ds-sm text-[length:clamp(4rem,2.725rem_+_5.44vw,9.25rem)] italic text-transparent" data-oid="e5cd65ae9a">con xeito.</p>
            </motion.div>
            <motion.div variants={rise} data-oid="4f22843377">
              <p className="mt-ds-xl max-w-[560px] font-sans text-[length:clamp(1rem,0.969rem_+_0.129vw,1.125rem)] font-light leading-[1.8] text-foreground/60 [.light_&]:text-foreground/85" data-oid="50a460ecda">Atraemos clientes listos para comprar con SEO, publicidad y webs que convierten. Estrategia, creatividad e inteligencia artificial al servicio de tus ventas, con reportes claros cada mes.</p>
            </motion.div>
            <motion.div variants={rise} className="mt-ds-xl flex flex-wrap items-center gap-ds-md" data-oid="fceca9f07f">
              <a href="#contacto" className="ds-button ds-button-primary group min-h-[52px] px-ds-xl uppercase tracking-[0.18em] shadow-[0_10px_40px_color-mix(in_srgb,var(--primary)_40%,transparent)]" data-oid="797c35b637">
                Quiero más clientes
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" data-oid="f8e4e48e01" />
              </a>
              <a href="#servicios" className="ds-button ds-button-secondary min-h-[52px] px-ds-xl uppercase tracking-[0.18em] backdrop-blur" data-oid="da9ce62f2a">Ver servicios</a>
            </motion.div>
            <motion.div variants={rise} className="mt-ds-2xl grid max-w-[620px] grid-cols-3 border-t border-border pt-ds-xl" data-oid="141c1ed8d8">
              <div data-oid="822bbfb6c3">
                <p className="type-heading text-[length:clamp(1.875rem,1.723rem_+_0.647vw,2.5rem)] text-foreground" data-oid="b4c6a51fdc">200+</p>
                <p className="mt-ds-xs type-caption uppercase text-muted-foreground" data-oid="46eaba0975">Campañas y webs lanzadas</p>
              </div>
              <div data-oid="154a85eb6e">
                <p className="type-heading text-[length:clamp(1.875rem,1.723rem_+_0.647vw,2.5rem)] text-foreground" data-oid="e03680460b">35+</p>
                <p className="mt-ds-xs type-caption uppercase text-muted-foreground" data-oid="5c08a6c439">Marcas que crecen con nosotros</p>
              </div>
              <div data-oid="18c1e34c56">
                <p className="type-heading text-[length:clamp(1.875rem,1.723rem_+_0.647vw,2.5rem)] text-accent" data-oid="76f09fdce3">8+</p>
                <p className="mt-ds-xs type-caption uppercase text-muted-foreground" data-oid="9ec949fdfb">Años generando resultados</p>
              </div>
            </motion.div>
            <motion.div variants={rise} className="mt-ds-xl max-w-[620px]" data-oid="1f8d1790e2">
              <div className="relative overflow-hidden rounded-lg border border-border border-l-2 border-l-accent bg-card/60 backdrop-blur-xl" data-oid="3f2f38613d">
                <div className="flex flex-wrap items-center justify-between gap-ds-sm border-b border-border px-ds-lg py-ds-sm" data-oid="dd28390afb">
                  <p className="type-label uppercase text-foreground" data-oid="be071b5b51">Impacto para nuestros clientes</p>
                  <span className="rounded-sm border border-dashed border-warning/60 bg-warning/10 px-ds-sm py-[2px] type-caption uppercase text-warning" data-oid="422da6b021">Ejemplo · Sustituir por datos reales</span>
                </div>
                <dl className="grid grid-cols-3 divide-x divide-border" data-oid="fec8504d78">
                  <div className="px-ds-lg py-ds-md" data-oid="069d8bf522">
                    <dt className="type-caption uppercase text-muted-foreground" data-oid="3cb4d6f655">Leads generados</dt>
                    <dd className="mt-ds-xs type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="c01a6ed77d">+12.400</dd>
                  </div>
                  <div className="px-ds-lg py-ds-md" data-oid="ac4a07a34a">
                    <dt className="type-caption uppercase text-muted-foreground" data-oid="9dbc7ec06e">ROI medio</dt>
                    <dd className="mt-ds-xs type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-accent" data-oid="44d106fb8f">4,8×</dd>
                  </div>
                  <div className="px-ds-lg py-ds-md" data-oid="7479852cef">
                    <dt className="type-caption uppercase text-muted-foreground" data-oid="04777cea94">Ventas atribuidas</dt>
                    <dd className="mt-ds-xs type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="7f1b8ceb8f">$2,3M</dd>
                  </div>
                </dl>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>

        {/* stage */}
        <motion.div style={{ y: yStage }} className="relative hidden h-[720px] lg:col-span-5 lg:block" data-oid="83a268c12f" data-oid-style-dynamic="y">
          <motion.div style={{ x: farX, y: farY }} className="absolute inset-0 flex items-center justify-center" data-oid="ec04e1525a" data-oid-style-dynamic="x,y">
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: "linear" }} className="absolute h-[600px] w-[600px] rounded-full border border-dashed border-border" data-oid="5f83df2a33" />
            <motion.div animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} className="absolute h-[440px] w-[440px] rounded-full border border-primary/30" data-oid="0753ce847d">
              <span className="absolute -top-[6px] left-1/2 h-3 w-3 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" data-oid="d37c041a86" />
            </motion.div>
            <motion.div animate={{ rotate: 360 }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="absolute h-[290px] w-[290px] rounded-full border border-warning/30" data-oid="48a993f3f3">
              <span className="absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 rounded-full bg-primary shadow-[0_0_16px_var(--primary)]" data-oid="b1270f166f" />
            </motion.div>
          </motion.div>

          <motion.div style={{ x: nearX, y: nearY }} className="absolute inset-0 flex items-center justify-center" data-oid="327cbdfff4" data-oid-style-dynamic="x,y">
            <motion.div animate={{ scale: [1, 1.08, 1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="h-[200px] w-[200px] rounded-full bg-[radial-gradient(circle_at_30%_30%,var(--primary),color-mix(in_srgb,var(--primary)_30%,transparent)_45%,transparent_70%)] shadow-[0_0_120px_color-mix(in_srgb,var(--primary)_45%,transparent)]" data-oid="33f9f9a43d" />
            <motion.div animate={{ y: [0, -24, 0], rotate: [45, 90, 45] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }} className="absolute left-[14%] top-[22%] h-16 w-16 border border-accent/60" data-oid="24ebccf160" />
            <motion.div animate={{ y: [0, 20, 0] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-[20%] right-[12%] h-24 w-24 rounded-full border border-primary/50 bg-primary/5 backdrop-blur" data-oid="e3f84976f3" />
            <motion.div animate={{ y: [0, -16, 0], x: [0, 10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute right-[26%] top-[14%] h-3 w-3 rounded-full bg-accent shadow-[0_0_24px_var(--accent)]" data-oid="8e2234ad33" />
          </motion.div>

          <HeroOrbit3D sx={sx} sy={sy} progress={scrollYProgress} />

          <motion.div variants={stagger} initial="hidden" animate="visible" className="absolute inset-0" data-oid="c0c3916933">
            <motion.div variants={pop} className="absolute left-0 top-[10%] flex items-center gap-ds-md rounded-lg border border-border border-l-2 border-l-accent bg-card/70 px-ds-lg py-ds-md backdrop-blur-xl" data-oid="da49d6ab5d">
              <p className="type-heading text-[30px] text-foreground" data-oid="ab20fc1882">+340%</p>
              <div data-oid="a3b7f51fe3">
                <p className="type-caption uppercase text-muted-foreground" data-oid="1c3ddb61e7">Alcance orgánico</p>
                <p className="font-sans text-xs text-accent" data-oid="5ca40806dc">↑ vs período anterior</p>
              </div>
            </motion.div>
            <motion.div variants={pop} className="absolute right-0 top-[46%] flex items-center gap-ds-md rounded-lg border border-border border-l-2 border-l-primary bg-card/70 px-ds-lg py-ds-md backdrop-blur-xl" data-oid="4fa6e9038b">
              <p className="type-heading text-[30px] text-foreground" data-oid="92394406b2">4.8×</p>
              <div data-oid="d4fbb97145">
                <p className="type-caption uppercase text-muted-foreground" data-oid="65f9b27fcc">ROI campañas</p>
                <p className="font-sans text-xs text-primary" data-oid="d180531adf">Media buyer optimizado</p>
              </div>
            </motion.div>
            <motion.div variants={pop} className="absolute bottom-[8%] left-[6%] flex items-center gap-ds-md rounded-lg border border-border border-l-2 border-l-warning bg-card/70 px-ds-lg py-ds-md backdrop-blur-xl" data-oid="379267dc46">
              <p className="type-heading text-[30px] text-foreground" data-oid="e4e7bb3a11">127</p>
              <div data-oid="0aa7856767">
                <p className="type-caption uppercase text-muted-foreground" data-oid="dc8bf8af8a">Keywords #1 SEO</p>
                <p className="font-sans text-xs text-warning" data-oid="37d708123e">Posiciones top 3</p>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div style={{ opacity: fade }} className="absolute bottom-ds-xl left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-ds-sm md:flex" data-oid="c9b678e646" data-oid-style-dynamic="opacity">
        <p className="type-caption uppercase text-muted-foreground" data-oid="b29bb57161">Desliza</p>
        <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 1.8, repeat: Infinity }} data-oid="b4381e9c50">
          <ArrowUpRight className="h-4 w-4 rotate-[135deg] text-accent" data-oid="089cc470ed" />
        </motion.div>
      </motion.div>
    </section>
  )
}
