export type ContentCard = {
  id: string
  title: string
  intro: string
  url: string
  image?: string
  socialImage?: string
  imageSrcset?: string
  imageWidth?: number
  imageHeight?: number
  eyebrow?: string
  projectTypes?: string[]
}

export type ProjectDetail = ContentCard & {
  content?: string
  date?: string
  websiteUrl?: string
}

export type InsightDetail = ContentCard & {
  publishedAt?: string
  modifiedAt?: string
  modifiedDate?: string
  content?: string
  date?: string
}

type StatamicContentValue =
  | string
  | null
  | undefined
  | {
      html?: string | null
      raw?: StatamicContentValue
      text?: string | null
      value?: StatamicContentValue
    }
  | StatamicContentValue[]

type StatamicEntry = {
  id?: string
  slug?: string
  title?: string
  url?: string
  permalink?: string
  excerpt?: string
  intro?: string
  summary?: string
  body?: StatamicContentValue
  content?: StatamicContentValue
  markdown?: StatamicContentValue
  project_content?: StatamicContentValue
  date?: string
  updated_at?: string
  website_url?: string | null
  feature_image?: StatamicAsset
  feature_iamge?: StatamicAsset
  featured_image?: StatamicAsset
  featureImage?: StatamicAsset
  hero_image?: StatamicAsset
  image?: StatamicAsset
  project_type?: StatamicTaxonomyTerm | StatamicTaxonomyTerm[]
}

type StatamicTaxonomyTerm =
  | string
  | {
      title?: string
      label?: string
      slug?: string
      handle?: string
      value?: string
      data?: StatamicTaxonomyTerm
    }

type StatamicAsset =
  | string
  | string[]
  | {
      url?: string
      permalink?: string
      path?: string
      src?: string
      data?: StatamicAsset
    }
  | Array<{
      url?: string
      permalink?: string
      path?: string
      src?: string
      data?: StatamicAsset
    }>

const apiBase = (import.meta.env.VITE_CONTENT_API_BASE_URL as string | undefined)
  ?? (import.meta.env.DEV && !import.meta.env.SSR ? '/content-api' : 'https://api.martingreenwood.com')

const endpoints = {
  projects: '/api/collections/projects/entries',
  insights: '/api/collections/insights/entries',
}

const toAbsoluteUrl = (value?: string) => {
  if (!value) return undefined
  if (value.startsWith('http')) return value
  return `${apiBase}${value.startsWith('/') ? value : `/${value}`}`
}

const assetUrl = (asset?: StatamicAsset): string | undefined => {
  if (!asset) return undefined

  if (typeof asset === 'string') return toAbsoluteUrl(asset)

  if (Array.isArray(asset)) {
    const firstAsset = asset[0]
    return typeof firstAsset === 'string'
      ? toAbsoluteUrl(firstAsset)
      : assetUrl(firstAsset)
  }

  return toAbsoluteUrl(asset.url ?? asset.permalink ?? asset.path ?? asset.src) ?? assetUrl(asset.data)
}

const versionedAssetUrl = (url: string | undefined, updatedAt?: string) => {
  if (!url || !updatedAt) return url

  const version = Date.parse(updatedAt)
  if (Number.isNaN(version)) return url

  return `${url}${url.includes('?') ? '&' : '?'}v=${version}`
}

const imageUrl = (entry: StatamicEntry) => {
  const url = (
    assetUrl(entry.feature_image)
    ?? assetUrl(entry.feature_iamge)
    ?? assetUrl(entry.featured_image)
    ?? assetUrl(entry.featureImage)
    ?? assetUrl(entry.hero_image)
    ?? assetUrl(entry.image)
  )

  return versionedAssetUrl(url, entry.updated_at)
}

const responsiveProjectImage = (entry: StatamicEntry) => {
  if (entry.slug !== 'choom-invoicing') return undefined

  const version = Date.parse(entry.updated_at ?? '')
  const suffix = Number.isNaN(version) ? '' : `?v=${version}`

  return {
    src: `/assets/projects/choominv-800.webp${suffix}`,
    srcset: [
      `/assets/projects/choominv-480.webp${suffix} 480w`,
      `/assets/projects/choominv-800.webp${suffix} 800w`,
      `/assets/projects/choominv-1200.webp${suffix} 1200w`,
    ].join(', '),
    width: 800,
    height: 450,
  }
}

