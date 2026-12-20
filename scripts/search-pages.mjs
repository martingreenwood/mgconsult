import { reading } from '../src/content/reading'
import { industries, industryIndex } from '../src/content/industries'
import { caseStudies, recentProjectCards } from '../src/content/caseStudies'
import { specialisms } from '../src/content/specialisms'
import { optimiseImages } from './responsive-images.mjs'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { JSDOM } from 'jsdom'
import { baseUrl } from '../src/config/seo'

// Reuse the public route metadata without mounting the interactive app.
const dom = new JSDOM(await readFile('dist/index.html', 'utf8'), { url: baseUrl })
const { window } = dom
const { document, history, location } = window
Object.assign(globalThis, { window, document, history, location })
const { default: router } = await import('../src/router/index')
const pages = new Map()
for (const { path, meta } of router.getRoutes()) {
  if (meta.seo?.canonical && !meta.seo.robots) pages.set(path, meta.seo)
}

const api = process.env.VITE_CONTENT_API_BASE_URL || 'https://api.martingreenwood.com'
const collections = {}
const { normaliseDetails } = await import('../src/services/contentApi')
for (const collection of ['projects', 'insights']) {
  let cards
  const snapshot = 'scripts/' + collection + '.json'
  try {
    const response = await fetch(api + '/api/collections/' + collection + '/entries?limit=100', {
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error('CMS returned ' + response.status)
    const payload = await response.json()
    cards = normaliseDetails(payload, collection)
    if (!cards.length) throw new Error('Empty CMS response')
    if (process.env.REFRESH_SEARCH_SNAPSHOT) {
      await writeFile(snapshot, JSON.stringify(cards, null, 2) + '\n')
    }
  } catch (error) {
    if (process.env.REFRESH_SEARCH_SNAPSHOT) throw error
    console.warn('Using saved content for', collection, error.message)
    cards = JSON.parse(await readFile(snapshot, 'utf8'))
  }
  await optimiseImages(cards, api)
  collections[collection] = cards.map(({ content, ...card }) => card)
  for (const card of cards) {
    const path = new URL(card.url, baseUrl).pathname.replace(/\/$/, '')
    if (!new RegExp('^/' + collection + '/[a-z0-9-]+$').test(path) || pages.has(path)) {
      throw new Error('Invalid or duplicate CMS path: ' + path)
    }
    const label = collection === 'projects' ? 'Project' : 'Insight'
    pages.set(path, {
      title: card.title + ' | ' + label + ' | Martin Greenwood',
      description: card.intro,
      ogType: 'article',
      card,
    })
  }
}

const schema = document.querySelector('script[type="application/ld+json"]')
const graph = JSON.parse(schema.textContent)
const common = graph['@graph'].filter((item) => item['@type'] !== 'WebPage')
const template = graph['@graph'].find((item) => item['@type'] === 'WebPage')
const { createSSRApp } = await import('vue')
const { renderToString } = await import('vue/server-renderer')
const { createHead } = await import('@unhead/vue/server')
const { default: App } = await import('../src/App.vue')
const manifest = JSON.parse(await readFile('dist/.vite/manifest.json', 'utf8'))
const seed = document.createElement('script')
seed.type = 'application/json'
seed.id = 'page-data'
document.body.append(seed)
const root = document.getElementById('app')
window.scrollTo = () => {}
const encode = (value) => JSON.stringify(value).replaceAll('<', '\\u003c')

async function render(path, data) {
  await router.push(path)
  for (const tag of document.querySelectorAll('[data-route-preload]')) tag.remove()
  const view = router.currentRoute.value.matched.at(-1).components.default
  const source = view.__file?.split('/src/').at(-1)
  const seen = new Set(['index.html', ...manifest['index.html'].imports])
  function preload(key) {
    if (seen.has(key) || !manifest[key]) return
    seen.add(key)
    const link = document.createElement('link')
    link.rel = 'modulepreload'
    link.href = '/' + manifest[key].file
    link.dataset.routePreload = ''
    document.head.append(link)
    manifest[key].imports?.forEach(preload)
  }
  preload('src/' + source)
  seed.textContent = encode({ path, ...data })
  const app = createSSRApp(App)
  app.use(router).use(createHead())
  app.directive('reveal', {}).directive('image-reveal', {})
  root.innerHTML = await renderToString(app)
  for (const el of root.querySelectorAll('[data-v-inspector]'))
    el.removeAttribute('data-v-inspector')
  for (const image of root.querySelectorAll('img[src^="/src/"]')) {
    const key = image.getAttribute('src').slice(1).split('?')[0]
    if (manifest[key]) image.src = '/' + manifest[key].file
    else if (key.endsWith('.svg'))
      image.src = 'data:image/svg+xml;base64,' + (await readFile(key)).toString('base64')
    else throw new Error('Missing built asset ' + key)
  }
}

for (const [path, seo] of pages) {
  const data = {}
  if (path === '/') {
    data.projects = recentProjectCards(collections.projects)
    data.insights = collections.insights.slice(0, 3)
  } else if (path === '/projects') data.projects = collections.projects
  else if (path === '/insights') data.insights = collections.insights
  else if (seo.card) data[path.startsWith('/projects/') ? 'project' : 'insight'] = seo.card
  const industry = industries.find((item) => item.path === path)
  if (industry || path === industryIndex.path) {
    const slugs = industry?.projects ?? industries.map((item) => item.projects[0])
    data.projects = collections.projects.filter((item) =>
      slugs.some((slug) => item.url.endsWith('/projects/' + slug)),
    )
  }
  if (data.insight) {
    const article = reading.find((item) => item.path === path)
    const example = article?.project
    const relatedPaths = new Set(
      reading
        .filter((item) => item.services.some((service) => article?.services.includes(service)))
        .map((item) => item.path),
    )
    const relevance = (item) => Number(relatedPaths.has(new URL(item.url, baseUrl).pathname))
    data.projects = collections.projects.filter(
      (item) => new URL(item.url, baseUrl).pathname === example,
    )
    data.related = collections.insights
      .filter((item) => item.id !== data.insight.id)
      .sort((a, b) => relevance(b) - relevance(a))
      .slice(0, 2)
      .map(({ title, url }) => ({ title, url }))
  } else if (
    industry ||
    path.startsWith('/service/') ||
    specialisms.some((item) => '/' + item.slug === path)
  ) {
    const suggestions = reading.filter((item) => item.services.includes(path))
    data.related = collections.insights
      .filter((item) =>
        suggestions.some((link) => link.path === new URL(item.url, baseUrl).pathname),
      )
      .map(({ title, url }) => ({ title, url }))
  }
  if (data.project) {
    const focus = caseStudies[path.split('/').at(-1)]?.focus
    const score = (item) => {
      const slug = new URL(item.url, baseUrl).pathname.split('/').filter(Boolean).at(-1)
      const shared = item.projectTypes.filter((type) => data.project.projectTypes.includes(type))
      return (focus && caseStudies[slug]?.focus === focus ? 5 : 0) + shared.length
    }
    data.related = collections.projects
      .filter((item) => item.id !== data.project.id)
      .sort((a, b) => score(b) - score(a))
      .slice(0, 2)
      .map(({ title, url }) => ({ title, url }))
  }
  await render(path, data)
  const url = baseUrl + path
  document.title = seo.title
  document.querySelector('link[rel="canonical"]').href = url
  for (const tag of document.querySelectorAll('meta')) {
    const key = tag.name || tag.getAttribute('property')
    if (['og:title', 'twitter:title'].includes(key)) tag.content = seo.title
    if (['description', 'og:description', 'twitter:description'].includes(key))
      tag.content = seo.description
    if (key === 'og:url') tag.content = url
    if (key === 'og:type') tag.content = seo.ogType
  }
  const page = {
    ...template,
    '@id': url + '#webpage',
    url,
    name: seo.title,
    description: seo.description,
  }
  const nodes = [...common.filter((item) => path === '/' || item['@type'] !== 'Service'), page]
  if (path === '/about') {
    page['@type'] = ['WebPage', 'ProfilePage']
    page.mainEntity = { '@id': baseUrl + '/#person' }
  }
  if (path === industryIndex.path) {
    page.mainEntity = { '@id': url + '#industries' }
    nodes.push({
      ...page.mainEntity,
      '@type': 'ItemList',
      itemListElement: industries.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: baseUrl + item.path,
      })),
    })
  }
  if (path !== '/') {
    const crumbs = [{ name: 'Home', item: baseUrl + '/' }]
    if (industry) crumbs.push({ name: industryIndex.name, item: baseUrl + industryIndex.path })
    const parent = specialisms.find((item) => '/' + item.slug === path)?.parent
    if (parent) {
      const section = '/service/' + parent
      crumbs.push({ name: pages.get(section).title.split(' | ')[0], item: baseUrl + section })
    }
    if (seo.card) {
      const section = path.split('/')[1]
      crumbs.push({
        name: section === 'projects' ? 'Projects' : 'Insights',
        item: baseUrl + '/' + section,
      })
    }
    crumbs.push({ name: industry?.name ?? seo.card?.title ?? seo.title.split(' | ')[0], item: url })
    page.breadcrumb = { '@id': url + '#breadcrumbs' }
    nodes.push({
      '@type': 'BreadcrumbList',
      ...page.breadcrumb,
      itemListElement: crumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        ...crumb,
      })),
    })
  }
  if (root.querySelector('.service-hero') || seo.card) {
    page.mainEntity = { '@id': url + '#main' }
    const person = { '@id': baseUrl + '/#person' }
    const item = { ...page.mainEntity, url, description: seo.description }
    if (!seo.card) {
      nodes.push({
        ...item,
        '@type': 'Service',
        name: root.querySelector('h1').textContent.trim(),
        provider: person,
      })
    } else {
      const { title } = seo.card
      const image =
        seo.card.socialImage ?? (seo.card.image && new URL(seo.card.image, baseUrl).href)
      nodes.push({
        ...item,
        '@type': data.insight ? 'BlogPosting' : 'CreativeWork',
        name: title,
        headline: title,
        image,
        author: person,
        ...(data.insight && {
          datePublished: data.insight.publishedAt,
          dateModified: data.insight.modifiedAt,
          inLanguage: 'en-GB',
          publisher: { '@id': baseUrl + '/#organization' },
        }),
        mainEntityOfPage: { '@id': page['@id'] },
      })
      if (image) {
        page.primaryImageOfPage = { '@type': 'ImageObject', url: image }
      }
    }
  }
  for (const tag of document.querySelectorAll(
    'meta[property="og:image"], meta[name="twitter:image"]',
  )) {
    tag.content = page.primaryImageOfPage.url
  }
  for (const dimension of ['width', 'height']) {
    document.querySelector('meta[property="og:image:' + dimension + '"]').content = seo.card?.image
      ? seo.card[dimension === 'width' ? 'imageWidth' : 'imageHeight']
      : template.primaryImageOfPage[dimension]
  }
  schema.textContent = encode({ ...graph, '@graph': nodes })
  const file = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, dom.serialize())
}
// Build unlisted pages for direct visits without adding them to the sitemap.
schema.remove()
for (const tag of document.querySelectorAll(
  'meta[property], meta[name^="twitter:"], meta[name="description"]',
))
  tag.remove()
