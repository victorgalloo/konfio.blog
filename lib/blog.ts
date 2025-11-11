export type BlogPost = {
  slug: string
  title: string
  date: string
  excerpt: string
  author: string
  coverImage?: string
  content: string[] // paragraphs
}

type WordPressPost = {
  id: number
  date: string
  slug: string
  title: { rendered: string }
  excerpt: { rendered: string }
  content?: { rendered: string }
  _embedded?: {
    author?: Array<{ name?: string }>
    'wp:featuredmedia'?: Array<{ source_url?: string }>
  }
}

// Local fallback posts to complement WordPress content and allow adding
// editorial pieces directly in the codebase.
const LOCAL_POSTS: BlogPost[] = [
  {
    slug: 'como-mejorar-flujo-de-efectivo-pyme-2025',
    title: 'Cómo mejorar el flujo de efectivo de tu PyME en 2025',
    date: '2025-10-20',
    excerpt:
      'Tácticas prácticas para acelerar cobros, controlar gastos y usar financiamiento de forma inteligente.',
    author: 'Equipo Konfío',
    coverImage: '/images/Portada-49-1024x576.png',
    content: [
      'El flujo de efectivo es la sangre de cualquier PyME. En 2025, con costos variables al alza y ciclos de pago más largos, anticiparte es clave para mantener operaciones sanas.',
      'Empieza por mapear entradas y salidas semanales. Identifica clientes que pagan tarde y ofrece incentivos por pronto pago. Automatiza recordatorios y centraliza tus métodos de cobro para reducir fricción.',
      'Negocia con proveedores plazos más flexibles y prioriza inventario de alta rotación. Evalúa opciones de financiamiento empresarial para cubrir brechas temporales sin descapitalizarte.',
      'La combinación de disciplina operativa y herramientas digitales te permitirá sostener crecimiento con control.',
    ],
  },
  {
    slug: 'guia-creditos-empresariales-mexico',
    title: 'Guía rápida de créditos empresariales en México',
    date: '2025-09-30',
    excerpt:
      'Tipos de crédito, cuándo conviene cada uno y cómo prepararte para aprobarlos.',
    author: 'Equipo Konfío',
    coverImage: '/images/playlist_asecom_f9702ff77d.jpg',
    content: [
      'No todos los créditos son iguales. Define el objetivo: capital de trabajo, compra de equipo o crecimiento. Para flujo de efectivo, un crédito revolvente o simple puede ser suficiente; para activos, uno con plazo mayor y tasa fija es más conveniente.',
      'Prepara tu expediente con estados financieros recientes, comprobantes de ingresos y historial fiscal en orden. Un expediente claro acelera la decisión y puede mejorar tus condiciones.',
      'Evalúa Costo Anual Total (CAT), plazos, comisiones y flexibilidad de pagos. El mejor crédito es el que acompaña tu ciclo de negocio sin asfixiar tu caja.',
    ],
  },
  {
    slug: 'facturacion-digital-y-cobros-rapidos',
    title: 'Facturación digital y cobros rápidos: gana tiempo y certidumbre',
    date: '2025-08-15',
    excerpt:
      'Buenas prácticas para emitir facturas sin fricción y reducir la morosidad en tu PyME.',
    author: 'Equipo Konfío',
    coverImage: '/images/Img_d072eeb956.png',
    content: [
      'Estandariza tu proceso de facturación: datos completos del cliente, órdenes de compra vinculadas y políticas claras de pago. Entre menos intercambios manuales, menos errores y retrasos.',
      'Ofrece métodos de pago digitales y enlaces de cobro para reducir fricción. Implementa recordatorios automatizados y define escalaciones antes de que el atraso crezca.',
      'Mide el Days Sales Outstanding (DSO) mes a mes. Pequeñas mejoras acumuladas tienen gran impacto en tu liquidez.',
    ],
  },
]

function mergeLocalAndWp(wp: BlogPost[]): BlogPost[] {
  const seen = new Set<string>()
  const merged: BlogPost[] = []
  for (const post of LOCAL_POSTS) {
    if (!seen.has(post.slug)) {
      seen.add(post.slug)
      merged.push(post)
    }
  }
  for (const post of wp) {
    if (!seen.has(post.slug)) {
      seen.add(post.slug)
      merged.push(post)
    }
  }
  merged.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return merged
}

function stripHtml(html: string): string {
  // Basic HTML tag stripper and entity decoder for text content
  const withoutTags = html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim()
  const text = withoutTags
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
  return text
}