const formatDate = (value?: string) => {
  if (!value) return undefined

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
    year: 'numeric',
  }).format(date)
}

const timestamp = (value?: string) => {
  if (!value) return 0

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 0 : date.getTime()
}

const formatTaxonomyLabel = (value?: string) => {
  if (!value) return undefined

  return value
    .replace(/^project_type::/, '')
    .replace(/[-_]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
}

const taxonomyLabel = (term?: StatamicTaxonomyTerm): string | undefined => {
  if (!term) return undefined

  if (typeof term === 'string') return formatTaxonomyLabel(term)

  return (
    term.title
    ?? term.label
    ?? formatTaxonomyLabel(term.value ?? term.slug ?? term.handle)
    ?? taxonomyLabel(term.data)
  )
}

const taxonomyLabels = (terms?: StatamicTaxonomyTerm | StatamicTaxonomyTerm[]) => {
  const list = Array.isArray(terms) ? terms : terms ? [terms] : []

  return Array.from(
    new Set(
      list
        .map((term) => taxonomyLabel(term))
        .filter((label): label is string => Boolean(label)),
    ),
  )
}

const normaliseUrl = (value?: string | null) => {
  if (!value) return undefined
  if (value.startsWith('http')) return value
  return `https://${value}`
}

const contentValue = (value?: StatamicContentValue): string | undefined => {
  if (!value) return undefined

  if (typeof value === 'string') return value

  if (Array.isArray(value)) {
    return value
      .map((item) => contentValue(item))
      .filter((item): item is string => Boolean(item))
      .join('\n\n') || undefined
  }

  return (
    value.html
    ?? contentValue(value.value)
    ?? contentValue(value.raw)
    ?? value.text
    ?? undefined
  )
}

const missingIntros: Record<string, string> = {
  'how-to-plan-a-laravel-booking-integration':
    'What to check before connecting Laravel to a booking engine, including temporary holds, payment timeouts and duplicate reservations.',
  'how-much-does-a-hotel-website-cost':
    'Compare two worked hotel website budgets and see how booking integrations, content migration and ongoing support affect the total.',
  'why-spa-bookings-fall-through-at-checkout':
    'Test your spa checkout for party pricing, treatment availability, vouchers and lost selections using a realistic booking for two.',
  'one-of-the-best-uses-of-ai-right-now-isnt-building-websites-its-planning-them':
    'How to use AI to plan a website, explore requirements and ask better questions before development starts.',
  'ai-doesnt-replace-disco-very-it-makes-discovery-better':
    'How AI can support digital discovery and help project teams get more from conversations with clients.',
  'the-biggest-ai-mistake-developers-are-making':
    'Martin Greenwood looks at a common mistake developers make with AI and how to rethink its role in software development.',
  'the-elms-hotel': 'Explore Martin Greenwood’s website project for The Elms Hotel, part of his portfolio of hospitality and hotel websites.',
}

const normaliseEntry = (
  entry: StatamicEntry,
  collection: 'projects' | 'insights',
  index = 0,
): ContentCard => {
  const slug = entry.slug ?? entry.id ?? `${collection}-${index}`
  const projectTypes = collection === 'projects' ? taxonomyLabels(entry.project_type) : []
  const responsiveImage = collection === 'projects' ? responsiveProjectImage(entry) : undefined
  const image = responsiveImage?.src ?? imageUrl(entry)
  const intro = (entry.excerpt ?? entry.intro ?? entry.summary)?.replace(/^A a /, 'A ')

  return {
    id: entry.id ?? slug,
    title: entry.title?.replace('Disco very', 'Discovery') ?? 'Untitled',
    intro: slug === 'choom-invoicing' && intro?.includes('ticketing')
      ? 'A Laravel invoicing platform for small teams to manage estimates, payments and client records in one workspace.'
      : intro ?? missingIntros[slug] ?? (
        collection === 'projects'
          ? 'Selected project from the MG archive.'
          : 'A practical note from the MG journal.'
      ),
    url: entry.url ?? entry.permalink ?? `/${collection}/${slug}`,
    image,
    imageSrcset: responsiveImage?.srcset,
    imageWidth: responsiveImage?.width ?? (image ? 1600 : undefined),
    imageHeight: responsiveImage?.height ?? (image ? 900 : undefined),
    eyebrow: collection === 'projects' ? (projectTypes[0] ?? 'Project') : formatDate(entry.date),
    projectTypes,
  }
}

const normaliseProjectDetail = (entry: StatamicEntry, index = 0): ProjectDetail => {
  return {
    ...normaliseEntry(entry, 'projects', index),
    content: (
      contentValue(entry.content)
      ?? contentValue(entry.markdown)
      ?? contentValue(entry.body)
      ?? contentValue(entry.project_content)
    ),
    date: formatDate(entry.date ?? entry.updated_at),
    websiteUrl: normaliseUrl(entry.website_url),
  }
}

const isoDay = (value?: string) => {
  if (!value || !Number.isFinite(Date.parse(value))) return undefined
  return new Date(value).toISOString().slice(0, 10)
}

const normaliseInsightDetail = (entry: StatamicEntry, index = 0): InsightDetail => {
  const publishedAt = isoDay(entry.date)
  const modified = isoDay(entry.updated_at)
  const modifiedAt = publishedAt && modified && modified > publishedAt ? modified : undefined
  return {
    ...normaliseEntry(entry, 'insights', index),
    content: (
      contentValue(entry.content)
      ?? contentValue(entry.markdown)
      ?? contentValue(entry.body)
    ),
    publishedAt,
    modifiedAt,
    date: formatDate(publishedAt),
    modifiedDate: formatDate(modifiedAt),
  }
}

const sortedEntries = (payload: unknown, collection: 'projects' | 'insights'): StatamicEntry[] => {
  const data = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as { data?: unknown[] })?.data)
      ? (payload as { data: unknown[] }).data
      : []

  const entries = [...(data as StatamicEntry[])].sort((first, second) => {
    if (collection === 'insights') return timestamp(second.date) - timestamp(first.date)

    const firstEntry = first as StatamicEntry
    const secondEntry = second as StatamicEntry

    return (
      timestamp(secondEntry.date ?? secondEntry.updated_at)
      - timestamp(firstEntry.date ?? firstEntry.updated_at)
    )
  })

  return entries
}

