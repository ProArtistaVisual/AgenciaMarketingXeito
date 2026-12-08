import { BarChart3, ClipboardCheck, Globe, LayoutGrid, Megaphone, Search } from "lucide-react"
import { Reveal } from "./Reveal"

const services = [
  { n: "01", icon: LayoutGrid, title: "Diseño de marca con IA", desc: "Identidad visual, piezas y landing pages listas en días, no meses. Una marca coherente que transmite confianza y hace que te elijan a ti.", tags: ["Branding", "UI/UX", "Contenido IA"], iconClass: "text-primary" },
  { n: "02", icon: Megaphone, title: "Publicidad que vende", desc: "Campañas en Meta, Google y TikTok enfocadas en ventas y leads, no en likes. Creatividades que detienen el scroll y convierten.", tags: ["Meta Ads", "Google Ads", "TikTok Ads"], iconClass: "text-accent" },
  { n: "03", icon: BarChart3, title: "Media Buyer: más ROI", desc: "Gestionamos y optimizamos tu inversión a diario para bajar el costo por cliente y multiplicar el retorno de cada peso invertido.", tags: ["ROAS", "A/B Testing", "Retargeting"], iconClass: "text-warning" },
  { n: "04", icon: Globe, title: "Webs que convierten", desc: "Sitios rápidos y pensados para vender: landing pages, tiendas online y webs corporativas que transforman visitas en clientes.", tags: ["Landing pages", "E-commerce", "WordPress"], iconClass: "text-primary" },
  { n: "05", icon: Search, title: "SEO: clientes sin pagar anuncios", desc: "Aparece en Google cuando tus clientes te buscan. Tráfico orgánico que crece mes a mes con SEO técnico, contenidos y SEO local.", tags: ["SEO técnico", "Contenidos", "SEO local"], iconClass: "text-accent" },
  { n: "06", icon: ClipboardCheck, title: "Auditoría digital gratuita", desc: "Descubre qué te está haciendo perder ventas. Analizamos tu web, redes y campañas y te entregamos un plan de acción priorizado.", tags: ["SEO Audit", "Analytics", "UX Review"], iconClass: "text-warning" },
]

export function Services() {
  return (
    <section id="servicios" className="relative bg-card px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="53316dcecc" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="mx-auto grid max-w-[1720px] gap-ds-2xl lg:grid-cols-12" data-oid="3a910d4f44">
        <div className="lg:col-span-4" data-oid="9386856022">
          <div className="lg:sticky lg:top-[9rem]" data-oid="61366f7628">
            <Reveal>
              <div className="flex items-center gap-ds-md" data-oid="2138364ee0">
                <span className="h-px w-10 bg-accent" data-oid="a9adaf4659" />
                <p className="type-label uppercase text-muted-foreground" data-oid="b4cbf3f128">Lo que hacemos</p>
              </div>
              <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,1.894rem_+_2.589vw,5rem)] text-foreground" data-oid="8546519a4d">Servicios que <em className="block bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="e0cb0a6eaf">venden.</em>
              </h2>
              <p className="mt-ds-lg max-w-[340px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="db49dcea62">Todo lo que necesitas para atraer, convertir y fidelizar clientes, en un solo equipo. Sin agencias sueltas ni excusas: objetivos claros y resultados que puedes medir.</p>
              <a href="#contacto" className="ds-button ds-button-primary mt-ds-xl min-h-[48px] px-ds-lg uppercase tracking-[0.18em]" data-oid="be2ca60720">Pide tu propuesta gratis</a>
            </Reveal>
          </div>
        </div>

        <div className="grid gap-px overflow-hidden rounded-xl border border-border bg-border md:grid-cols-2 lg:col-span-8" data-oid="d7a6cf21be">
          {services.map((s, index) => (
            <Reveal key={s.n} dir="scale" delay={(index % 2) * 0.12} className="bg-background">
              <article className="group relative h-full overflow-hidden bg-background p-ds-xl transition-colors duration-500 hover:bg-muted xl:p-ds-2xl" data-oid="38650b80df" data-oid-shared="true" data-oid-instance-targetable="true">
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-primary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" data-oid="b8f22de725" data-oid-shared="true" data-oid-instance-targetable="true" />
                <div className="flex items-start justify-between" data-oid="fdca2b51e0" data-oid-shared="true" data-oid-instance-targetable="true">
                  <s.icon className={`h-10 w-10 ${s.iconClass} transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110`} strokeWidth={1.2} data-oid="ed6647b1b0" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-classname-dynamic="true" />
                  <span className="type-label text-muted-foreground transition-colors group-hover:text-primary" data-oid="2048e94832" data-oid-shared="true" data-oid-instance-targetable="true">{s.n}</span>
                </div>
                <h3 className="mt-ds-xl type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="cb5be7099b" data-oid-shared="true" data-oid-instance-targetable="true">{s.title}</h3>
                <p className="mt-ds-md font-sans text-sm font-light leading-[1.8] text-muted-foreground" data-oid="f6fde2cd3e" data-oid-shared="true" data-oid-instance-targetable="true">{s.desc}</p>
                <ul className="mt-ds-lg flex flex-wrap gap-ds-xs" data-oid="55d6f50e0e" data-oid-shared="true" data-oid-instance-targetable="true">
                  {s.tags.map((t) => (
                    <li key={t} className="rounded-sm bg-secondary px-ds-sm py-ds-xs type-caption text-foreground/60 [.light_&]:text-foreground/85 transition-colors group-hover:bg-primary/15 group-hover:text-primary" data-oid="443ab0e3c1" data-oid-shared="true" data-oid-instance-targetable="true">{t}</li>
                  ))}
                </ul>
                <a href="#contacto" className="mt-ds-lg inline-flex items-center gap-ds-xs type-label uppercase text-primary transition-colors hover:text-accent" data-oid="1101cdcb1f" data-oid-shared="true" data-oid-instance-targetable="true">Lo quiero para mi marca →</a>
                <span className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-linear-to-r from-accent to-primary transition-transform duration-500 group-hover:scale-x-100" data-oid="fa800b21b8" data-oid-shared="true" data-oid-instance-targetable="true" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
