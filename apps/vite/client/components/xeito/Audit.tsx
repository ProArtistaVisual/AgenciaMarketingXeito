import { useEffect, useRef, useState } from "react"
import type { DragEvent } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight, FileCheck2, ScanSearch, UploadCloud } from "lucide-react"
import { Reveal } from "./Reveal"
import { readFileInfo, runAudit } from "./audit-engine"
import type { AuditResult, FileInfo } from "./audit-engine"

const LOAD_MSGS = ["Leyendo datos del archivo...", "Analizando estructura...", "Evaluando indicadores clave...", "Detectando inconsistencias...", "Generando diagnóstico..."]

export function Audit() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<FileInfo | null>(null)
  const [fileMsg, setFileMsg] = useState("")
  const [over, setOver] = useState(false)
  const [empresa, setEmpresa] = useState("")
  const [url, setUrl] = useState("")
  const [sector, setSector] = useState("")
  const [desc, setDesc] = useState("")
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle")
  const [msgIdx, setMsgIdx] = useState(0)
  const [result, setResult] = useState<AuditResult | null>(null)
  const [error, setError] = useState("")

  useEffect(() => {
    if (status !== "loading") return
    const iv = setInterval(() => setMsgIdx((i) => (i + 1) % LOAD_MSGS.length), 600)
    return () => clearInterval(iv)
  }, [status])

  const onFile = async (f?: File) => {
    if (!f) return
    setFileMsg(`Leyendo ${f.name}...`)
    try {
      const info = await readFileInfo(f)
      setFile(info)
      setFileMsg(info.kind === "tabular" ? `${f.name} — ${info.rows} registros detectados` : `${f.name} listo para analizar`)
    } catch {
      setFile(null)
      setFileMsg(`No se pudo leer ${f.name}`)
    }
  }

  const onDrop = (e: DragEvent<HTMLButtonElement>) => {
    e.preventDefault()
    setOver(false)
    onFile(e.dataTransfer.files[0])
  }

  const analyze = () => {
    if (!file && !empresa.trim() && !desc.trim()) {
      setError("Sube un archivo o escribe el nombre de tu empresa para continuar.")
      return
    }
    setError("")
    setStatus("loading")
    setMsgIdx(0)
    window.setTimeout(() => {
      setResult(runAudit({ empresa: empresa.trim(), url: url.trim(), sector: sector.trim(), desc: desc.trim(), file }))
      setStatus("done")
    }, 3000)
  }

  return (
    <section id="auditoria" className="relative overflow-hidden bg-card px-ds-xl py-ds-3xl lg:px-ds-2xl" data-oid="f16fa76dbf" data-oid-component-root="true" data-oid-callsite-deletable="true" data-oid-callsite-single="true">
      <div className="pointer-events-none absolute right-[-10%] top-[10%] h-[600px] w-[600px] rounded-full bg-primary/10 blur-[160px]" data-oid="fd0e546485" />
      <div className="relative mx-auto max-w-[1720px]" data-oid="be9828b5b1">
        <Reveal>
          <div className="flex items-center gap-ds-md" data-oid="ac9f10c2dc">
            <span className="h-px w-10 bg-accent" data-oid="17d06f5dc4" />
            <p className="type-label uppercase text-muted-foreground" data-oid="f7e66b7339">Auditoría digital con IA</p>
          </div>
          <h2 className="mt-ds-lg max-w-[1000px] type-heading text-[length:clamp(2.375rem,1.8rem_+_2.46vw,4.75rem)] text-foreground" data-oid="b21852493e">
            Descubre el estado real de tu <em className="bg-linear-to-r from-primary to-accent bg-clip-text text-transparent" data-oid="7fb3991ef4">presencia digital.</em>
          </h2>
          <p className="mt-ds-md max-w-[600px] font-sans text-base font-light leading-[1.8] text-muted-foreground" data-oid="bdb14549a4">Sube tu brief, dataset o archivo de la empresa. Analizamos los datos en tu navegador y te entregamos un diagnóstico preliminar con valoraciones por área.</p>
        </Reveal>

        <div className="mt-ds-2xl grid items-start gap-ds-2xl lg:grid-cols-2" data-oid="c90af977f4">
          <Reveal dir="left">
            <button
              type="button"
              data-over={over}
              onClick={() => inputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault()
                setOver(true)
              }}
              onDragLeave={() => setOver(false)}
              onDrop={onDrop}
              className="group flex w-full flex-col items-center rounded-xl border-[1.5px] border-dashed border-border bg-background/50 p-ds-xl text-center transition-all hover:border-accent hover:bg-accent/5 data-[over=true]:border-accent data-[over=true]:bg-accent/5" data-oid="dd6b6258d9" data-oid-text-editable="false"
            >
              <UploadCloud className="h-12 w-12 text-foreground/30 transition-colors group-hover:text-accent" strokeWidth={1.2} data-oid="bc1b9e8e45" />
              <span className="mt-ds-md type-heading text-[26px] text-foreground" data-oid="a5cf1ce499">Sube tu brief o dataset</span>
              <span className="mt-ds-sm max-w-[380px] font-sans text-sm font-light leading-[1.7] text-muted-foreground" data-oid="d9b54db0dc">Arrastra o haz clic. Acepta CSV, TXT, PDF, DOCX, JPG — los archivos de texto y tablas se leen y analizan directamente.</span>
              {fileMsg && (
                <span className="mt-ds-md flex items-center gap-ds-xs font-sans text-sm font-medium text-accent" data-oid="a92c231107" data-oid-text-editable="false"><FileCheck2 className="h-4 w-4" data-oid="7faa1f52d2" />{fileMsg}</span>
              )}
              <span className="mt-ds-md type-caption uppercase text-muted-foreground" data-oid="dbb2f46411">CSV · TXT · PDF · DOCX · JPG · PNG</span>
            </button>
            <input ref={inputRef} type="file" className="hidden" accept=".csv,.txt,.pdf,.docx,.doc,.jpg,.jpeg,.png,.tsv,.json" onChange={(e) => onFile(e.target.files?.[0])} data-oid="c3bbc52745" />

            <div className="my-ds-lg flex items-center gap-ds-md" data-oid="dcb74273b7">
              <span className="h-px flex-1 bg-border" data-oid="30482ec819" />
              <p className="type-caption uppercase text-muted-foreground" data-oid="6d9ced8a6d">o describe tu empresa manualmente</p>
              <span className="h-px flex-1 bg-border" data-oid="176504903b" />
            </div>

            <div className="grid gap-ds-md md:grid-cols-2" data-oid="42cc5d8aeb">
              <div className="ds-field" data-oid="7a3d992c4a">
                <label htmlFor="a-empresa" className="ds-field-label" data-oid="5e1b4ea715">Empresa</label>
                <input id="a-empresa" className="ds-input" value={empresa} onChange={(e) => setEmpresa(e.target.value)} placeholder="Nombre de la empresa" data-oid="06f6634c22" />
              </div>
              <div className="ds-field" data-oid="865b00a5be">
                <label htmlFor="a-url" className="ds-field-label" data-oid="6a4e1dccd1">Sitio web</label>
                <input id="a-url" className="ds-input" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://miempresa.com" data-oid="28b3689a73" />
              </div>
              <div className="ds-field md:col-span-2" data-oid="c33fabbe7e">
                <label htmlFor="a-sector" className="ds-field-label" data-oid="9dc000920b">Sector o industria</label>
                <input id="a-sector" className="ds-input" value={sector} onChange={(e) => setSector(e.target.value)} placeholder="Ej: retail, salud, educación" data-oid="ef5ec5ca31" />
              </div>
              <div className="ds-field md:col-span-2" data-oid="d47f566b28">
                <label htmlFor="a-desc" className="ds-field-label" data-oid="63b428912e">Descripción</label>
                <textarea id="a-desc" rows={4} className="ds-input resize-none" value={desc} onChange={(e) => setDesc(e.target.value)} placeholder="Describe tu empresa, producto o servicio y mercado objetivo..." data-oid="f1924baa71" />
              </div>
            </div>
            {error && <p className="mt-ds-md font-sans text-sm text-destructive" data-oid="ee1cb08fd4">{error}</p>}
            <button type="button" onClick={analyze} disabled={status === "loading"} className="ds-button ds-button-primary group mt-ds-lg min-h-[52px] w-full uppercase tracking-[0.18em]" data-oid="31e3bd5b4e">
              Analizar ahora
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" data-oid="5d3b07878a" />
            </button>
          </Reveal>

          <Reveal dir="right">
            <div className="min-h-[600px] rounded-xl border border-border bg-background/60 p-ds-xl backdrop-blur" data-oid="127b38953b">
              <AnimatePresence mode="wait">
                {status === "idle" && (
                  <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-[520px] flex-col items-center justify-center gap-ds-md text-center" data-oid="9d181d3ae3">
                    <ScanSearch className="h-14 w-14 text-foreground/15" strokeWidth={1} data-oid="e66e998e5f" />
                    <p className="max-w-[260px] font-sans text-sm font-light leading-[1.7] text-muted-foreground" data-oid="3ba437ff2b">Sube un archivo o completa el formulario para obtener tu diagnóstico digital.</p>
                  </motion.div>
                )}
                {status === "loading" && (
                  <motion.div key="load" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex min-h-[520px] flex-col items-center justify-center gap-ds-lg" data-oid="6ef00bda16">
                    <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.9, repeat: Infinity, ease: "linear" }} className="h-12 w-12 rounded-full border-2 border-border border-t-accent shadow-[0_0_18px_color-mix(in_srgb,var(--accent)_40%,transparent)]" data-oid="94e12d4527" />
                    <p className="font-sans text-sm font-light text-muted-foreground" data-oid="c152a1a63f">{LOAD_MSGS[msgIdx]}</p>
                  </motion.div>
                )}
                {status === "done" && result && (
                  <motion.div key="res" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-ds-md" data-oid="5a46f5d961">
                    <div className="flex items-center justify-between border-b border-border pb-ds-md" data-oid="2afda10a4d">
                      <div data-oid="bb8b5be99d">
                        <p className="type-caption uppercase text-muted-foreground" data-oid="8bb358c376">Diagnóstico preliminar</p>
                        <h3 className="type-heading text-[30px] text-foreground" data-oid="646227af31">{empresa || file?.name || "Análisis completado"}</h3>
                      </div>
                      <div className="text-right" data-oid="f5fb463ff0">
                        <p className="type-display bg-linear-to-r from-accent to-primary bg-clip-text text-[56px] text-transparent" data-oid="87a985c60a">{result.score}</p>
                        <p className="type-caption uppercase text-muted-foreground" data-oid="ca561cffb5">Score digital / 100</p>
                      </div>
                    </div>
                    <ul className="flex flex-col gap-ds-sm" data-oid="d4c02e4391">
                      {result.categorias.map((c, index) => (
                        <motion.li
                          key={c.nombre}
                          data-estado={c.estado}
                          initial={{ opacity: 0, x: 24 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.08 }}
                          className="group rounded-lg border-l-[3px] border-l-primary bg-secondary/40 px-ds-lg py-ds-md data-[estado=good]:border-l-accent data-[estado=warn]:border-l-warning" data-oid="ee13f8da7d" data-oid-shared="true" data-oid-instance-targetable="true"
                        >
                          <div className="flex items-center justify-between gap-ds-md" data-oid="b99f8018d3" data-oid-shared="true" data-oid-instance-targetable="true">
                            <span className="type-caption uppercase text-foreground/60 [.light_&]:text-foreground/85" data-oid="8ce8457d8c" data-oid-shared="true" data-oid-instance-targetable="true">{c.nombre}</span>
                            <span className="rounded-sm bg-primary/15 px-ds-sm py-[2px] font-sans text-xs font-medium text-primary group-data-[estado=good]:bg-accent/15 group-data-[estado=good]:text-accent group-data-[estado=warn]:bg-warning/15 group-data-[estado=warn]:text-warning" data-oid="412cb1b777" data-oid-shared="true" data-oid-instance-targetable="true" data-oid-text-editable="false" data-oid-text-source="expression:79c1a8151010|text|expression:fca4a9c51179|text">{c.rating} · {c.puntos}/100</span>
                          </div>
                          <p className="mt-ds-xs font-sans text-sm font-light leading-[1.6] text-muted-foreground" data-oid="f1ac82e839" data-oid-shared="true" data-oid-instance-targetable="true">{c.observacion}</p>
                          <div className="mt-ds-sm h-[2px] overflow-hidden rounded-full bg-border" data-oid="90eea6b4c0" data-oid-shared="true" data-oid-instance-targetable="true">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${c.puntos}%` }} transition={{ duration: 1.3, delay: 0.2 + index * 0.08 }} className="h-full bg-primary group-data-[estado=good]:bg-accent group-data-[estado=warn]:bg-warning" data-oid="8c4e4a64ce" data-oid-shared="true" data-oid-instance-targetable="true" />
                          </div>
                        </motion.li>
                      ))}
                    </ul>
                    <p className="rounded-lg border-l-[3px] border-l-primary/50 bg-primary/5 px-ds-lg py-ds-md font-sans text-sm font-light leading-[1.7] text-foreground/70" data-oid="c1530c0d30">{result.resumen}</p>
                    <a href="#contacto" className="ds-button ds-button-primary min-h-[48px] uppercase tracking-[0.18em]" data-oid="3a216f5792">Quiero la auditoría completa</a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
