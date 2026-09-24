const TRACKING_PREFIXES = ['utm_']
const TRACKING_PARAMS = new Set(['fbclid', 'gclid', 'mc_cid', 'mc_eid'])

const stripTrackingParams = (url: URL) => {
  for (const key of Array.from(url.searchParams.keys())) {
    const isTrackingParam = TRACKING_PREFIXES.some((prefix) => key.toLowerCase().startsWith(prefix))

    if (isTrackingParam || TRACKING_PARAMS.has(key.toLowerCase())) {
      url.searchParams.delete(key)
    }
  }
}

export const formatDisplayUrl = (rawUrl: string) => {
  try {
    const url = new URL(rawUrl)
    stripTrackingParams(url)

    const hostname = url.hostname.replace(/^www\./, '')
    const path = url.pathname.replace(/\/$/, '')
    const search = url.searchParams.toString()

    return `${hostname}${path === '/' ? '' : path}${search ? `?${search}` : ''}`
  } catch {
    return rawUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
  }
}
