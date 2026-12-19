import { createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import sharp from 'sharp'

const output = 'dist/assets/cms'
const cache = 'node_modules/.cache/cms-images'

async function optimise(card, origin) {
  if (!card.image || card.imageSrcset) return
  const url = new URL(card.image, origin)
  if (url.origin !== origin || !url.pathname.startsWith('/assets/')) return
  const key = createHash('sha256').update(url.href).digest('hex')
  let input
  if (url.searchParams.has('v')) input = await readFile(cache + '/' + key).catch(() => null)
  if (!input) {
    const res = await fetch(url, { signal: AbortSignal.timeout(15000), redirect: 'error' })
    if (!res.ok) throw new Error('Image HTTP ' + res.status)
    input = Buffer.from(await res.arrayBuffer())
    if (url.searchParams.has('v')) await writeFile(cache + '/' + key, input)
  }
  const variants = []
  for (const width of [480, 800, 1440]) {
    const { data, info } = await sharp(input)
      .autoOrient()
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 80 })
      .toBuffer({ resolveWithObject: true })
    const hash = createHash('sha256').update(data).digest('hex').slice(0, 16)
    const filename = hash + '.webp'
    await writeFile(output + '/' + filename, data)
    variants.push({ src: '/assets/cms/' + filename, width: info.width, height: info.height })
    if (info.width < width) break
  }
  const main = variants[1] ?? variants[0]
  card.socialImage = url.href
  card.image = main.src
  card.imageWidth = main.width
  card.imageHeight = main.height
  card.imageSrcset = variants.map((item) => item.src + ' ' + item.width + 'w').join(', ')
}

export async function optimiseImages(cards, api) {
  await mkdir(output, { recursive: true })
  await mkdir(cache, { recursive: true })
  const origin = new URL(api).origin
  for (let i = 0; i < cards.length; i += 3) {
    await Promise.all(
      cards.slice(i, i + 3).map((card) =>
        optimise(card, origin).catch((error) => {
          console.warn('Keeping original image for', card.url, error.message)
        }),
      ),
    )
  }
}
