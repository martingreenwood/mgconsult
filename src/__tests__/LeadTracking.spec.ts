import { expect, it, vi } from 'vitest'
import { setAnalyticsConsent, trackContact } from '@/services/analyticsConsent'

it('only sends fixed lead details during consent', () => {
  const gtag = vi.fn()
  vi.stubGlobal('window', { location: { hostname: 'example.test' }, gtag })
  try {
    trackContact('booking_open')
    setAnalyticsConsent('granted')
    trackContact('booking_confirmed')
    trackContact('enquiry_sent')
    setAnalyticsConsent('denied')
    trackContact('email_click')
    expect(gtag.mock.calls.filter(([command]) => command === 'event')).toEqual([
      ['event', 'generate_lead', { lead_source: 'discovery_call' }],
      ['event', 'generate_lead', { lead_source: 'contact_form' }],
    ])
  } finally {
    document.querySelector('script[data-analytics-id]')?.remove()
    vi.unstubAllGlobals()
  }
})
