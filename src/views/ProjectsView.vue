<script setup lang="ts">
import { pageData } from '@/services/pageData'
import { computed, onMounted, ref } from 'vue'
import { fallbackProjects } from '@/content/projects'
import type { ContentCard } from '@/services/contentApi'
import { fetchContentCards } from '@/services/contentApi'

const initial = pageData()

const projects = ref<ContentCard[]>(initial.projects ?? fallbackProjects)
const activeFilter = ref('All projects')

const defaultFilter = 'All projects'

const emitContact = () => {
  window.dispatchEvent(new CustomEvent('open-contact-modal'))
}

const filters = computed(() => {
  const labels = projects.value
    .flatMap((project) => project.projectTypes ?? [])
    .filter((label): label is string => Boolean(label))

  const counts = labels.reduce((totals, label) => {
    totals.set(label, (totals.get(label) ?? 0) + 1)
    return totals
  }, new Map<string, number>())

  return [
    { label: defaultFilter, count: projects.value.length },
    ...Array.from(counts, ([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label)),
  ]
})

const filteredProjects = computed(() => {
  if (activeFilter.value === defaultFilter) return projects.value

  return projects.value.filter((project) => project.projectTypes?.includes(activeFilter.value))
})

const resultLabel = computed(() => {
  const count = filteredProjects.value.length
  return `${count} ${count === 1 ? 'project' : 'projects'}`
})

const projectLabels = (project: ContentCard) => {
  return project.projectTypes && project.projectTypes.length > 0
    ? project.projectTypes
    : [project.eyebrow ?? 'Project']
}

onMounted(async () => {
  if (initial.path) return
  const cmsProjects = await Promise.allSettled([
    fetchContentCards('projects', 24),
  ])

  const result = cmsProjects[0]
  if (result.status === 'fulfilled' && result.value.length > 0) {
    projects.value = result.value
  }
})
</script>

<template>
  <section class="projects-page-hero" aria-labelledby="projects-page-title">
    <div class="projects-page-hero__inner">
      <h1 id="projects-page-title">Projects.</h1>
    </div>
  </section>

  <section class="project-index section--cream" aria-labelledby="project-index-title">
    <div class="project-index__layout">
      <aside v-reveal class="project-index__sidebar">
        <h2 id="project-index-title">Websites and other digital projects.</h2>
        <p>
          Selected work across hospitality, venues, experience-led brands and operationally important
          systems. Some projects are full builds; others are the calmer technical layer that makes the
          visible customer journey work properly.
        </p>
        <div class="project-filter-panel">
          <div class="project-filter-panel__heading">
            <p class="eyebrow">Filter projects</p>
            <p class="project-filter-panel__result" aria-live="polite">{{ resultLabel }}</p>
          </div>

          <label class="project-filter-select">
            <span class="sr-only">Choose a project category</span>
            <select v-model="activeFilter">
              <option v-for="filter in filters" :key="filter.label" :value="filter.label">
                {{ filter.label }} ({{ filter.count }})
              </option>
            </select>
          </label>
        </div>
      </aside>

      <div class="project-index__grid">
        <a
          v-for="(project, index) in filteredProjects"
          :key="project.id"
          class="project-index-card"
          :href="project.url"
          :style="{ '--reveal-delay': `${Math.min(index, 5) * 60}ms` }"
          v-reveal
        >
          <div class="project-index-card__media">
            <div class="project-index-card__terms" aria-label="Project types">
              <span v-for="label in projectLabels(project)" :key="label" class="eyebrow">
                {{ label }}
              </span>
            </div>
            <img
              v-if="project.image"
              v-image-reveal
              :src="project.image"
              :srcset="project.imageSrcset"
              sizes="(min-width: 1100px) 520px, (min-width: 760px) 46vw, calc(100vw - 32px)"
              :alt="project.title"
              :width="project.imageWidth"
              :height="project.imageHeight"
              loading="lazy"
              decoding="async"
            >
          </div>
          <div class="project-index-card__body">
            <p class="eyebrow">{{ projectLabels(project).join(' / ') }}</p>
            <h2>{{ project.title }}</h2>
            <p>{{ project.intro }}</p>
          </div>
        </a>

        <div v-if="filteredProjects.length === 0" class="project-index__empty" role="status">
          <p class="eyebrow">No matches</p>
          <h2>No projects in this category yet.</h2>
          <button type="button" class="text-link" @click="activeFilter = defaultFilter">
            Show all projects
          </button>
        </div>
      </div>
    </div>
  </section>

  <section v-reveal class="final-cta" aria-label="Start a conversation">
    <p class="eyebrow">Next step</p>
    <h2>Got a project that needs clearer thinking before more code?</h2>
    <button class="button button--dark" type="button" @click="emitContact">
      Talk to Martin
    </button>
  </section>
</template>