export const normaliseDetails = (payload: unknown, collection: 'projects' | 'insights') =>
  sortedEntries(payload, collection).map(collection === 'projects' ? normaliseProjectDetail : normaliseInsightDetail)

const normaliseEntries = (payload: unknown, collection: 'projects' | 'insights'): ContentCard[] =>
  sortedEntries(payload, collection).map((item, index) => normaliseEntry(item, collection, index))

export const fetchContentCards = async (collection: 'projects' | 'insights', limit = 3): Promise<ContentCard[]> => {
  const response = await fetch(`${apiBase}${endpoints[collection]}?limit=${collection === 'insights' ? 100 : limit}`)

  if (!response.ok) {
    throw new Error(`Unable to load ${collection}`)
  }

  const payload = await response.json()
  return normaliseEntries(payload, collection).slice(0, limit)
}

export const fetchProject = async (slug: string): Promise<ProjectDetail | undefined> => {
  const response = await fetch(`${apiBase}${endpoints.projects}?limit=100`)

  if (!response.ok) {
    throw new Error('Unable to load project')
  }

  const payload = await response.json()
  const data = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as { data?: unknown[] })?.data)
      ? (payload as { data: unknown[] }).data
      : []

  const entryIndex = data.findIndex((item) => {
    const entry = item as StatamicEntry
    return entry.slug === slug || entry.id === slug || entry.url?.endsWith(`/projects/${slug}`)
  })

  if (entryIndex === -1) return undefined

  return normaliseProjectDetail(data[entryIndex] as StatamicEntry, entryIndex)
}

export const fetchInsight = async (slug: string): Promise<InsightDetail | undefined> => {
  const response = await fetch(`${apiBase}${endpoints.insights}?limit=100`)

  if (!response.ok) {
    throw new Error('Unable to load insight')
  }

  const payload = await response.json()
  const data = Array.isArray(payload)
    ? payload
    : Array.isArray((payload as { data?: unknown[] })?.data)
      ? (payload as { data: unknown[] }).data
      : []

  const entryIndex = data.findIndex((item) => {
    const entry = item as StatamicEntry
    return entry.slug === slug || entry.id === slug || entry.url?.endsWith(`/insights/${slug}`)
  })

  if (entryIndex === -1) return undefined

  return normaliseInsightDetail(data[entryIndex] as StatamicEntry, entryIndex)
}
