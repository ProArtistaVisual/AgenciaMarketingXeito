export type Estado = "good" | "warn" | "bad"

export type FileInfo = {
  name: string
  kind: "tabular" | "text" | "binary"
  rows: number
  cols: number
  emptyPct: number
  dupPct: number
  words: number
}

export type Categoria = { nombre: string; estado: Estado; rating: string; puntos: number; observacion: string }
export type AuditResult = { score: number; resumen: string; categorias: Categoria[] }

const TEXT_EXT = [".csv", ".tsv", ".txt", ".json", ".md"]

export async function readFileInfo(file: File): Promise<FileInfo> {
  const lower = file.name.toLowerCase()
  const isText = TEXT_EXT.some((e) => lower.endsWith(e)) || file.type.startsWith("text/")
  if (!isText) {
    return { name: file.name, kind: "binary", rows: 0, cols: 0, emptyPct: 0, dupPct: 0, words: Math.round(file.size / 6) }
  }
  const text = (await file.text()).slice(0, 200_000)
  const lines = text.split(/\r?\n/).filter((l) => l.trim())
  const sep = [",", ";", "\t"].reduce((best, s) => ((lines[0]?.split(s).length ?? 0) > (lines[0]?.split(best).length ?? 0) ? s : best), ",")
  const cols = lines[0]?.split(sep).length ?? 0
  const words = text.split(/\s+/).filter(Boolean).length
  if (cols < 2 || lines.length < 2) {
    return { name: file.name, kind: "text", rows: lines.length, cols: 0, emptyPct: 0, dupPct: 0, words }
  }
  const body = lines.slice(1)
  let empty = 0
  let cells = 0
  body.forEach((l) => {
    const parts = l.split(sep)
    cells += cols
    for (let i = 0; i < cols; i++) if (!parts[i] || !parts[i].trim()) empty++
  })
  const unique = new Set(body.map((l) => l.trim().toLowerCase()))
  return {
    name: file.name,
    kind: "tabular",
    rows: body.length,
    cols,
    emptyPct: cells ? (empty / cells) * 100 : 0,
    dupPct: body.length ? ((body.length - unique.size) / body.length) * 100 : 0,
    words,
  }
}

const clamp = (n: number) => Math.max(5, Math.min(98, Math.round(n)))
const estadoDe = (p: number): Estado => (p >= 65 ? "good" : p >= 40 ? "warn" : "bad")

export function runAudit(input: { empresa: string; url: string; sector: string; desc: string; file: FileInfo | null }): AuditResult {
  const { empresa, url, sector, desc, file } = input
  const hasUrl = /\.[a-z]{2,}/i.test(url)
  const https = /^https:\/\//i.test(url)
  const descWords = desc.split(/\s+/).filter(Boolean).length

  const presencia = clamp(hasUrl ? 52 + (https ? 10 : 0) + (sector ? 8 : 0) + Math.min(descWords, 40) / 2 : 22 + (sector ? 8 : 0))
  const seo = clamp(hasUrl ? 38 + (https ? 12 : 0) + (descWords > 30 ? 12 : 4) : 18)
  const propuesta = clamp(20 + descWords * 1.4 + (sector ? 10 : 0) + (file?.kind === "text" ? Math.min(file.words / 40, 20) : 0))

  let datos = 30
  let datosObs = "No se adjuntó un dataset. Recomendamos centralizar ventas, clientes y métricas en un archivo estructurado."
  if (file?.kind === "tabular") {
    datos = clamp(92 - file.emptyPct * 1.6 - file.dupPct * 2.2 - (file.rows < 20 ? 15 : 0))
    datosObs = `${file.rows} registros y ${file.cols} columnas analizadas. ${file.emptyPct.toFixed(1)}% de celdas vacías y ${file.dupPct.toFixed(1)}% de filas duplicadas.`
  } else if (file?.kind === "text") {
    datos = clamp(45 + Math.min(file.words / 60, 25))
    datosObs = `Documento de ${file.words} palabras leído. Contiene información cualitativa; conviene complementarlo con métricas numéricas.`
  } else if (file) {
    datos = 48
    datosObs = `Archivo “${file.name}” recibido. Su formato requiere revisión manual de nuestro equipo para extraer métricas.`
  }

  const riesgos = clamp(100 - (100 - datos) * 0.7 - (hasUrl ? 0 : 25) - (https || !hasUrl ? 0 : 15))
  const base = (presencia + seo + propuesta + datos + riesgos) / 5
  const oportunidades = clamp(110 - base)

  const cats: Categoria[] = [
    { nombre: "Presencia Digital", puntos: presencia, rating: "", estado: "warn", observacion: hasUrl ? `El sitio ${url} existe como punto de contacto${https ? " con conexión segura" : ", pero sin HTTPS explícito"}. Falta reforzar coherencia entre canales.` : "No se detectó un sitio web. Sin él, la marca depende por completo de terceros para ser encontrada." },
    { nombre: "SEO & Web", puntos: seo, rating: "", estado: "warn", observacion: hasUrl ? "Hay base para posicionar. Prioridad: SEO técnico, velocidad de carga y contenidos por intención de búsqueda." : "Sin dominio propio no hay posicionamiento orgánico posible. Es la primera palanca a activar." },
    { nombre: "Propuesta de Valor", puntos: propuesta, rating: "", estado: "warn", observacion: descWords > 25 ? "La descripción comunica qué haces y para quién. Podemos convertirla en mensajes de campaña más directos." : "La propuesta de valor está poco desarrollada. Necesita claridad sobre público, problema y diferencial." },
    { nombre: "Calidad de Datos", puntos: datos, rating: "", estado: "warn", observacion: datosObs },
    { nombre: "Control de Riesgos", puntos: riesgos, rating: "", estado: "warn", observacion: riesgos >= 65 ? "Riesgos bajo control. Mantén respaldos y revisiones periódicas de tus registros." : "Se detectan riesgos: registros incompletos, dependencia de canales externos o falta de seguridad web." },
    { nombre: "Oportunidades", puntos: oportunidades, rating: "", estado: "warn", observacion: `Potencial de crecimiento ${oportunidades >= 65 ? "alto" : "moderado"} en ${sector || "tu sector"}: campañas segmentadas, automatización con IA y contenido de autoridad.` },
  ]
  const labels: Record<Estado, string> = { good: "Sólido", warn: "Requiere atención", bad: "Crítico" }
  cats.forEach((c) => {
    c.estado = estadoDe(c.puntos)
    c.rating = c.nombre === "Oportunidades" ? (c.puntos >= 65 ? "Potencial alto" : "Potencial medio") : labels[c.estado]
    if (c.nombre === "Oportunidades") c.estado = c.puntos >= 65 ? "good" : "warn"
  })
  const score = Math.round((presencia + seo + propuesta + datos + riesgos) / 5)
  const weakest = [...cats].slice(0, 5).sort((a, b) => a.puntos - b.puntos)[0]
  return {
    score,
    categorias: cats,
    resumen: `${empresa || file?.name || "Tu empresa"} obtiene ${score}/100 en este diagnóstico preliminar. El área más urgente es “${weakest.nombre}” (${weakest.puntos}/100). Con una auditoría completa te entregamos un plan priorizado con acciones y métricas.`,
  }
}
