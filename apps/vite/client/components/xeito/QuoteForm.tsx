import { useState } from "react"
import type { FormEvent } from "react"
import { Check, Copy, Send } from "lucide-react"

const EMAIL = "julio.cesarochoa@yahoo.com.co"

type Errors = Partial<Record<"nombre" | "correo" | "servicio" | "mensaje", string>>

export function QuoteForm() {
  const [nombre, setNombre] = useState("")
  const [empresa, setEmpresa] = useState("")
  const [correo, setCorreo] = useState("")
  const [servicio, setServicio] = useState("")
  const [mensaje, setMensaje] = useState("")
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<"idle" | "sent">("idle")
  const [copied, setCopied] = useState(false)

  const body = () =>
    `Nombre: ${nombre}\nEmpresa: ${empresa || "—"}\nCorreo: ${correo}\nServicio de interés: ${servicio}\n\nMensaje:\n${mensaje}`

  const validate = () => {
    const next: Errors = {}
    if (nombre.trim().length < 2) next.nombre = "Escribe tu nombre."
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo.trim())) next.correo = "Escribe un correo válido."
    if (!servicio) next.servicio = "Elige un servicio."
    if (mensaje.trim().length < 10) next.mensaje = "Cuéntanos un poco más (mínimo 10 caracteres)."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!validate()) {
      const first = event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']")
      first?.focus()
      return
    }
    const subject = `Solicitud de presupuesto — ${servicio}${empresa ? ` · ${empresa}` : ""}`
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body())}`
    setStatus("sent")
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(body())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-xl border border-border bg-card/80 p-ds-xl text-left shadow-[0_30px_80px_rgba(0,0,0,0.25)] backdrop-blur-xl" aria-labelledby="quote-title" data-oid="c963dcbfa3" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <h3 id="quote-title" className="type-heading text-[length:clamp(1.5rem,1.379rem_+_0.518vw,2rem)] text-foreground" data-oid="7ac49e7c25">Pide tu presupuesto</h3>
      <p className="mt-ds-xs font-sans text-sm font-light text-muted-foreground" data-oid="99fa54ccf4">Los campos con * son obligatorios.</p>

      <div className="mt-ds-lg grid gap-ds-md md:grid-cols-2" data-oid="002d9d50be">
        <div className="ds-field" data-oid="855ef4cb3b" data-oid-text-editable="false" data-oid-text-source="element:label|element:input|expression:89c37dacb9fa">
          <label htmlFor="q-nombre" className="ds-field-label" data-oid="3c06a4dfdb">Nombre *</label>
          <input id="q-nombre" name="nombre" autoComplete="name" className="ds-input" value={nombre} onChange={(e) => setNombre(e.target.value)} aria-invalid={!!errors.nombre} aria-describedby={errors.nombre ? "q-nombre-err" : undefined} placeholder="Tu nombre" data-oid="4402d37029" />
          {errors.nombre && <p id="q-nombre-err" className="font-sans text-xs text-destructive" data-oid="874d2c3a39">{errors.nombre}</p>}
        </div>
        <div className="ds-field" data-oid="1ca14336c5">
          <label htmlFor="q-empresa" className="ds-field-label" data-oid="bf67e72fe1">Empresa</label>
          <input id="q-empresa" name="empresa" autoComplete="organization" className="ds-input" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Nombre de tu empresa" data-oid="9ad30a8259" />
        </div>
        <div className="ds-field" data-oid="8cffad48f2" data-oid-text-editable="false" data-oid-text-source="element:label|element:input|expression:c798205e7b09">
          <label htmlFor="q-correo" className="ds-field-label" data-oid="751ca92fba">Correo *</label>
          <input id="q-correo" name="correo" type="email" autoComplete="email" className="ds-input" value={correo} onChange={(e) => setCorreo(e.target.value)} aria-invalid={!!errors.correo} aria-describedby={errors.correo ? "q-correo-err" : undefined} placeholder="tu@empresa.com" data-oid="d81c0ffa5a" />
          {errors.correo && <p id="q-correo-err" className="font-sans text-xs text-destructive" data-oid="618281176f">{errors.correo}</p>}
        </div>
        <div className="ds-field" data-oid="f2806319b5" data-oid-text-editable="false" data-oid-text-source="element:label|element:select|expression:293cdef423ff">
          <label htmlFor="q-servicio" className="ds-field-label" data-oid="af4a4a1f63">Servicio de interés *</label>
          <select id="q-servicio" name="servicio" className="ds-input" value={servicio} onChange={(e) => setServicio(e.target.value)} aria-invalid={!!errors.servicio} aria-describedby={errors.servicio ? "q-servicio-err" : undefined} data-oid="617ac567e6">
            <option value="" data-oid="96c46777db">Selecciona un servicio</option>
            <option value="Diseño de marca con IA" data-oid="958b650d9e">Diseño de marca con IA</option>
            <option value="Publicidad que vende" data-oid="f1ff0eb973">Publicidad en Meta, Google y TikTok</option>
            <option value="Media Buyer" data-oid="f4afd3365a">Media Buyer: más ROI</option>
            <option value="Webs que convierten" data-oid="8f3b100057">Webs que convierten</option>
            <option value="SEO" data-oid="6a8c4e6136">SEO y posicionamiento</option>
            <option value="Auditoría digital gratuita" data-oid="8bc7e51fe0">Auditoría digital gratuita</option>
            <option value="Cursos y formación" data-oid="b3025922db">Cursos y formación</option>
            <option value="Otro / varios servicios" data-oid="08c177aadd">Otro / varios servicios</option>
          </select>
          {errors.servicio && <p id="q-servicio-err" className="font-sans text-xs text-destructive" data-oid="c4f0f55dcc">{errors.servicio}</p>}
        </div>
        <div className="ds-field md:col-span-2" data-oid="cc519ef2ba" data-oid-text-editable="false" data-oid-text-source="element:label|element:textarea|expression:6981a322e65a">
          <label htmlFor="q-mensaje" className="ds-field-label" data-oid="76b6d5ba1c">Mensaje *</label>
          <textarea id="q-mensaje" name="mensaje" rows={5} className="ds-input resize-none" value={mensaje} onChange={(e) => setMensaje(e.target.value)} aria-invalid={!!errors.mensaje} aria-describedby={errors.mensaje ? "q-mensaje-err" : undefined} placeholder="Cuéntanos tu proyecto, objetivos, plazos y presupuesto aproximado." data-oid="932241f6d2" />
          {errors.mensaje && <p id="q-mensaje-err" className="font-sans text-xs text-destructive" data-oid="d15cee0532">{errors.mensaje}</p>}
        </div>
      </div>

      <div className="mt-ds-lg flex flex-wrap items-center gap-ds-md" data-oid="0947cab9a0">
        <button type="submit" className="ds-button ds-button-primary group min-h-[52px] px-ds-xl uppercase tracking-[0.18em]" data-oid="930fcd304d">
          Enviar solicitud
          <Send className="h-4 w-4 transition-transform group-hover:translate-x-1" data-oid="5f86b21814" />
        </button>
        <p className="font-sans text-xs text-muted-foreground" data-oid="c22a5fd10a">Se abrirá tu app de correo con el mensaje listo.</p>
      </div>

      <div aria-live="polite" data-oid="8db006ce0e">
        {status === "sent" && (
          <div className="mt-ds-lg flex flex-wrap items-center gap-ds-md rounded-lg border border-accent/40 bg-accent/10 p-ds-md" data-oid="432c43b09a">
            <p className="flex-1 font-sans text-sm text-foreground" data-oid="f2b260274f" data-oid-text-editable="false" data-oid-text-source="text|expression:564269323e6a|text">¿No se abrió tu correo? Copia el mensaje y envíalo a {EMAIL} o por WhatsApp.</p>
            <button type="button" onClick={copy} className="ds-button ds-button-secondary min-h-[40px] px-ds-md uppercase tracking-[0.18em]" data-oid="72ca4bc4ad" data-oid-text-editable="false" data-oid-text-source="expression:91a48c3dbbca|expression:c86733f8f5c1">
              {copied ? <Check className="h-4 w-4 text-accent" data-oid="4eacf63eaa" /> : <Copy className="h-4 w-4" data-oid="a96b355b83" />}
              {copied ? "Copiado" : "Copiar mensaje"}
            </button>
          </div>
        )}
      </div>
    </form>
  )
}
