import { useRef, useState } from "react"
import { ImageOff } from "lucide-react"
import { motion, useScroll, useTransform } from "framer-motion"
import { assetPath } from "../../lib/assetPath"
import { Reveal } from "./Reveal"

const TEAM_IMG = assetPath("mercury-stock/adobe-stock-408070730-893ac53ac21a.jpg")

export function About() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const imgY = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"])
  const cardY = useTransform(scrollYProgress, [0, 1], [120, -120])
  const wordX = useTransform(scrollYProgress, [0, 1], ["10%", "-30%"])
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section id="nosotros" ref={ref} className="relative overflow-hidden bg-linear-to-b from-background to-card px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="06053c0be9" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <motion.div style={{ x: wordX }} className="pointer-events-none absolute left-0 top-ds-2xl select-none whitespace-nowrap" data-oid="467846125e" data-oid-style-dynamic="x">
        <p className="type-display text-[220px] italic text-foreground/[0.03]" aria-hidden="true" data-oid="727d54ca38">forma · habilidad · destreza</p>
      </motion.div>

      <div className="relative mx-auto grid max-w-[1720px] items-center gap-ds-2xl lg:grid-cols-12" data-oid="33bec63067">
        <Reveal dir="left" className="lg:col-span-5">
          <div className="flex items-center gap-ds-md" data-oid="b63fa312db">
            <span className="h-px w-10 bg-accent" data-oid="db2d92eb90" />
            <p className="type-label uppercase text-muted-foreground" data-oid="95029b1b3e">Nuestra filosofía</p>
          </div>
          <h2 className="mt-ds-lg type-heading text-[length:clamp(2.5rem,1.954rem_+_2.33vw,4.75rem)] text-foreground" data-oid="aed4aa9887">
            Hacemos las cosas <em className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="a61ff7ec3c">con maña.</em>
          </h2>
          <p className="mt-ds-xl max-w-[520px] font-sans text-base font-light leading-[1.85] text-foreground/60 [.light_&]:text-foreground/85" data-oid="0451dff308">En Xeito creemos que el trabajo digital bien hecho no es solo técnico — es un arte. Tomamos el significado de nuestra palabra: <strong className="font-medium text-foreground" data-oid="5bfb3f7e43">forma, habilidad y destreza</strong> en cada pixel, cada campaña, cada línea de código.</p>
          <p className="mt-ds-lg max-w-[520px] font-sans text-base font-light leading-[1.85] text-foreground/60 [.light_&]:text-foreground/85" data-oid="4573b52c4b">Con más de <strong className="font-medium text-foreground" data-oid="25066f98ac">200 proyectos ejecutados</strong> y <strong className="font-medium text-foreground" data-oid="8a2edb01d1">35 empresas acompañadas</strong>, sabemos que los resultados extraordinarios nacen de unir estrategia sólida con creatividad sin límites.</p>
          <p className="mt-ds-lg max-w-[520px] font-sans text-base font-light leading-[1.85] text-foreground/60 [.light_&]:text-foreground/85" data-oid="1f9bd308aa">No somos una agencia más. Somos el equipo que hace que tu marca <strong className="font-medium text-accent" data-oid="b138c2ff13">tenga xeito</strong> — que vaya al punto, que haga sentido, que llegue a tiempo.</p>
        </Reveal>

        <div className="relative lg:col-span-7 lg:pl-ds-2xl" data-oid="7e53d7d936">
          <Reveal dir="right">
            <div className="relative ml-auto h-[640px] w-full max-w-[820px] overflow-hidden rounded-xl bg-muted group" data-failed={imgFailed} data-oid="766e4c840d">
              <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_25%_20%,color-mix(in_srgb,var(--primary)_35%,transparent),transparent_60%),radial-gradient(ellipse_at_80%_85%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_55%),linear-gradient(135deg,var(--card),var(--muted))]" data-oid="2242620e5b" />
              <div className="absolute inset-0 z-10 hidden flex-col items-center justify-center gap-ds-sm px-ds-xl text-center group-data-[failed=true]:flex" data-oid="54c4eeba33">
                <ImageOff aria-hidden="true" className="h-8 w-8 text-primary" strokeWidth={1.4} data-oid="d9fb500f94" />
                <p className="type-label uppercase text-foreground" data-oid="6cccbbb159">Imagen no disponible</p>
                <p className="max-w-[360px] font-sans text-sm font-light text-muted-foreground" data-oid="0a8e1dce55">Equipo creativo de Xeito trabajando de noche en el estudio</p>
              </div>
              <motion.img
                style={{ y: imgY }}
                src={TEAM_IMG}
                alt="Equipo creativo de Xeito trabajando de noche en el estudio"
                loading="lazy"
                decoding="async"
                fetchPriority="low"
                width={1024}
                height={683}
                sizes="(min-width: 1024px) 820px, 100vw"
                className="absolute inset-x-0 top-[-12%] h-[124%] w-full object-cover opacity-80 grayscale-[30%]"
                onError={(event) => {
                  event.currentTarget.hidden = true
                  setImgFailed(true)
                }} data-oid="f8a325a04f" data-oid-style-dynamic="y"
              />
              <div className="pointer-events-none absolute inset-0 bg-linear-to-tr from-background via-background/30 to-primary/20" data-oid="cb9b3eb488" />
            </div>
          </Reveal>

          <motion.div style={{ y: cardY }} className="relative z-10 -mt-[260px] max-w-[460px] lg:-ml-ds-xl" data-oid="e0029267e0" data-oid-style-dynamic="y">
            <div className="relative overflow-hidden rounded-lg border border-border bg-card/90 p-ds-xl shadow-[0_30px_80px_rgba(0,0,0,0.6)] backdrop-blur-xl" data-oid="a804ab821a">
              <p className="pointer-events-none absolute -top-ds-xl left-ds-md type-display text-[180px] text-primary/10" aria-hidden="true" data-oid="a939d5c079">“</p>
              <h3 className="relative type-heading text-[length:clamp(2.25rem,2.006rem_+_1.036vw,3.25rem)] italic text-foreground" data-oid="b817390f4a">xeito</h3>
              <p className="relative mt-ds-xs type-label uppercase text-warning" data-oid="b5112a8077">Del gallego · Sustantivo masculino</p>
              <ol className="relative mt-ds-lg divide-y divide-border font-sans text-sm font-light text-foreground/60 [.light_&]:text-foreground/85" data-oid="05307e899a">
                <li className="flex gap-ds-md py-ds-sm" data-oid="8fad1d9d41"><span className="font-medium text-primary" data-oid="d96bc0c447">01.</span>Modo, manera o forma de hacer algo con estilo.</li>
                <li className="flex gap-ds-md py-ds-sm" data-oid="5e0c1d6ab1"><span className="font-medium text-primary" data-oid="f2241d876d">02.</span>Habilidad y destreza para ejecutar con elegancia.</li>
                <li className="flex gap-ds-md py-ds-sm" data-oid="0d709a3d83"><span className="font-medium text-primary" data-oid="70070f0b58">03.</span>Ajuste perfecto · lo que viene a propósito.</li>
                <li className="flex gap-ds-md py-ds-sm" data-oid="630a4e09f8"><span className="font-medium text-primary" data-oid="4c528ec588">04.</span>Red de pesca tradicional gallega para sardina.</li>
              </ol>
              <p className="relative mt-ds-lg border-t border-border pt-ds-md font-sans text-sm italic text-muted-foreground" data-oid="b09ddb2b23">“Con xeito” — hacer algo con cuidado, maña y estilo.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
