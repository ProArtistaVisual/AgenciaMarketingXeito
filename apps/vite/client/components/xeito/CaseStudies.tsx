import { motion } from "framer-motion"
import { ArrowRight, TrendingUp } from "lucide-react"
import { Reveal } from "./Reveal"

const ease = [0.16, 1, 0.3, 1] as const

const innovaMetrics = [
  { label: "Tráfico orgánico mensual", before: "4.200", after: "18.500", growth: "+340%", beforeW: 23, afterW: 100 },
  { label: "Leads calificados / mes", before: "38", after: "212", growth: "+458%", beforeW: 18, afterW: 100 },
  { label: "Costo por lead", before: "$42", after: "$11", growth: "−74%", beforeW: 100, afterW: 26 },
]

const montanaMetrics = [
  { label: "Ventas online / mes", before: "$3,1M", after: "$11,4M", growth: "+268%", beforeW: 27, afterW: 100 },
  { label: "ROAS campañas", before: "1,6×", after: "4,8×", growth: "+200%", beforeW: 33, afterW: 100 },
]

const vitalMetrics = [
  { label: "Citas agendadas / mes", before: "120", after: "410", growth: "+242%", beforeW: 29, afterW: 100 },
  { label: "Keywords en top 3", before: "9", after: "127", growth: "+1.311%", beforeW: 7, afterW: 100 },
]

