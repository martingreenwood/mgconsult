<script setup lang="ts">
import type { Enquiry } from '@/content/enquiries'

defineProps<{ type?: Enquiry }>()

const openBooking = () => window.dispatchEvent(new CustomEvent('open-contact-modal'))
</script>

<template>
  <div class="contact-actions">
    <a
      class="button button--dark"
      :href="type ? '/contact?topic=' + type + '#enquiry' : '/contact#enquiry'"
      >Send a message</a
    >
    <button class="button button--line" type="button" @click="openBooking">Book a call</button>
  </div>
</template>
