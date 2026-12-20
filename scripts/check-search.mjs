import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { JSDOM } from 'jsdom'

function checkTheme(document, path) {
  for (const mode of ['light', 'dark']) {
    assert(document.head.querySelector(`meta[name="theme-color"][media="(prefers-color-scheme: ${mode})"]`), path)
  }
}

const sitemap = new JSDOM(readFileSync('dist/sitemap.xml', 'utf8'), { contentType: 'text/xml' })
const receipt = new JSDOM(readFileSync('dist/contact/received.html', 'utf8')).window.document
assert.equal(receipt.querySelector('main h1').textContent, 'Message received.')
assert.equal(receipt.querySelector('meta[name="robots"]').content, 'noindex')
assert(!sitemap.window.document.documentElement.textContent.includes('/contact/received'))
const titles = new Set()
const descriptions = new Set()
const locations = [...sitemap.window.document.querySelectorAll('loc')]
const paths = new Set(locations.map((loc) => new URL(loc.textContent).pathname))
assert.equal(paths.size, locations.length)
for (const loc of locations) {
  const url = loc.textContent
  const path = new URL(url).pathname
  const file = path === '/' ? 'dist/index.html' : 'dist' + path + '.html'
  const { document } = new JSDOM(readFileSync(file, 'utf8')).window
  assert.equal(document.querySelectorAll('link[rel="canonical"]').length, 1)
  assert.equal(document.querySelector('link[rel="canonical"]').href, url)
  assert.equal(document.querySelector('meta[property="og:url"]').content, url)
  checkTheme(document, path)
  const graph = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent)
  const node = (type) => graph['@graph'].find((item) => [item['@type']].flat().includes(type))
  assert.equal(node('WebPage').url, url)
  assert.equal(document.querySelectorAll('main h1').length, 1, path)
  assert(document.querySelector('main').textContent.trim().length > 100, path)
  assert.equal(JSON.parse(document.getElementById('page-data').textContent).path, path)
  assert(!document.querySelector('[data-v-inspector], img[src^="/src/"]'), path)
  if (path !== '/') assert.equal(node('BreadcrumbList').itemListElement.at(-1).item, url)
  if (document.querySelector('.service-hero')) assert.equal(node('Service').url, url)
  assert(document.querySelector('link[data-route-preload]'), path)
  for (const image of document.querySelectorAll('img[src^="/assets/cms/"], img[src^="/images/service-concepts/"]')) {
    assert(image.sizes && image.srcset, path)
    for (const candidate of image.srcset.split(',')) {
      const file = candidate.trim().split(' ')[0]
      assert(existsSync('dist' + file), file)
    }
  }
  if (path.startsWith('/insights/')) assert.equal(node('BlogPosting').url, url)
  if (path.startsWith('/projects/')) assert.equal(node('CreativeWork').url, url)
  for (const link of document.querySelectorAll('a[href^="/"]')) {
    const target = new URL(link.getAttribute('href'), url).pathname
    if (!target.includes('.')) assert(paths.has(target), path + ' links to ' + target)
  }
  for (const slug of ['statamic-developer', 'website-rescue', 'api-integration-consultant']) {
    assert.equal(document.querySelectorAll(`footer nav a[href="/${slug}"]`).length, 1, path)
  }
  if (path.startsWith('/projects/')) {
    const related = [...document.querySelectorAll('.project-links a')].map((a) =>
      a.getAttribute('href'),
    )
    assert.equal(
      new Set(related).size,
      Math.min(2, [...paths].filter((p) => p.startsWith('/projects/')).length - 1),
    )
    assert(!related.includes(path))
  }
  if (path.startsWith('/projects/') || document.querySelector('.service-hero')) {
    assert(document.querySelector('.final-cta a[href^="/contact?topic="]'), path)
  }
  for (const menu of ['.site-nav', '#mobile-nav']) {
    const booking = document.querySelector(`${menu} a[href="/book-a-call"]`)
    assert.equal(booking?.textContent.trim(), 'Book a call', path)
    assert.equal(
      booking.getAttribute('aria-current'),
      path === '/book-a-call' ? 'page' : null,
      path,
    )
  }
  for (const target of [...paths].filter((item) => item.startsWith('/industries'))) {
    for (const menu of ['#industries-menu', '#mobile-nav', 'footer nav']) {
      assert(document.querySelector(`${menu} a[href="${target}"]`), path + ' missing ' + target)
    }
  }
  if (path === '/industries') {
    const count = [...paths].filter((item) => item.startsWith('/industries/')).length
    assert.equal(node('ItemList').itemListElement.length, count)
    assert.equal(document.querySelectorAll('.industry-card').length, count)
  }
  if (path.startsWith('/industries/')) {
    assert.equal(node('BreadcrumbList').itemListElement[1].item, new URL('/industries', url).href)
    assert.equal(document.querySelectorAll('.faq-question').length, 3)
    assert(document.querySelector('.industry-card[href^="/projects/"]'), path)
  }
  if (path === '/about') assert.equal(node('ProfilePage').mainEntity['@id'], node('Person')['@id'])
  if (path.startsWith('/insights/')) {
    const article = node('BlogPosting')
    assert.equal(article.author['@id'], node('Person')['@id'])
    assert.equal(document.querySelector('a[rel="author"]').getAttribute('href'), '/about')
    assert.equal(document.querySelector('time')?.dateTime, article.datePublished)
    if (article.dateModified)
      assert.equal(document.querySelectorAll('time')[1].dateTime, article.dateModified)
    const links = document.querySelectorAll('[aria-label="Related insights"] a')
    assert.equal(
      links.length,
      Math.min(2, [...paths].filter((item) => item.startsWith('/insights/')).length - 1),
    )
    for (const link of links)
      assert.notEqual(new URL(link.getAttribute('href'), url).pathname, path)
  }
  const description = document.querySelector('meta[name="description"]').content
  assert(document.title && !titles.has(document.title), url)
  assert(description && !descriptions.has(description), url)
  titles.add(document.title)
  descriptions.add(description)
}
const errorPage = new JSDOM(readFileSync('dist/404.html', 'utf8')).window.document
checkTheme(errorPage, '/404.html')
assert.match(errorPage.querySelector('meta[name="robots"]').content, /noindex/)
assert(!errorPage.querySelector('link[rel="canonical"]'))
const guide = readFileSync('dist/llms.txt', 'utf8')
for (const [, target] of guide.matchAll(/\]\((https:[^)]+)\)/g))
  assert(paths.has(new URL(target).pathname), target)
assert(titles.size > 0)
console.log('Verified', titles.size, 'pages')
