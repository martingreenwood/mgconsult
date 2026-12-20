<script setup lang="ts">
import { computed, onMounted, reactive, ref } from 'vue'
import { enquiryQuestions, enquiryTypes, type Enquiry } from '@/content/enquiries'
import router from '@/router'
import { trackContact } from '@/services/analyticsConsent'
import { submitContactForm } from '@/services/contactApi'

const emailAddress = 'hello@martingreenwood.com'
const projectTypes = Object.values(enquiryTypes)

onMounted(() => {
  const topic = new URLSearchParams(window.location.search).get('topic')
  const match = Object.entries(enquiryTypes).find(([key]) => key === topic)
  if (match) form.projectType = match[1]
})

const form = reactive({
  name: '',
  email: '',
  company: '',
  projectType: projectTypes[0],
  budget: '',
  timing: '',
  message: '',
  website: '',
})

const messageHint = computed(() => {
  const topic = (Object.keys(enquiryTypes) as Enquiry[]).find(
    key => enquiryTypes[key] === form.projectType,
  )
  return topic ? enquiryQuestions[topic] : 'What would you like to change?'
})

const isSubmitting = ref(false)
const submitState = ref<'idle' | 'success' | 'error'>('idle')
const responseMessage = ref('')

const openBooking = () => {
  window.dispatchEvent(new CustomEvent('open-contact-modal'))
}

const resetForm = () => {
  form.name = ''
  form.email = ''
  form.company = ''
  form.projectType = projectTypes[0]
  form.budget = ''
  form.timing = ''
  form.message = ''
  form.website = ''
}

const submitForm = async () => {
  if (isSubmitting.value) return
  isSubmitting.value = true
  submitState.value = 'idle'
  responseMessage.value = ''

  try {
    await submitContactForm({
      name: form.name,
      email: form.email,
      company: form.company,
      projectType: form.projectType,
      message: [
        form.message,
        form.budget && 'Budget: ' + form.budget,
        form.timing && 'Preferred start: ' + form.timing,
      ].filter(Boolean).join('\n\n'),
      website: form.website,
    })

    if (!form.website) trackContact('enquiry_sent')
    resetForm()
    // Keep an inline receipt if the confirmation page fails to load.
    const failed = await router.replace('/contact/received').catch(() => true)
    if (!failed) return
    submitState.value = 'success'
    responseMessage.value = 'Thanks. Your message has been sent and I’ll reply as soon as I can.'
  } catch (error) {
    submitState.value = 'error'
    responseMessage.value =
      error instanceof Error
        ? error.message
        : 'Sorry, something went wrong. Please email Martin directly instead.'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <section class="contact-page-hero" aria-labelledby="contact-page-title">
    <div class="contact-page-hero__inner">
      <h1 id="contact-page-title">Contact.</h1>
    </div>
  </section>

  <section v-reveal class="contact-section section--cream" aria-labelledby="contact-section-title">
    <div class="contact-layout">
      <aside class="contact-sidebar">
        <p class="eyebrow">Get in touch</p>
        <h2 id="contact-section-title">Tell me about your project.</h2>
        <p>
          Send a note if you have a project in mind, a system that needs untangling, or a decision
          that would benefit from a calmer technical second opinion.
        </p>

        <div class="contact-actions" aria-label="Contact options">
          <a class="button button--dark" :href="`mailto:${emailAddress}`"> Email Martin </a>
          <button class="button button--line" type="button" @click="openBooking">
            Book a call
          </button>
        </div>

        <dl class="contact-details">
          <div>
            <dt>Email</dt>
            <dd>
              <a :href="`mailto:${emailAddress}`">{{ emailAddress }}</a>
            </dd>
          </div>
          <div>
            <dt>Best fit</dt>
            <dd>Websites, CMS platforms, booking journeys, integrations and internal tools.</dd>
          </div>
          <div>
            <dt>Company</dt>
            <dd>Martin Greenwood</dd>
          </div>
        </dl>
      </aside>

      <div id="enquiry" class="contact-form-panel">
        <div class="contact-form-panel__intro">
          <p class="eyebrow">Project enquiry</p>
          <h2>What would you like to change?</h2>
          <p>
            A few sentences are enough. I’ll reply by email to discuss the next step.
          </p>
        </div>

        <form class="contact-form" @submit.prevent="submitForm">
          <div class="contact-form__grid">
            <label>
              <span>Name</span>
              <input v-model="form.name" name="name" autocomplete="name" required />
            </label>

            <label>
              <span>Email</span>
              <input v-model="form.email" name="email" type="email" autocomplete="email" required />
            </label>
          </div>

          <label>
            <span>What do you need help with?</span>
            <select v-model="form.projectType" name="projectType" required>
              <option v-for="type in projectTypes" :key="type" :value="type">
                {{ type }}
              </option>
            </select>
          </label>

          <label>
            <span>Message</span>
            <small id="message-hint">{{ messageHint }}</small>
            <textarea
              aria-describedby="message-hint"
              v-model="form.message"
              name="message"
              rows="5"
              required
            />
          </label>

          <details class="contact-form__optional">
            <summary>Company, budget and start date (optional)</summary>
            <div>
              <label>
                <span>Company / organisation</span>
                <input v-model="form.company" name="company" autocomplete="organization" />
              </label>

              <div class="contact-form__grid">
                <label>
                  <span>Budget (optional)</span>
                  <select v-model="form.budget" name="budget">
                    <option value="">Still deciding</option>
                    <option>Under £2,500</option>
                    <option>£2,500 to £5,000</option>
                    <option>£5,000 to £10,000</option>
                    <option>Over £10,000</option>
                  </select>
                </label>
                <label>
                  <span>Start date (optional)</span>
                  <select v-model="form.timing" name="timing">
                    <option value="">Flexible</option>
                    <option>As soon as possible</option>
                    <option>Within a month</option>
                    <option>In 1–3 months</option>
                    <option>In more than 3 months</option>
                  </select>
                </label>
              </div>
            </div>
          </details>

          <label class="contact-form__honeypot" aria-hidden="true">
            <span>Website</span>
            <input v-model="form.website" name="website" tabindex="-1" autocomplete="off" />
          </label>

          <p
            v-if="responseMessage"
            class="contact-form-status"
            :class="`is-${submitState}`"
            role="status"
          >
            {{ responseMessage }}
          </p>

          <button class="button button--dark" type="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Sending...' : 'Send message' }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>
