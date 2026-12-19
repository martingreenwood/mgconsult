<script setup lang="ts">
const openCalendar = () => window.dispatchEvent(new CustomEvent('open-contact-modal'))
</script>

<template>
  <section class="contact-page-hero" aria-labelledby="call-title">
    <div class="contact-page-hero__inner">
      <h1 id="call-title">Book a call.</h1>
    </div>
  </section>
  <section v-reveal class="about-section service-note" aria-labelledby="call-intro">
    <div class="about-section__statement">
      <p class="eyebrow">Discovery call</p>
      <h2 id="call-intro">What would you like to change?</h2>
    </div>
    <div class="about-section__copy">
      <p>
        Bring one problem you want to solve. It might be a website your team struggles to update,
        a booking journey that loses customers or two systems that need to share data.
      </p>
      <p>
        We’ll talk through what happens today, what you’ve tried and what a useful first step
        would look like. You don’t need a finished brief.
      </p>
      <div class="contact-actions">
        <button class="button button--dark" type="button" @click="openCalendar">
          Choose a time
        </button>
        <a href="/contact#enquiry" class="button button--line">Send a message</a>
      </div>
    </div>
  </section>
</template>
