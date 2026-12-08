import { CheckCircle2, Sparkles, Target } from "lucide-react"
import { Reveal } from "./Reveal"

export function Values() {
  return (
    <section id="valores" className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="e4e5312500" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent/50 to-transparent" data-oid="ee8e293091" />
      <div className="mx-auto grid max-w-[1720px] gap-ds-2xl lg:grid-cols-12" data-oid="fbaa5163fd">
        <Reveal className="lg:col-span-4">
          <div className="flex items-center gap-ds-md" data-oid="ba8f45b01e">
            <span className="h-px w-10 bg-accent" data-oid="f4abb90671" />
            <p className="type-label uppercase text-muted-foreground" data-oid="6a7a7a9674">Nuestra forma de hacer</p>
          </div>
          <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,2.014rem_+_2.071vw,4.5rem)] text-foreground" data-oid="69762e7dde">
            Lo que nos <em className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="5ccee521b5">define.</em>
          </h2>
          <p className="mt-ds-lg max-w-[380px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="2ad0f334c3">Tres principios que guían cada pixel, cada campaña y cada línea de código que firmamos.</p>
        </Reveal>

        <div className="grid gap-ds-lg md:grid-cols-3 lg:col-span-8" data-oid="98356ce0a9">
          <Reveal delay={0}>
            <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-2 hover:border-accent/50 hover:shadow-[0_0_50px_color-mix(in_srgb,var(--accent)_12%,transparent)]" data-oid="315aa3c35c">
              <p className="pointer-events-none absolute right-ds-lg top-ds-md type-display text-[96px] text-accent/10" aria-hidden="true" data-oid="10589944fb">01</p>
              <CheckCircle2 className="h-9 w-9 text-accent" strokeWidth={1.3} data-oid="89f1aa2b23" />
              <h3 className="mt-ds-xl type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="132534e3ec">Con Xeito</h3>
              <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="f8cd2ac38c">Hacemos las cosas con maña, con gracia y atención al detalle. Nada sale a medias — cada proyecto lleva nuestra firma.</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-linear-to-r from-accent to-primary transition-all duration-700 group-hover:w-full" data-oid="980b51ca4c" />
            </article>
          </Reveal>
          <Reveal delay={0.15} className="md:translate-y-ds-2xl">
            <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-2 hover:border-warning/50 hover:shadow-[0_0_50px_color-mix(in_srgb,var(--warning)_12%,transparent)]" data-oid="732c342b4d">
              <p className="pointer-events-none absolute right-ds-lg top-ds-md type-display text-[96px] text-warning/10" aria-hidden="true" data-oid="e913eecc24">02</p>
              <Target className="h-9 w-9 text-warning" strokeWidth={1.3} data-oid="8936a23711" />
              <h3 className="mt-ds-xl type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="99af2de34c">Orientados a resultados</h3>
              <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="d3671b41f5">200+ proyectos ejecutados. 35+ empresas acompañadas. Cada acción tiene un propósito medible y un impacto real en tu negocio.</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-linear-to-r from-warning to-accent transition-all duration-700 group-hover:w-full" data-oid="0c0a9485f5" />
            </article>
          </Reveal>
          <Reveal delay={0.3}>
            <article className="group relative h-full overflow-hidden rounded-xl border border-border bg-card p-ds-xl transition-all duration-500 hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_0_50px_color-mix(in_srgb,var(--primary)_15%,transparent)]" data-oid="7b85bd5f92">
              <p className="pointer-events-none absolute right-ds-lg top-ds-md type-display text-[96px] text-primary/10" aria-hidden="true" data-oid="bd49fbd302">03</p>
              <Sparkles className="h-9 w-9 text-primary" strokeWidth={1.3} data-oid="ad42350472" />
              <h3 className="mt-ds-xl type-heading text-[length:clamp(1.375rem,1.284rem_+_0.388vw,1.75rem)] text-foreground" data-oid="5d317d3a47">IA + creatividad humana</h3>
              <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="a94bb05e9d">Usamos las mejores herramientas de inteligencia artificial sin perder el toque humano que hace único a cada proyecto.</p>
              <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-linear-to-r from-primary to-accent transition-all duration-700 group-hover:w-full" data-oid="5219330b8e" />
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
