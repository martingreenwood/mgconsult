import { describe, expect, it } from 'vitest'
import { normaliseDetails } from '@/services/contentApi'
import { specialisms } from '@/content/specialisms'
import { specialistService } from '@/content/specialistServices'
import { serviceEnquiries } from '@/content/enquiries'
import { industries } from '@/content/industries'
import { industryDetails } from '@/content/industryDetails'

describe('Search content', () => {
  it.each(specialisms)('has delivery details and an enquiry for $slug', ({ slug }) => {
    const service = specialistService(slug)
    expect(service?.slug).toBe(slug)
    expect(service?.work.length).toBeGreaterThan(0)
    expect(serviceEnquiries[slug].prompt).toBeTruthy()
  })

  it.each(industries)('has specific FAQs and projects for $path', ({ path, projects }) => {
    expect(industryDetails[path].faqs.length).toBeGreaterThan(0)
    expect(projects.length).toBeGreaterThan(0)
  })

  it('lists insights by publication date even when the CMS sends older posts first', () => {
    const entries = normaliseDetails(
      [
        { date: '2026-06-03', updated_at: '2026-12-20', title: 'Earlier' },
        { date: '2026-12-19', title: 'Latest' },
      ],
      'insights',
    )
    expect(entries.map((e) => e.title)).toEqual(['Latest', 'Earlier'])
  })

  it('distinguishes publication from later updates and ignores invalid dates', () => {
    const date = '2026-06-03T00:00:00.000000Z'
    const entries = normaliseDetails(
      [
        { date, updated_at: '2026-06-24T11:08:37.000000Z' },
        { date, updated_at: '2026-06-03T16:00:00Z' },
        { date: 'invalid', updated_at: date },
      ],
      'insights',
    )
    expect(entries[0]).toMatchObject({ publishedAt: '2026-06-03', modifiedAt: '2026-06-24' })
    expect(entries[1]).toHaveProperty('modifiedAt', undefined)
    expect(entries[2]).toHaveProperty('publishedAt', undefined)
  })
})