for (const path of ['/showcase', '/contact/received']) {
  await render(path, {})
  document.title = router.currentRoute.value.meta.seo.title
  document.querySelector('meta[name="robots"]').content = 'noindex'
  document.querySelector('link[rel="canonical"]').href = baseUrl + path
  const file = 'dist' + path + '.html'
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, dom.serialize())
}

// A standalone error response must stay a 404 even for a missing CMS slug.
document.title = 'Page not found | Martin Greenwood'
document.querySelector('meta[name="robots"]').content = 'noindex, follow'
for (const tag of document.querySelectorAll(
  'script, link[rel="canonical"], link[rel="modulepreload"], meta[property], meta[name^="twitter:"], meta[name="description"]',
))
  tag.remove()
root.innerHTML =
  '<main class="section"><p class="eyebrow">404</p><h1>Page not found</h1><p>This page has moved or is no longer available.</p><a class="button button--dark" href="/">Back to home</a> <a class="button button--line" href="/projects">View projects</a></main>'
await writeFile('dist/404.html', dom.serialize())

const entries = [...pages.keys()].map((path) => '  <url><loc>' + baseUrl + path + '</loc></url>')
await writeFile(
  'dist/sitemap.xml',
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
    '',
  ].join('\n'),
)
const guide = [
  '# Martin Greenwood',
  '',
  '> Martin Greenwood is an independent UK technical consultant working on Laravel applications, CMS websites, booking systems and API integrations.',
]
function section(heading, paths) {
  guide.push('', '## ' + heading, '')
  for (const path of paths) {
    const seo = pages.get(path)
    if (!seo) continue
    const label = seo.card?.title ?? seo.title.split(' | ')[0]
    guide.push(
      '- [' +
        label.replaceAll(']', '\\]') +
        '](' +
        baseUrl +
        path +
        ') ' +
        seo.description.replace(/\s+/g, ' ').trim(),
    )
  }
}
section('About and enquiries', ['/', '/about', '/contact', '/book-a-call', '/privacy'])
section(
  'Services',
  [...pages.keys()].filter((path) => path.startsWith('/service/')),
)
section(
  'Specialist support',
  specialisms.map((item) => '/' + item.slug),
)
section('Industries', [industryIndex.path, ...industries.map((item) => item.path)])
section('Selected projects', [
  '/projects',
  '/projects/hiddenwell-barons-eden',
  '/projects/pride-of-brittan-hotels',
  '/projects/visit-kendal',
  '/projects/choom-scheduling',
])
section('Writing', [
  '/insights',
  ...[...pages.keys()].filter((path) => path.startsWith('/insights/')).slice(0, 10),
])
await writeFile('dist/llms.txt', guide.join('\n') + '\n')
console.log('Pre-rendered', pages.size, 'pages')
