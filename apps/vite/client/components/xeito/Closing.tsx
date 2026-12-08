import { useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { ArrowRight, ArrowUpRight, Camera, Instagram, Linkedin, Mail, MessageCircle, Palette } from "lucide-react"
import { Reveal } from "./Reveal"
import { QuoteForm } from "./QuoteForm"

const EMAIL = "julio.cesarochoa@yahoo.com.co"
const WHATSAPP = "https://wa.me/message/BEUBCYZWE5UBF1"

export function Closing() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const bgX = useTransform(scrollYProgress, [0, 1], ["15%", "-25%"])

  return (
    <>
      {/* testimonial */}
      <section className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="90800628c2">
        <p className="pointer-events-none absolute left-1/2 top-[-4rem] -translate-x-1/2 select-none type-display text-[360px] text-primary/5" aria-hidden="true" data-oid="b011fdcc49">“</p>
        <Reveal className="relative mx-auto max-w-[1100px] text-center">
          <p className="type-label uppercase text-muted-foreground" data-oid="d4d26dbfa0">Lo que dicen nuestros clientes</p>
          <blockquote className="mt-ds-xl type-heading text-[length:clamp(1.625rem,1.291rem_+_1.424vw,3rem)] italic leading-[1.3] text-foreground/85 [.light_&]:text-foreground" data-oid="ce37c03cd1">“Xeito no es solo una agencia — es el equipo que le dio coherencia y dirección a toda nuestra estrategia digital. Los resultados hablan solos.”</blockquote>
          <span className="mx-auto mt-ds-xl block h-px w-10 bg-accent shadow-[0_0_10px_var(--accent)]" data-oid="c1757e26ba" />
          <p className="mt-ds-lg type-label uppercase text-muted-foreground" data-oid="704eee9d72"><strong className="font-medium text-foreground" data-oid="77d220d20a">María González</strong> · CEO, Grupo Innova Colombia</p>
        </Reveal>
      </section>

      {/* social */}
      <section className="bg-card px-ds-xl py-ds-2xl lg:px-ds-2xl" data-oid="de07f4cf20">
        <div className="mx-auto flex max-w-[1720px] flex-col items-start justify-between gap-ds-xl lg:flex-row lg:items-center" data-oid="0cb965a480">
          <Reveal>
            <p className="type-label uppercase text-muted-foreground" data-oid="89434b0ca8">Síguenos y conéctate</p>
            <h2 className="mt-ds-sm type-heading text-[length:clamp(2rem,1.818rem_+_0.777vw,2.75rem)] text-foreground" data-oid="c13db9a4e0">Estamos en <em className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="2b8849dbed">todas partes.</em></h2>
          </Reveal>
          <Reveal delay={0.15} className="flex flex-wrap gap-ds-sm">
            <a href="https://www.instagram.com/jcmunoz.o/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-warning hover:text-warning" data-oid="5f4b57ee73"><Instagram className="h-4 w-4" data-oid="4fff287d0c" />Instagram</a>
            <a href="https://www.linkedin.com/in/jcmunozo/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary" data-oid="87495671a8"><Linkedin className="h-4 w-4" data-oid="8797389351" />LinkedIn</a>
            <a href="https://www.behance.net/Professionale" target="_blank" rel="noopener noreferrer" className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary" data-oid="33c439791e"><Palette className="h-4 w-4" data-oid="574810aebc" />Behance</a>
            <a href="https://www.flickr.com/photos/jcessare/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-warning hover:text-warning" data-oid="cb250ce010"><Camera className="h-4 w-4" data-oid="c642b918ac" />Flickr</a>
            <a href={`mailto:${EMAIL}`} className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent" data-oid="d4f19570e5"><Mail className="h-4 w-4" data-oid="ff10435685" />Email</a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent" data-oid="1285fb74cb"><MessageCircle className="h-4 w-4" data-oid="72b91cdb71" />WhatsApp</a>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section id="contacto" ref={ref} className="relative overflow-hidden bg-background px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="bcdfd53e12">
        <motion.div style={{ x: bgX }} className="pointer-events-none absolute inset-y-0 left-0 flex items-center whitespace-nowrap" data-oid="18e2ae4b4d" data-oid-style-dynamic="x">
          <p className="type-display text-[340px] italic text-accent/[0.04]" aria-hidden="true" data-oid="3752874275">Xeito · Xeito · Xeito</p>
        </motion.div>
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[160px]" data-oid="60bc86f89a" />
        <Reveal className="relative mx-auto max-w-[1000px] text-center">
          <h2 className="type-display text-[length:clamp(3.25rem,2.097rem_+_4.92vw,8rem)] text-foreground" data-oid="0e6051bc39">
            ¿Tu marca tiene <em className="bg-linear-to-r from-accent to-primary bg-clip-text text-transparent" data-oid="f7744a0cd1">xeito?</em>
          </h2>
          <p className="mx-auto mt-ds-xl max-w-[520px] font-sans text-[length:clamp(1rem,0.969rem_+_0.129vw,1.125rem)] font-light leading-[1.8] text-foreground/60 [.light_&]:text-foreground/85" data-oid="b12fe4f259">Cuéntanos tu proyecto. En 24 horas te respondemos con un diagnóstico inicial gratuito y un plan de acción claro.</p>
          <div className="mt-ds-xl flex flex-wrap justify-center gap-ds-md" data-oid="0894f896a7">
            <a href={`mailto:${EMAIL}`} className="ds-button ds-button-primary group min-h-[56px] px-ds-xl uppercase tracking-[0.18em] shadow-[0_10px_40px_color-mix(in_srgb,var(--primary)_40%,transparent)]" data-oid="0e0d3d3f50">
              Escribirnos ahora
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" data-oid="b85c84e6c7" />
            </a>
            <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="ds-button ds-button-secondary min-h-[56px] px-ds-xl uppercase tracking-[0.18em]" data-oid="0bc3a28375">
              WhatsApp
              <ArrowUpRight className="h-4 w-4" data-oid="726e8c689a" />
            </a>
          </div>
          <p className="mt-ds-xl type-caption uppercase text-muted-foreground" data-oid="0e32a35824">Primera consulta siempre gratuita · Sin compromisos</p>
          <p className="mt-ds-sm font-sans text-sm text-muted-foreground" data-oid="1e2d191b90">O escríbenos a <a href={`mailto:${EMAIL}`} className="border-b border-border text-foreground/70 [.light_&]:text-foreground/90 transition-colors hover:border-primary hover:text-primary" data-oid="4180b832c8">{EMAIL}</a></p>
        </Reveal>

        <div className="relative mx-auto mt-ds-2xl grid max-w-[1280px] items-start gap-ds-2xl lg:grid-cols-12" data-oid="ea407e8bc2">
          <Reveal dir="left" className="lg:col-span-5">
            <div className="flex items-center gap-ds-md" data-oid="aac29ba987">
              <span className="h-px w-10 bg-accent" data-oid="a83657189d" />
              <p className="type-label uppercase text-muted-foreground" data-oid="59f6ba572a">Presupuesto sin compromiso</p>
            </div>
            <h3 className="mt-ds-lg type-heading text-[length:clamp(2rem,1.818rem_+_0.777vw,2.75rem)] text-foreground" data-oid="182df5a0fd">Cuéntanos qué necesitas.</h3>
            <p className="mt-ds-md max-w-[440px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="30e3b87963">Completa el formulario y recibe en 24 horas una propuesta con alcance, tiempos y presupuesto a la medida de tu marca.</p>
            <ol className="mt-ds-xl space-y-ds-md font-sans text-sm font-light text-muted-foreground" data-oid="cf8bd3e916">
              <li className="flex gap-ds-md" data-oid="08dacd9276"><span className="font-medium text-primary" data-oid="2c0bd93cdf">01.</span>Revisamos tu solicitud y tu presencia digital actual.</li>
              <li className="flex gap-ds-md" data-oid="469f8f0836"><span className="font-medium text-primary" data-oid="a4cff21198">02.</span>Te enviamos un diagnóstico inicial gratuito.</li>
              <li className="flex gap-ds-md" data-oid="ccda10db33"><span className="font-medium text-primary" data-oid="7ae5e583a3">03.</span>Acordamos una llamada para afinar la propuesta.</li>
            </ol>
            <div className="mt-ds-xl flex flex-wrap gap-ds-sm" data-oid="fb740db7d7">
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent" data-oid="a16f71cdfb"><Mail className="h-4 w-4" data-oid="c05addb15a" />Correo</a>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className="flex items-center gap-ds-sm rounded-xl border border-border bg-background px-ds-lg py-ds-md font-sans text-sm text-foreground/70 [.light_&]:text-foreground/90 transition-all duration-300 hover:-translate-y-1 hover:border-accent hover:text-accent" data-oid="5aec607b6b"><MessageCircle className="h-4 w-4" data-oid="e7a5755f9a" />WhatsApp</a>
            </div>
          </Reveal>
          <Reveal dir="right" delay={0.1} className="lg:col-span-7">
            <QuoteForm />
          </Reveal>
        </div>
      </section>

      <footer className="border-t border-border bg-background px-ds-xl py-ds-xl lg:px-ds-2xl" data-oid="e8a6aacaa3">
        <div className="mx-auto flex max-w-[1720px] flex-col items-center justify-between gap-ds-lg md:flex-row" data-oid="2a93e626ff">
          <p className="type-heading text-[24px] italic text-foreground/50 [.light_&]:text-foreground/85" data-oid="72f159d456">Xeito<span className="text-accent" data-oid="a035edd053">.</span></p>
          <p className="font-sans text-xs text-muted-foreground" data-oid="c5a66de42d">© 2026 Xeito Agencia Digital · Diseño con maña</p>
          <ul className="flex flex-wrap gap-ds-lg" data-oid="875075ab8e">
            <li data-oid="f2f69b894e"><a href="https://www.instagram.com/jcmunoz.o/" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary" data-oid="3d8391dc12">Instagram</a></li>
            <li data-oid="4966359446"><a href="https://www.linkedin.com/in/jcmunozo/" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary" data-oid="f7585029c7">LinkedIn</a></li>
            <li data-oid="330145f5a8"><a href="https://www.behance.net/Professionale" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary" data-oid="b77b4744e4">Behance</a></li>
            <li data-oid="e52e51bb2f"><a href="https://www.flickr.com/photos/jcessare/" target="_blank" rel="noopener noreferrer" className="font-sans text-xs text-muted-foreground transition-colors hover:text-primary" data-oid="2e1f4c71cc">Flickr</a></li>
          </ul>
        </div>
      </footer>
    </>
  )
}