export function CaseStudies() {
  return (
    <section id="casos" className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="006ec60c8f" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute -left-[10%] top-[20%] h-[50vh] w-[50vh] rounded-full bg-primary/10 blur-[140px]" data-oid="bf3c8ab031" />
      <div className="pointer-events-none absolute -right-[10%] bottom-[10%] h-[40vh] w-[40vh] rounded-full bg-accent/10 blur-[140px]" data-oid="a52c324aa4" />

      <div className="relative mx-auto max-w-[1720px]" data-oid="4d664741a9">
        <Reveal className="flex flex-wrap items-end justify-between gap-ds-xl">
          <div data-oid="9ccef0f219">
            <div className="flex items-center gap-ds-md" data-oid="dae18fc300">
              <span className="h-px w-10 bg-accent" data-oid="5df4cf79f2" />
              <p className="type-label uppercase text-muted-foreground" data-oid="3665a99f2d">Casos de éxito</p>
            </div>
            <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,1.894rem_+_2.589vw,5rem)] text-foreground" data-oid="4dcde82621">
              Resultados <em className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="779b6ba788">con nombre propio.</em>
            </h2>
          </div>
          <p className="max-w-[440px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="fa2c13f0dd">Tres marcas, tres retos distintos. Así cambiaron sus números después de trabajar con Xeito.</p>
        </Reveal>

        <div className="mt-ds-2xl grid gap-ds-lg lg:grid-cols-12" data-oid="fcb2520e96">
          {/* Featured case */}
          <Reveal dir="left" className="lg:col-span-7 lg:row-span-2">
            <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:border-accent/50 hover:shadow-[0_0_60px_color-mix(in_srgb,var(--accent)_12%,transparent)] xl:p-ds-2xl" data-oid="05daa8b9a0">
              <div className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="484bcbe69f">
                <p className="type-label uppercase text-accent" data-oid="cbfe4cdf3b">SEO · Ads · Web</p>
                <p className="type-caption uppercase text-muted-foreground" data-oid="819b568fc9">12 meses · B2B</p>
              </div>
              <h3 className="mt-ds-lg type-heading text-[length:clamp(2rem,1.697rem_+_1.294vw,3.25rem)] text-foreground" data-oid="bfc412ffea">Grupo Innova Colombia</h3>
              <p className="mt-ds-md max-w-[560px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="4d701aa2a9">Una consultora con buena reputación pero sin presencia digital: web lenta, cero posicionamiento y campañas sin medición. Rediseñamos su web, montamos una estrategia SEO de contenidos y optimizamos su pauta en Google y LinkedIn.</p>

              <dl className="mt-ds-xl space-y-ds-lg" data-oid="f8d06f9823">
                {innovaMetrics.map((m, index) => (
                  <div key={m.label} className="border-t border-border pt-ds-md" data-index={index} data-oid="9037f71dd9" data-oid-shared="true" data-oid-instance-targetable="true">
                    <div className="flex flex-wrap items-baseline justify-between gap-ds-sm" data-oid="b90dba1587" data-oid-shared="true" data-oid-instance-targetable="true">
                      <dt className="type-label uppercase text-muted-foreground" data-oid="b828bce747" data-oid-shared="true" data-oid-instance-targetable="true">{m.label}</dt>
                      <dd className="flex items-center gap-ds-sm font-sans text-sm text-accent" data-oid="150d7a1f43" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false"><TrendingUp className="h-4 w-4" aria-hidden="true" data-oid="e3872dfac5" data-oid-shared="true" data-oid-instance-targetable="true" />{m.growth}</dd>
                    </div>
                    <dd className="mt-ds-sm grid grid-cols-[4.5rem_1fr] items-center gap-ds-md" data-oid="0d625fa002" data-oid-shared="true" data-oid-instance-targetable="true">
                      <span className="type-caption uppercase text-muted-foreground" data-oid="038fa66ed9" data-oid-shared="true" data-oid-instance-targetable="true">Antes</span>
                      <span className="flex items-center gap-ds-md" data-oid="eaebefb228" data-oid-shared="true" data-oid-instance-targetable="true">
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted" data-oid="186eadc3c6" data-oid-shared="true" data-oid-instance-targetable="true">
                          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.2, ease }} style={{ width: `${m.beforeW}%` }} className="block h-full origin-left rounded-full bg-foreground/35" data-oid="633f3fe271" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="width" />
                        </span>
                        <span className="w-20 text-right font-sans text-sm text-muted-foreground" data-oid="752b4da240" data-oid-shared="true" data-oid-instance-targetable="true">{m.before}</span>
                      </span>
                      <span className="type-caption uppercase text-foreground" data-oid="07444127ae" data-oid-shared="true" data-oid-instance-targetable="true">Después</span>
                      <span className="flex items-center gap-ds-md" data-oid="df774d75a9" data-oid-shared="true" data-oid-instance-targetable="true">
                        <span className="h-2 flex-1 overflow-hidden rounded-full bg-muted" data-oid="5d590d5289" data-oid-shared="true" data-oid-instance-targetable="true">
                          <motion.span initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease, delay: 0.2 }} style={{ width: `${m.afterW}%` }} className="block h-full origin-left rounded-full bg-linear-to-r from-primary to-accent shadow-[0_0_12px_color-mix(in_srgb,var(--accent)_50%,transparent)]" data-oid="7fec1283a4" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-style-dynamic="width" />
                        </span>
                        <span className="w-20 text-right type-heading text-[20px] text-foreground" data-oid="010cd1be47" data-oid-shared="true" data-oid-instance-targetable="true">{m.after}</span>
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>

              <blockquote className="mt-auto pt-ds-xl font-sans text-sm italic text-muted-foreground" data-oid="eb8283f799">“Le dieron coherencia y dirección a toda nuestra estrategia digital.” — María González, CEO</blockquote>
              <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-linear-to-r from-accent to-primary transition-transform duration-700 group-hover:scale-x-100" data-oid="a1841b0f6a" />
            </article>
          </Reveal>

          {/* Case 2 */}
          <Reveal dir="right" delay={0.1} className="lg:col-span-5">
            <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-1 hover:border-warning/50 hover:shadow-[0_0_50px_color-mix(in_srgb,var(--warning)_12%,transparent)]" data-oid="ab50668323">
              <div className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="63c6fcbc44">
                <p className="type-label uppercase text-warning" data-oid="8aab6e3448">Media Buyer · E-commerce</p>
                <p className="type-caption uppercase text-muted-foreground" data-oid="299198b714">6 meses</p>
              </div>
              <h3 className="mt-ds-md type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="f2426994b1">Café Montaña</h3>
              <p className="mt-ds-sm font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="ae3bc4b4c9">Tienda de café de origen con campañas que gastaban mucho y vendían poco. Reestructuramos Meta Ads, creatividades y retargeting.</p>
              <dl className="mt-ds-lg grid grid-cols-2 gap-ds-md" data-oid="ff77641d33">
                {montanaMetrics.map((m, index) => (
                  <div key={m.label} className="rounded-lg border border-border bg-background p-ds-md" data-index={index} data-oid="4c65813250" data-oid-shared="true" data-oid-instance-targetable="true">
                    <dt className="type-caption uppercase text-muted-foreground" data-oid="7a5961a02d" data-oid-shared="true" data-oid-instance-targetable="true">{m.label}</dt>
                    <dd className="mt-ds-sm font-sans text-sm text-muted-foreground line-through decoration-foreground/30" data-oid="95ea719f0a" data-oid-shared="true" data-oid-instance-targetable="true">{m.before}</dd>
                    <dd className="type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="ecfd6aa17c" data-oid-shared="true" data-oid-instance-targetable="true">{m.after}</dd>
                    <dd className="mt-ds-xs font-sans text-xs text-warning" data-oid="7c4e0924c0" data-oid-shared="true" data-oid-instance-targetable="true">{m.growth}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>

          {/* Case 3 */}
          <Reveal dir="right" delay={0.2} className="lg:col-span-5">
            <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_0_50px_color-mix(in_srgb,var(--primary)_15%,transparent)]" data-oid="7b25d2b267">
              <div className="flex flex-wrap items-center justify-between gap-ds-md" data-oid="58008227c2">
                <p className="type-label uppercase text-primary" data-oid="d9ca235b8d">SEO local · Web</p>
                <p className="type-caption uppercase text-muted-foreground" data-oid="4ceab59dc6">9 meses</p>
              </div>
              <h3 className="mt-ds-md type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="fa2c79decf">Clínica Vital</h3>
              <p className="mt-ds-sm font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="69cfbd2000">Clínica odontológica invisible en Google. Creamos una web con reserva online y una estrategia de SEO local por especialidad.</p>
              <dl className="mt-ds-lg grid grid-cols-2 gap-ds-md" data-oid="4e9d98d3ae">
                {vitalMetrics.map((m, index) => (
                  <div key={m.label} className="rounded-lg border border-border bg-background p-ds-md" data-index={index} data-oid="c609fdfb71" data-oid-shared="true" data-oid-instance-targetable="true">
                    <dt className="type-caption uppercase text-muted-foreground" data-oid="fb9325b78e" data-oid-shared="true" data-oid-instance-targetable="true">{m.label}</dt>
                    <dd className="mt-ds-sm font-sans text-sm text-muted-foreground line-through decoration-foreground/30" data-oid="dc520465f1" data-oid-shared="true" data-oid-instance-targetable="true">{m.before}</dd>
                    <dd className="type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="10a3dcdeae" data-oid-shared="true" data-oid-instance-targetable="true">{m.after}</dd>
                    <dd className="mt-ds-xs font-sans text-xs text-primary" data-oid="d6e5104ca7" data-oid-shared="true" data-oid-instance-targetable="true">{m.growth}</dd>
                  </div>
                ))}
              </dl>
            </article>
          </Reveal>
        </div>

        {/* Client logos */}
        <Reveal className="mt-ds-2xl">
          <div className="flex flex-wrap items-center justify-between gap-ds-md border-t border-border pt-ds-xl" data-oid="51f5fabd59">
            <p className="type-label uppercase text-muted-foreground" data-oid="16ca437e1e">Marcas que confían en nosotros</p>
            <a href="#contacto" className="group flex items-center gap-ds-sm type-label uppercase text-primary transition-colors hover:text-accent" data-oid="2bbe2525c7">
              Quiero ser el próximo caso
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" data-oid="b9c2dfa076" />
            </a>
          </div>
          <ul className="mt-ds-lg grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-3 xl:grid-cols-6" data-oid="ab5f7eb55e">
            <li className="flex h-28 items-center justify-center bg-card px-ds-md transition-colors duration-500 hover:bg-muted" data-oid="cf56e4e579">
              <span className="type-heading text-[22px] italic text-foreground/50 [.light_&]:text-foreground/70 transition-colors hover:text-foreground" data-oid="612640433a">Innova</span>
            </li>
            <li className="flex h-28 items-center justify-center bg-card px-ds-md transition-colors duration-500 hover:bg-muted" data-oid="4a8fb53faa">
              <span className="font-sans text-lg font-medium uppercase tracking-[0.3em] text-foreground/50 [.light_&]:text-foreground/70 transition-colors hover:text-foreground" data-oid="8113ce2dcc">Montaña</span>
            </li>
            <li className="flex h-28 items-center justify-center bg-card px-ds-md transition-colors duration-500 hover:bg-muted" data-oid="26c73e7b65">
              <span className="type-heading text-[22px] text-foreground/50 [.light_&]:text-foreground/70 transition-colors hover:text-foreground" data-oid="fc722de724">Vital<span className="text-accent" data-oid="d262efb45f">+</span></span>
            </li>
            <li className="flex h-28 items-center justify-center bg-card px-ds-md transition-colors duration-500 hover:bg-muted" data-oid="8e39106a79">
              <span className="font-sans text-lg font-light lowercase tracking-[0.2em] text-foreground/50 [.light_&]:text-foreground/70 transition-colors hover:text-foreground" data-oid="aa7378777c">moda raíz</span>
            </li>
            <li className="flex h-28 items-center justify-center bg-card px-ds-md transition-colors duration-500 hover:bg-muted" data-oid="c8b3d07c44">
              <span className="type-heading text-[22px] italic text-foreground/50 [.light_&]:text-foreground/70 transition-colors hover:text-foreground" data-oid="24e723718b">TecnoAndes</span>
            </li>
            <li className="flex h-28 items-center justify-center border-dashed bg-card px-ds-md transition-colors duration-500 hover:bg-muted" data-oid="542202f7d9">
              <span className="type-caption uppercase text-muted-foreground" data-oid="d44a428388">Tu logo aquí</span>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