function htmlToParagraphs(html?: string): string[] {
  if (!html) return []
  // Split by paragraph tags first; if no <p>, fall back to by double line breaks
  const pMatches = html
    .split(/<\/p>/i)
    .map((chunk) => chunk.replace(/<p[^>]*>/i, '').trim())
    .map((chunk) => stripHtml(chunk))
    .filter((p) => p.length > 0)
  if (pMatches.length > 0) return pMatches
  const fallback = stripHtml(html)
    .split(/\n{2,}/)
    .map((s) => s.trim())
    .filter((p) => p.length > 0)
  return fallback
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function fetchWordPressPosts(params: {
  perPage?: number
  page?: number
  slug?: string
  includeContent?: boolean
} = {}): Promise<WordPressPost[]> {
  const baseUrl = process.env.WORDPRESS_API_BASE_URL || 'https://konfio.mx/blog/wp-json/wp/v2/posts'
  const url = new URL(baseUrl)
  const perPage = params.perPage ?? 24
  url.searchParams.set('per_page', String(perPage))
  if (params.page && params.page > 0) {
    url.searchParams.set('page', String(params.page))
  }
  url.searchParams.set('_embed', '1')
  url.searchParams.set('status', 'publish')
  if (params.slug) {
    url.searchParams.set('slug', params.slug)
  }
  // Reduce payload for list views by excluding heavy content unless explicitly requested
  if (!params.includeContent) {
    url.searchParams.set('_fields', 'id,date,slug,title,excerpt,_embedded')
  }
  // Build headers (some WP instances require UA/Referer or Basic auth)
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/119.0 Safari/537.36 Next.js',
    Referer: 'https://konfio.mx',
  }
  const basicAuth =
    process.env.WORDPRESS_BASIC_AUTH ||
    (process.env.WORDPRESS_USERNAME &&
      process.env.WORDPRESS_PASSWORD &&
      Buffer.from(`${process.env.WORDPRESS_USERNAME}:${process.env.WORDPRESS_PASSWORD}`).toString('base64')) ||
    undefined
  if (basicAuth) {
    headers.Authorization = `Basic ${basicAuth}`
  }
  // Retry on network errors and 5xx responses, with per-attempt timeout
  const maxAttempts = 2
  const baseBackoffMs = 400
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController()
    const timeoutMs = 5000
    const timer = setTimeout(() => controller.abort(), timeoutMs)
    try {
      const res = await fetch(url.toString(), {
        // Revalidate hourly to keep content relatively fresh
        next: { revalidate: 3600 },
        headers,
        signal: controller.signal,
      })
      clearTimeout(timer)
      if (!res.ok) {
        // For 401/403, fail fast to surface auth issues
        if (res.status === 401 || res.status === 403) {
          let detail = ''
          try {
            detail = await res.text()
            if (detail.length > 300) detail = `${detail.slice(0, 300)}…`
          } catch {
            // ignore
          }
          throw new Error(`Error fetching posts: ${res.status} ${res.statusText}${detail ? ` — ${detail}` : ''}`)
        }
        // If 404 and querying by slug, treat as empty (post not found)
        if (res.status === 404) {
          return []
        }
        // Retry on 5xx and 429
        if ((res.status >= 500 && res.status <= 599) || res.status === 429) {
          if (attempt < maxAttempts) {
            await delay(baseBackoffMs * attempt)
            continue
          }
          // On last attempt, return empty to avoid blocking render
          return []
        }
        // Other 4xx errors: throw
        let detail = ''
        try {
          detail = await res.text()
          if (detail.length > 300) detail = `${detail.slice(0, 300)}…`
        } catch {
          // ignore
        }
        throw new Error(`Error fetching posts: ${res.status} ${res.statusText}${detail ? ` — ${detail}` : ''}`)
      }
      const data = (await res.json()) as WordPressPost[]
      return data
    } catch (err: unknown) {
      clearTimeout(timer)
      // AbortError or network error: retry
      const isAbort = typeof err === 'object' && err !== null && (err as any).name === 'AbortError'
      if (isAbort || err instanceof Error) {
        if (attempt < maxAttempts) {
          await delay(baseBackoffMs * attempt)
          continue
        }
        // Give up fast: return empty to avoid slow fallbacks and incorrect content
        return []
      }
      // Unknown error type, rethrow
      throw err
    }
  }
  // Should not reach here
  return []
}

function mapWpPostToBlogPost(wp: WordPressPost): BlogPost {
  const author =
    (wp._embedded?.author && wp._embedded.author[0]?.name) ||
    'Equipo Konfío'
  const coverImage =
    (wp._embedded?.['wp:featuredmedia'] &&
      wp._embedded['wp:featuredmedia'][0]?.source_url) ||
    undefined
  const title = stripHtml(wp.title?.rendered ?? '')
  const excerpt = stripHtml(wp.excerpt?.rendered ?? '')
  const contentParagraphs = htmlToParagraphs(wp.content?.rendered ?? '')
  return {
    slug: wp.slug,
    title,
    date: wp.date,
    excerpt,
    author,
    coverImage,
    content: contentParagraphs,
  }
}

export async function getFeaturedPosts(): Promise<BlogPost[]> {
  const wp = await fetchWordPressPosts({ perPage: 6, includeContent: false })
  const combined = mergeLocalAndWp(wp.map(mapWpPostToBlogPost))
  return combined.slice(0, 3)
}

export async function getAllPosts(options: { page?: number; perPage?: number } = {}): Promise<BlogPost[]> {
  const perPage = options.perPage ?? 12
  const page = options.page ?? 1
  // Fetch a buffer from WP, then merge with local and paginate client-side
  const wp = await fetchWordPressPosts({
    perPage: perPage * 2,
    page,
    includeContent: false,
  })
  const combined = mergeLocalAndWp(wp.map(mapWpPostToBlogPost))
  const start = (page - 1) * perPage
  const end = start + perPage
  return combined.slice(start, end)
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const local = LOCAL_POSTS.find((p) => p.slug === slug)
  if (local) return local
  const posts = await fetchWordPressPosts({ slug, perPage: 1, includeContent: true })
  const match = posts[0]
  return match ? mapWpPostToBlogPost(match) : undefined
}

export async function getAllSlugs(): Promise<string[]> {
  const wp = await fetchWordPressPosts({ perPage: 50, includeContent: false })
  const set = new Set<string>(LOCAL_POSTS.map((p) => p.slug))
  for (const p of wp) set.add(p.slug)
  return Array.from(set)
}

