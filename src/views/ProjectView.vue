<script setup lang="ts">
import PobResults from '@/components/PobResults.vue'
import EnquiryActions from '@/components/EnquiryActions.vue'
import { caseStudies, projectServices } from '@/content/caseStudies'
import { pageData } from '@/services/pageData'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSeoMeta } from '@unhead/vue'
import { fallbackProjects } from '@/content/projects'
import type { ProjectDetail } from '@/services/contentApi'
import { fetchProject } from '@/services/contentApi'
import { renderMarkdown } from '@/utils/markdown'
import { formatDisplayUrl } from '@/utils/url'

const initial = pageData()

const route = useRoute()
const project = ref<ProjectDetail | undefined>(initial.project)
const isLoading = ref(!project.value)
const notFound = ref(false)

const slug = computed(() => String(route.params.slug ?? ''))

const projectLabels = computed(() => {
  return project.value?.projectTypes && project.value.projectTypes.length > 0
    ? project.value.projectTypes
    : [project.value?.eyebrow ?? 'Project']
})

const websiteLabel = computed(() => {
  if (!project.value?.websiteUrl) return undefined

  return formatDisplayUrl(project.value.websiteUrl)
})

const renderedContent = computed(() => renderMarkdown(project.value?.content))

const fallbackProject = (projectSlug: string): ProjectDetail | undefined => {
  const match = fallbackProjects.find((item) => item.url.endsWith(`/projects/${projectSlug}`) || item.id === projectSlug)

  if (!match) return undefined

  return {
    ...match,
    content: undefined,
    date: undefined,
    websiteUrl: undefined,
  }
}

let request = 0
const loadProject = async () => {
  const current = ++request
  let failed = false
  missing.value = false
  isLoading.value = true
  notFound.value = false

  try {
    const result = await fetchProject(slug.value)
    if (current !== request) return
    project.value = result
  } catch {
    if (current !== request) return
    failed = true
    project.value = fallbackProject(slug.value)
  }

  if (!project.value) {
    notFound.value = true
  }

  missing.value = notFound.value && !failed
  isLoading.value = false
}

const study = computed(() => caseStudies[slug.value])
const focus = computed(() => study.value?.focus ?? 'advice')
const service = computed(() => projectServices[focus.value])

const missing = ref(false)
useSeoMeta({
  robots: computed(() => missing.value ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
  title: computed(() => (
    project.value
      ? `${project.value.title} | Project | Martin Greenwood`
      : 'Project | Martin Greenwood'
  )),
  description: computed(() => project.value?.intro ?? 'Selected project from Martin Greenwood.'),
  ogTitle: computed(() => (
    project.value
      ? `${project.value.title} | Project | Martin Greenwood`
      : 'Project | Martin Greenwood'
  )),
  ogDescription: computed(() => project.value?.intro ?? 'Selected project from Martin Greenwood.'),
  ogImage: computed(() => project.value?.socialImage ?? project.value?.image),
  twitterTitle: computed(() => (
    project.value
      ? `${project.value.title} | Project | Martin Greenwood`
      : 'Project | Martin Greenwood'
  )),
  twitterDescription: computed(() => project.value?.intro ?? 'Selected project from Martin Greenwood.'),
  twitterImage: computed(() => project.value?.socialImage ?? project.value?.image),
})

if (!initial.project) onMounted(loadProject)

watch(slug, loadProject)
</script>

<template>
  <section v-if="isLoading" class="project-detail-status" aria-live="polite">
    <p class="eyebrow">Loading project</p>
  </section>

  <section v-else-if="notFound" class="project-detail-status">
    <p class="eyebrow">Project not found</p>
    <h1>This project is not in the archive yet.</h1>
    <a class="button button--dark" href="/projects">
      Back to projects
    </a>
  </section>

  <template v-else-if="project">
    <article class="project-detail">
      <header class="project-detail-hero">
        <div class="project-detail-hero__copy">
          <a class="project-detail__back" href="/projects">
            Back to projects
          </a>
          <div class="project-detail__terms" aria-label="Project types">
            <span v-for="label in projectLabels" :key="label" class="eyebrow">
              {{ label }}
            </span>
          </div>
          <h1>{{ project.title }}</h1>
          <p>{{ project.intro }}</p>
          <a class="text-link" :href="'/contact?topic=' + focus + '#enquiry'">
            Discuss a similar project
          </a>
        </div>

        <div v-if="project.image" class="project-detail-hero__media">
          <img
            :src="project.image"
            :srcset="project.imageSrcset"
            sizes="(min-width: 1100px) 720px, calc(100vw - 32px)"
            :alt="project.title"
            :width="project.imageWidth"
            :height="project.imageHeight"
            loading="eager"
            fetchpriority="high"
            decoding="async"
          >
        </div>
      </header>

      <section v-reveal class="project-detail-meta" aria-label="Project information">
        <div>
          <p class="eyebrow">Project</p>
          <p>{{ project.title }}</p>
        </div>
        <div v-if="project.date">
          <p class="eyebrow">Date</p>
          <p>{{ project.date }}</p>
        </div>
        <div>
          <p class="eyebrow">Work</p>
          <p>{{ projectLabels.join(' / ') }}</p>
        </div>
        <div v-if="project.websiteUrl">
          <p class="eyebrow">Website</p>
          <a :href="project.websiteUrl" target="_blank" rel="noreferrer">
            {{ websiteLabel }}
          </a>
        </div>
      </section>

      <section class="project-detail-body section--cream">
        <div v-reveal class="project-detail-body__intro">
          <h2 class="eyebrow">Project highlights</h2>
          <p v-if="study" class="highlight">{{ study.highlight }}</p>
          <PobResults v-if="slug === 'pride-of-brittan-hotels'" show-quote />
          <a class="text-link" :href="service.href">{{ service.label }}</a>
        </div>

        <div v-if="renderedContent" v-reveal class="project-detail-body__content">
          <div class="rich-text" v-html="renderedContent"></div>
        </div>
        <nav v-if="initial.related?.length" class="project-links" aria-label="Related projects">
          <p class="eyebrow">Related projects</p>
          <a v-for="item in initial.related" :key="item.url" class="text-link" :href="item.url">
            {{ item.title }}
          </a>
        </nav>
      </section>
    </article>

    <section v-reveal class="final-cta" aria-label="Start a conversation">
      <p class="eyebrow">Next step</p>
      <h2>{{ service.prompt }}</h2>
      <EnquiryActions :type="focus" />
    </section>
  </template>
</template>
