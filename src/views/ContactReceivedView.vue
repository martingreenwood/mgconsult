<script setup lang="ts">
import { onMounted, ref } from 'vue'
import portrait from '@/assets/img/martin-illustration-200.webp'

const heading = ref<HTMLElement>()
onMounted(() => heading.value?.focus({ preventScroll: true }))
</script>

<template>
  <section class="receipt section" aria-labelledby="receipt-title">
    <div class="portrait">
      <img :src="portrait" width="120" alt="" />
      <svg aria-hidden="true" viewBox="0 0 32 32">
        <circle cx="16" cy="16" r="16" fill="var(--primary)" />
        <path d="m9 16 5 5 9-10" fill="none" stroke="var(--paper)" stroke-width="3" />
      </svg>
    </div>
    <h1 id="receipt-title" ref="heading" tabindex="-1">Message received.</h1>
    <p>Thanks for getting in touch. I’ll read through your message and reply by email as soon as I can.</p>
    <div class="actions">
      <RouterLink class="button button--dark" to="/projects">See recent work</RouterLink>
      <RouterLink class="button button--line" to="/contact">Send another message</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.receipt {
  display: grid;
  justify-items: center;
  gap: var(--space-xl);
  text-align: center;
  padding: clamp(5rem, 10vw, 10rem) 1rem;
}
.portrait {
  position: relative;
}
.portrait svg {
  position: absolute;
  width: 2.25rem;
  bottom: 0;
  right: 0;
}
h1 {
  font-size: clamp(2.75rem, 7vw, 7rem);
  font-weight: 800;
  outline: none;
}
p {
  max-width: 44ch;
  color: var(--ink-soft);
}
.actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}
</style>
