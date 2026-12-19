<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import FAQ from '@/components/FAQ.vue'
import EnquiryActions from '@/components/EnquiryActions.vue'
import { industries } from '@/content/industries'
import { industryDetails } from '@/content/industryDetails'
import { fetchContentCards } from '@/services/contentApi'
import { pageData } from '@/services/pageData'

const route = useRoute()
const sector = computed(() => industries.find((item) => item.path === route.path))
const detail = computed(() => industryDetails[route.path])
const initial = pageData()
const projects = ref(initial.projects ?? [])
onMounted(async () => {
  if (!projects.value.length) {
    projects.value = await fetchContentCards('projects', 100).catch(() => [])
  }
})

const projectFor = (slug: string) =>
  projects.value.find((item) => item.url.endsWith('/projects/' + slug))
const hero = computed(() => sector.value && projectFor(sector.value.projects[0]))
const cards = computed(() => {
  if (!sector.value)
    return industries.map((item) => ({
      href: item.path,
      title: item.name,
      summary: item.summary,
      media: projectFor(item.projects[0]),
    }))
  return sector.value.projects.flatMap((slug) => {
    const project = projectFor(slug)
    return project
      ? [{ href: project.url, title: project.title, summary: project.intro, media: project }]
      : []
  })
})
</script>

<template>
  <template v-if="sector && detail">
    <section class="service-hero">
      <div class="service-hero__copy">
        <a class="text-link" href="/industries">All industries</a>
        <h1>{{ sector.name }}</h1>
        <p>{{ detail.intro }}</p>
        <EnquiryActions :type="detail.topic" />
      </div>
      <div v-if="hero?.image" class="service-hero__media">
        <img
          :src="hero.image"
          :srcset="hero.imageSrcset"
          sizes="(max-width: 920px) 94vw, 510px"
          :width="hero.imageWidth"
          :height="hero.imageHeight"
          :alt="hero.title"
          fetchpriority="high"
        />
      </div>
    </section>
    <section v-reveal class="about-section service-note">
      <div class="about-section__statement">
        <p class="eyebrow">How I approach it</p>
        <h2>{{ detail.question }}</h2>
      </div>
      <div class="about-section__copy">
        <p v-for="paragraph in detail.approach" :key="paragraph">{{ paragraph }}</p>
        <a v-for="[href, label] in detail.services" :key="href" :href="href" class="text-link">{{
          label
        }}</a>
        <a v-for="item in initial.related" :key="item.url" :href="item.url" class="text-link">{{ item.title }}</a>
      </div>
    </section>
  </template>
  <section v-else class="contact-page-hero">
    <div class="contact-page-hero__inner"><h1>Industries.</h1></div>
  </section>

  <section v-if="cards.length" class="section section--cream">
    <div class="section-heading">
      <p class="eyebrow">{{ sector ? 'Related projects' : 'Sector expertise' }}</p>
      <h2>{{ sector ? 'Selected work' : 'Where I can help' }}</h2>
    </div>
    <div class="industry-grid">
      <a v-for="card in cards" :key="card.href" :href="card.href" class="industry-card">
        <img
          v-if="card.media?.image"
          :src="card.media.image"
          :srcset="card.media.imageSrcset"
          sizes="(max-width: 720px) 94vw, 410px"
          :width="card.media.imageWidth"
          :height="card.media.imageHeight"
          alt=""
          :loading="sector ? 'lazy' : 'eager'"
        />
        <h3>{{ card.title }}</h3>
        <p>{{ card.summary }}</p>
        <span class="text-link">{{ sector ? 'View project' : 'Explore industry' }} ↗</span>
      </a>
    </div>
  </section>

  <FAQ v-if="detail" :questions="detail.faqs" />
  <section v-reveal class="final-cta">
    <p class="eyebrow">Next step</p>
    <h2>{{ detail?.prompt ?? 'Working in another industry?' }}</h2>
    <EnquiryActions :type="detail?.topic ?? 'advice'" />
  </section>
</template>
