<script setup lang="ts">
import { reading } from '@/content/reading'
import portrait from '@/assets/img/martin-illustration-200.webp'
import { pageData } from '@/services/pageData'
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSeoMeta } from '@unhead/vue'
import { fallbackInsights } from '@/content/insights'
import type { InsightDetail } from '@/services/contentApi'
import { fetchInsight } from '@/services/contentApi'
import { renderMarkdown } from '@/utils/markdown'

const initial = pageData()

const route = useRoute()
const insight = ref<InsightDetail | undefined>(initial.insight)
const isLoading = ref(!insight.value)
const notFound = ref(false)

const slug = computed(() => String(route.params.slug ?? ''))
const context = computed(() => reading.find(item => item.path === route.path))
const renderedContent = computed(() => renderMarkdown(insight.value?.content))

const fallbackInsight = (insightSlug: string): InsightDetail | undefined => {
  const match = fallbackInsights.find((item) => (
    item.url.endsWith(`/insights/${insightSlug}`) || item.id === insightSlug
  ))

  if (!match) return undefined

  return {
    ...match,
    content: undefined,
    date: match.eyebrow,
  }
}

let request = 0
const loadInsight = async () => {
  const current = ++request
  let failed = false
  missing.value = false
  isLoading.value = true
  notFound.value = false

  try {
    const result = await fetchInsight(slug.value)
    if (current !== request) return
    insight.value = result
  } catch {
    if (current !== request) return
    failed = true
    insight.value = fallbackInsight(slug.value)
  }

  if (!insight.value) {
    notFound.value = true
  }

  missing.value = notFound.value && !failed
  isLoading.value = false
}

const emitContact = () => {
  window.dispatchEvent(new CustomEvent('open-contact-modal'))
}

const missing = ref(false)
useSeoMeta({
  robots: computed(() => missing.value ? 'noindex, follow' : 'index, follow, max-image-preview:large'),
  title: computed(() => (
    insight.value
      ? `${insight.value.title} | Insight | Martin Greenwood`
      : 'Insight | Martin Greenwood'
  )),
  description: computed(() => insight.value?.intro ?? 'A practical note from Martin Greenwood.'),
  ogTitle: computed(() => (
    insight.value
      ? `${insight.value.title} | Insight | Martin Greenwood`
      : 'Insight | Martin Greenwood'
  )),
  ogDescription: computed(() => insight.value?.intro ?? 'A practical note from Martin Greenwood.'),
  ogImage: computed(() => insight.value?.socialImage ?? insight.value?.image),
  twitterTitle: computed(() => (
    insight.value
      ? `${insight.value.title} | Insight | Martin Greenwood`
      : 'Insight | Martin Greenwood'
  )),
  twitterDescription: computed(() => insight.value?.intro ?? 'A practical note from Martin Greenwood.'),
  twitterImage: computed(() => insight.value?.socialImage ?? insight.value?.image),
})

if (!initial.insight) onMounted(loadInsight)

watch(slug, loadInsight)
</script>

<template>
  <section v-if="isLoading" class="project-detail-status" aria-live="polite">
    <p class="eyebrow">Loading insight</p>
  </section>

  <section v-else-if="notFound" class="project-detail-status">
    <p class="eyebrow">Insight not found</p>
    <h1>This note is not in the journal yet.</h1>
    <a class="button button--dark" href="/insights">
      Back to insights
    </a>
  </section>

  <template v-else-if="insight">
    <article class="insight-detail">
      <header class="insight-detail-hero">
        <a class="project-detail__back" href="/insights">
          Back to insights
        </a>
        <div class="article-byline">
          <a href="/about" rel="author" class="text-link">Martin Greenwood</a>
          <time v-if="insight.publishedAt" :datetime="insight.publishedAt">Published {{ insight.date }}</time>
          <time v-if="insight.modifiedAt" :datetime="insight.modifiedAt">Updated {{ insight.modifiedDate }}</time>
        </div>
        <h1>{{ insight.title }}</h1>
        <p>{{ insight.intro }}</p>
      </header>

      <div v-if="insight.image" class="insight-detail-media">
        <img
          :src="insight.image"
          :srcset="insight.imageSrcset"
          sizes="(min-width: 1100px) 1100px, calc(100vw - 32px)"
          :alt="insight.title"
          :width="insight.imageWidth"
          :height="insight.imageHeight"
          loading="eager" fetchpriority="high"
          decoding="async"
        >
      </div>

      <section class="project-detail-body section--cream">
        <div v-reveal class="project-detail-body__content">
          <div v-if="renderedContent" class="rich-text" v-html="renderedContent"></div>
          <div v-else class="rich-text">
            <p>
              This journal entry is still being written up. It will live here once the note has
              enough useful detail to be worth your reading time.
            </p>
          </div>
        </div>
        <aside v-if="context && initial.projects?.[0]" class="project-links" aria-label="Example project">
          <h2 class="eyebrow">In practice</h2>
          <p>{{ context.example }}</p>
          <a :href="initial.projects[0].url" class="text-link">Explore {{ initial.projects[0].title }}</a>
          <a :href="context.services[0]" class="text-link">{{ context.serviceLabel }}</a>
        </aside>
        <aside class="article-author" aria-label="About the author">
          <img :src="portrait" alt="" width="76" height="95" loading="lazy" />
          <div>
            <h2><a class="text-link" href="/about">Martin Greenwood</a></h2>
            <p>Martin is an independent technical consultant. He builds Laravel applications, CMS websites and booking integrations for hotels, venues and other businesses.</p>
          </div>
        </aside>
        <nav v-if="initial.related?.length" class="project-links" aria-label="Related insights">
          <h2 class="eyebrow">More insights</h2>
          <a v-for="item in initial.related" :key="item.url" :href="item.url" class="text-link">{{ item.title }}</a>
        </nav>
      </section>
    </article>

    <section v-reveal class="final-cta" aria-label="Start a conversation">
      <p class="eyebrow">Next step</p>
      <h2>Got a digital decision that could use a calmer second brain?</h2>
      <button class="button button--dark" type="button" @click="emitContact">
        Talk to Martin
      </button>
    </section>
  </template>
</template>
