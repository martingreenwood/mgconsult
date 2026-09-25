import { describe, expect, it, vi } from 'vitest'
import { flushPromises, mount } from '@vue/test-utils'
import ProjectsView from '@/views/ProjectsView.vue'

vi.mock('@/services/contentApi', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/services/contentApi')>()

  return {
    ...actual,
    fetchContentCards: vi.fn().mockResolvedValue([
      {
        id: 'one',
        title: 'One',
        intro: 'First project',
        url: '/projects/one',
        projectTypes: ['WordPress', 'Hospitality'],
      },
      {
        id: 'two',
        title: 'Two',
        intro: 'Second project',
        url: '/projects/two',
        projectTypes: ['WordPress', 'CMS'],
      },
      {
        id: 'three',
        title: 'Three',
        intro: 'Third project',
        url: '/projects/three',
        projectTypes: ['Laravel', 'CMS'],
      },
    ]),
  }
})

const directives = {
  reveal: {},
  imageReveal: {},
}

describe('ProjectsView', () => {
  it('shows every CMS category in one compact filter with project counts', async () => {
    const wrapper = mount(ProjectsView, {
      global: { directives },
    })

    await flushPromises()

    const options = wrapper.findAll('.project-filter-select option').map((option) => option.text())
    expect(options).toEqual([
      'All projects (3)',
      'CMS (2)',
      'WordPress (2)',
      'Hospitality (1)',
      'Laravel (1)',
    ])
  })

  it('filters projects and updates the result count', async () => {
    const wrapper = mount(ProjectsView, {
      global: { directives },
    })

    await flushPromises()
    await wrapper.get('.project-filter-select select').setValue('WordPress')

    expect(wrapper.findAll('.project-index-card')).toHaveLength(2)
    expect(wrapper.get('.project-filter-panel__result').text()).toBe('2 projects')
    expect((wrapper.get('.project-filter-select select').element as HTMLSelectElement).value).toBe('WordPress')
  })
})
