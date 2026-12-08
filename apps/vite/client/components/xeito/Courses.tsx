import { motion } from "framer-motion"
import { Clock } from "lucide-react"
import { Reveal } from "./Reveal"

const ease = [0.16, 1, 0.3, 1] as const

export function Courses() {
  return (
    <section id="cursos" className="relative overflow-hidden bg-linear-to-br from-secondary via-card to-background px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="2257aed5f1" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-warning/10 blur-[140px]" data-oid="8b9c84c6cd" />
      <div className="relative mx-auto max-w-[1720px]" data-oid="dceb3c5f5d">
        <Reveal>
          <div className="flex items-center gap-ds-md" data-oid="79246b29ce">
            <span className="h-px w-10 bg-accent" data-oid="fe4ffdf220" />
            <p className="type-label uppercase text-muted-foreground" data-oid="0c2009791b">Formación digital</p>
          </div>
          <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,1.894rem_+_2.589vw,5rem)] text-foreground" data-oid="01640f1e5d">
            Cursos y <em className="bg-linear-to-r from-warning to-accent bg-clip-text text-transparent" data-oid="a4e2ffbdde">formaciones.</em>
          </h2>
          <p className="mt-ds-md max-w-[520px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="1e689c8e2c">Aprende con quien lo hace. Formaciones prácticas orientadas a resultados reales.</p>
        </Reveal>

        <div className="mt-ds-2xl grid gap-ds-lg lg:grid-cols-3" data-oid="1d1dfc6c9b">
          <Reveal delay={0}>
            <article className="group h-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5)]" data-oid="276857c973">
              <div className="relative h-[220px] overflow-hidden bg-linear-to-br from-primary/25 to-background" data-oid="9f07377c4d">
                <motion.div animate={{ x: ["-20%", "60%", "-20%"], y: [0, 30, 0] }} transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute left-0 top-ds-lg h-40 w-40 rounded-full bg-primary/50 blur-3xl" data-oid="0fa0d3804a" />
                <p className="absolute bottom-ds-md left-ds-lg type-display text-[72px] italic text-foreground/15" aria-hidden="true" data-oid="fb279c26c8">IA</p>
                <span className="absolute right-ds-md top-ds-md rounded-sm bg-primary px-ds-sm py-ds-xs type-caption uppercase text-primary-foreground" data-oid="d1280572e5">Nuevo</span>
              </div>
              <div className="p-ds-xl" data-oid="a6b2d84122">
                <p className="type-label uppercase text-primary" data-oid="65c6811d7c">Marketing Digital</p>
                <h3 className="mt-ds-sm type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="964946f93f">Marketing con IA: de cero a experto</h3>
                <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="5a31875a21">Domina las herramientas de IA aplicadas al marketing real: copywriting, creatividades, automatización y análisis de datos.</p>
                <div className="mt-ds-lg flex items-center justify-between border-t border-border pt-ds-md" data-oid="496e4b23f2">
                  <p className="flex items-center gap-ds-xs font-sans text-xs text-muted-foreground" data-oid="b8b1d1a1a8"><Clock className="h-3.5 w-3.5" data-oid="3c94905da5" />12 horas · Online</p>
                  <p className="type-heading text-[24px] text-accent" data-oid="c68f9ff85c">$197 USD</p>
                </div>
                <div className="mt-ds-md h-[2px] overflow-hidden rounded-full bg-secondary" data-oid="0eb34b81ae">
                  <motion.div data-keep-transform initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.82 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} className="h-full origin-left bg-linear-to-r from-primary to-accent" data-oid="28ab57d17a" />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.12} className="lg:translate-y-ds-xl">
            <article className="group h-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5)]" data-oid="5e270b78db">
              <div className="relative h-[220px] overflow-hidden bg-linear-to-br from-accent/20 to-background" data-oid="debb4940ab">
                <motion.div animate={{ x: ["60%", "-10%", "60%"], y: [20, -10, 20] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute left-0 top-ds-lg h-40 w-40 rounded-full bg-accent/40 blur-3xl" data-oid="976ed4523e" />
                <p className="absolute bottom-ds-md left-ds-lg type-display text-[72px] italic text-foreground/15" aria-hidden="true" data-oid="fb281a5e8f">SEO</p>
                <span className="absolute right-ds-md top-ds-md rounded-sm bg-warning px-ds-sm py-ds-xs type-caption uppercase text-warning-foreground" data-oid="94299dec3c">Popular</span>
              </div>
              <div className="p-ds-xl" data-oid="a479d7e72b">
                <p className="type-label uppercase text-primary" data-oid="bd6b202f84">SEO Avanzado</p>
                <h3 className="mt-ds-sm type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="6d0f223d73">SEO sin secretos: posiciona y convierte</h3>
                <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="765d3a1654">Estrategia SEO completa: auditoría técnica, contenidos que posicionan, link building ético y medición real de resultados.</p>
                <div className="mt-ds-lg flex items-center justify-between border-t border-border pt-ds-md" data-oid="a43082e938">
                  <p className="flex items-center gap-ds-xs font-sans text-xs text-muted-foreground" data-oid="f13ff6e35d"><Clock className="h-3.5 w-3.5" data-oid="b1daacf673" />8 horas · Online</p>
                  <p className="type-heading text-[24px] text-accent" data-oid="b4bd502660">$147 USD</p>
                </div>
                <div className="mt-ds-md h-[2px] overflow-hidden rounded-full bg-secondary" data-oid="937e41f714">
                  <motion.div data-keep-transform initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.65 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} className="h-full origin-left bg-linear-to-r from-primary to-accent" data-oid="27617504a3" />
                </div>
              </div>
            </article>
          </Reveal>

          <Reveal delay={0.24}>
            <article className="group h-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-500 hover:-translate-y-2 hover:border-warning/50 hover:shadow-[0_30px_80px_rgba(0,0,0,0.5)]" data-oid="cc24f2fed0">
              <div className="relative h-[220px] overflow-hidden bg-linear-to-br from-warning/25 to-background" data-oid="b297ccd0f9">
                <motion.div animate={{ x: ["10%", "70%", "10%"], y: [-10, 30, -10] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }} className="pointer-events-none absolute left-0 top-ds-lg h-40 w-40 rounded-full bg-warning/40 blur-3xl" data-oid="be06478e2e" />
                <p className="absolute bottom-ds-md left-ds-lg type-display text-[72px] italic text-foreground/15" aria-hidden="true" data-oid="ec4bcf4a76">ADS</p>
                <span className="absolute right-ds-md top-ds-md rounded-sm bg-accent px-ds-sm py-ds-xs type-caption uppercase text-accent-foreground" data-oid="8406c3121a">Pro</span>
              </div>
              <div className="p-ds-xl" data-oid="22189c343c">
                <p className="type-label uppercase text-primary" data-oid="3893e6fcb4">Media Buyer</p>
                <h3 className="mt-ds-sm type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="279164009a">Paid Media: maximiza tu inversión publicitaria</h3>
                <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="7a8a054d13">Meta Ads, Google Ads y TikTok Ads desde la estrategia hasta la optimización. Aprende a escalar campañas rentables.</p>
                <div className="mt-ds-lg flex items-center justify-between border-t border-border pt-ds-md" data-oid="f2ee2f0f29">
                  <p className="flex items-center gap-ds-xs font-sans text-xs text-muted-foreground" data-oid="7ba668486a"><Clock className="h-3.5 w-3.5" data-oid="9a25051475" />16 horas · Online</p>
                  <p className="type-heading text-[24px] text-accent" data-oid="1069cf5e03">$297 USD</p>
                </div>
                <div className="mt-ds-md h-[2px] overflow-hidden rounded-full bg-secondary" data-oid="3897b5db6c">
                  <motion.div data-keep-transform initial={{ scaleX: 0 }} whileInView={{ scaleX: 0.45 }} viewport={{ once: true }} transition={{ duration: 1.6, ease }} className="h-full origin-left bg-linear-to-r from-primary to-accent" data-oid="f90fa81925" />
                </div>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
