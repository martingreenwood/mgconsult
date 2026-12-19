<script setup lang="ts">
import EnquiryActions from '@/components/EnquiryActions.vue'
import { serviceEnquiries } from '@/content/enquiries'
import { pageData } from '@/services/pageData'
import { industries } from '@/content/industries'
import { specialisms } from '@/content/specialisms'
import { specialistService } from '@/content/specialistServices'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findServiceBySlug, services } from '@/content/services'

const route = useRoute()

const service = computed(() => {
  if (typeof route.meta.specialistSlug === 'string') return specialistService(route.meta.specialistSlug)
  return findServiceBySlug((route.meta.serviceSlug as string | undefined) ?? route.params.slug)
})

const initial = pageData()
const specialistLinks = computed(() => specialisms.filter(page => page.parent === service.value?.slug))
const industryLinks = computed(() => industries.filter(item => {
  if (service.value?.slug === 'websites-and-cms') return item.path.endsWith('hospitality') || item.path.endsWith('tourism')
  if (service.value?.slug === 'systems-and-integrations') return item.path.endsWith('wellness') || item.path.endsWith('culture')
  return false
}))

const relatedServices = computed(() => {
  if (!service.value) return services
  return services.filter((item) => item.slug !== service.value?.slug)
})

const enquiry = computed(() => serviceEnquiries[service.value?.slug ?? ''])

const emitContact = () => {
  window.dispatchEvent(new CustomEvent('open-contact-modal'))
}
</script>

<template>
  <template v-if="service">
    <section class="service-hero" :aria-labelledby="`service-${service.slug}-title`">
      <div class="service-hero__copy">
        <p class="eyebrow">Service / {{ service.shortTitle }}</p>
        <h1 :id="`service-${service.slug}-title`">
          {{ service.title }}
        </h1>
        <p>{{ service.intro }}</p>
        <div class="home-hero__actions">
          <button class="button button--dark" type="button" @click="emitContact">
            Book a call
          </button>
          <a class="button button--line" href="/#services">
            Back to services
          </a>
        </div>
      </div>

      <div class="service-hero__media">
        <img
          :src="service.image"
          :alt="`${service.title} service illustration`"
          :width="service.imageWidth"
          :height="service.imageHeight"
          loading="eager" fetchpriority="high"
          decoding="async"
        >
      </div>
    </section>

    <section v-reveal class="section section--cream service-detail" aria-labelledby="service-outcomes-title">
      <div class="section-heading">
        <p class="eyebrow">What changes</p>
        <h2 id="service-outcomes-title">{{ service.question }}</h2>
      </div>

      <div class="service-detail__grid">
        <article class="service-detail__panel">
          <h3>Useful outcomes</h3>
          <ul class="service-proof-list">
            <li v-for="(outcome, index) in service.outcomes" :key="outcome">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              {{ outcome }}
            </li>
          </ul>
        </article>

        <article class="service-detail__panel service-detail__panel--ink">
          <h3>Typical work</h3>
          <ul class="service-work-list">
            <li v-for="(item, index) in service.work" :key="item">
              <span>{{ String(index + 1).padStart(2, '0') }}</span>
              {{ item }}
            </li>
          </ul>
        </article>
      </div>
    </section>

    <section
      v-if="service.plans"
      v-reveal
      class="section section--paper service-plans"
      aria-labelledby="service-plans-title"
    >
      <div class="section-heading">
        <p class="eyebrow">Hosting options</p>
        <h2 id="service-plans-title">Two different levels of responsibility.</h2>
      </div>

      <div class="service-plans__grid">
        <article
          v-for="(plan, index) in service.plans"
          :key="plan.name"
          class="service-plan-card"
          :class="{ 'service-plan-card--featured': index === 1 }"
          :style="{ '--reveal-delay': `${index * 80}ms` }"
          v-reveal
        >
          <div class="service-plan-card__header">
            <p class="eyebrow">{{ plan.name }}</p>
            <p class="service-plan-card__price">{{ plan.price }}</p>
            <p>{{ plan.summary }}</p>
          </div>

          <ul class="service-work-list">
            <li v-for="(item, itemIndex) in plan.includes" :key="item">
              <span>{{ String(itemIndex + 1).padStart(2, '0') }}</span>
              {{ item }}
            </li>
          </ul>

          <p v-if="plan.note" class="service-plan-card__note">
            {{ plan.note }}
          </p>
        </article>
      </div>
    </section>

    <section v-reveal class="about-section service-note" aria-labelledby="service-note-title">
      <div class="about-section__statement">
        <p class="eyebrow">How I approach it</p>
        <h2 id="service-note-title">{{ service.proof }}</h2>
      </div>
      <div class="about-section__copy">
        <p>{{ service.approach }}</p>
        <p>{{ service.example }}</p>
        <a v-if="service.project" class="text-link" :href="service.project.url">
          {{ service.project.label }}
        </a>
        <nav v-if="specialistLinks.length" class="project-links" aria-label="Specialist support">
          <p class="eyebrow">Specialist support</p>
          <a v-for="page in specialistLinks" :key="page.slug" class="text-link" :href="'/' + page.slug">{{ page.title }}</a>
        </nav>
        <nav v-if="industryLinks.length" class="project-links" aria-label="Industry examples">
          <p class="eyebrow">By industry</p>
          <a v-for="item in industryLinks" :key="item.path" :href="item.path" class="text-link">{{ item.name }}</a>
        </nav>
        <nav v-if="initial.related?.length" class="project-links" aria-label="Related reading">
          <p class="eyebrow">Related reading</p>
          <a v-for="item in initial.related" :key="item.url" :href="item.url" class="text-link">{{ item.title }}</a>
        </nav>
      </div>
    </section>

    <section v-reveal class="section section--paper" aria-labelledby="related-services-title">
      <div class="section-heading section-heading--split">
        <div>
          <p class="eyebrow">Related services</p>
          <h2 id="related-services-title">The work often overlaps with these areas too.</h2>
        </div>
        <a class="text-link" href="/#services">All services</a>
      </div>

      <div class="service-grid service-grid--related">
        <a
          v-for="(related, index) in relatedServices"
          :key="related.slug"
          class="service-card recent-project-card homepage-card homepage-card--service"
          :href="`/service/${related.slug}`"
          :style="{ '--reveal-delay': `${index * 80}ms` }"
          v-reveal
        >
          <img
            v-image-reveal
            class="recent-project-card__image"
            :src="related.image"
            :alt="`${related.title} service illustration`"
            :width="related.imageWidth"
            :height="related.imageHeight"
            loading="lazy"
            decoding="async"
          >
          <div class="recent-project-card__copy">
            <p class="eyebrow">{{ related.shortTitle }}</p>
            <h3>{{ related.title }}</h3>
            <p>{{ related.summary }}</p>
            <div class="tag-row">
              <span v-for="tag in related.tags" :key="tag">{{ tag }}</span>
            </div>
          </div>
        </a>
      </div>
    </section>

    <section v-reveal class="final-cta" aria-label="Start a conversation">
      <p class="eyebrow">Next step</p>
      <h2>{{ enquiry.prompt }}</h2>
      <EnquiryActions :type="enquiry.type" />
    </section>
  </template>
</template>
