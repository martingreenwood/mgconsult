import { describe, expect, it } from 'vitest'
import { formatDisplayUrl } from '@/utils/url'

describe('formatDisplayUrl', () => {
  it('removes the protocol and www prefix from visible links', () => {
    expect(formatDisplayUrl('https://www.example.com/')).toBe('example.com')
  })

  it('keeps useful path detail while removing tracking parameters', () => {
    const url = 'https://chromewebstore.google.com/detail/coat-calendar-helper/abc?utm_source=item-share-cb&hl=en'

    expect(formatDisplayUrl(url)).toBe('chromewebstore.google.com/detail/coat-calendar-helper/abc?hl=en')
  })

  it('falls back to simple cleanup when a value is not a full URL', () => {
    expect(formatDisplayUrl('https://example.com/path/')).toBe('example.com/path')
  })
})
