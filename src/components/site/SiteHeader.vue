<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { industries, industryIndex } from '@/content/industries'
import SiteLogo from '@/components/site/SiteLogo.vue'
import { services } from '@/content/services'

const isOpen = ref(false)
const openMenu = ref<string | null>(null)
const hoveredMenu = ref<string | null>(null)
const expandedMenu = computed(() => openMenu.value ?? hoveredMenu.value)
const bannerRef = ref<HTMLElement | null>(null)
const primaryLogoRef = ref<HTMLElement | null>(null)
const bannerOffset = ref(0)
const primaryLogoOpacity = ref(0)
const isBannerHidden = computed(() => bannerOffset.value > 0)
const route = useRoute()

const leftNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
]

const rightNav = [
  { label: 'Projects', href: '/projects' },
  { label: 'Insights', href: '/insights' },
  { label: 'Contact', href: '/contact' },
  { label: 'Book a call', href: '/book-a-call' },
]

const currentPath = computed(() => route.path)

const isActivePath = (href: string) => {
  if (href === '/') return currentPath.value === '/'
  return currentPath.value === href || currentPath.value.startsWith(`${href}/`)
}

const isServicesActive = computed(() => (
  currentPath.value.startsWith('/service')
  || (currentPath.value === '/' && route.hash === '#services')
))

const menus = [
  {
    id: 'services',
    label: 'Services',
    href: '/#services',
    links: services.map(service => ({
      href: '/service/' + service.slug, label: service.shortTitle, summary: service.summary,
    })),
  },
  {
    id: 'industries',
    label: industryIndex.name,
    href: industryIndex.path,
    links: industries.map(item => ({ href: item.path, label: item.name, summary: item.summary })),
  },
]

const menuActive = (id: string) => id === 'services' ? isServicesActive.value : isActivePath(industryIndex.path)

const closeMenu = () => {
  isOpen.value = false
  openMenu.value = null
  hoveredMenu.value = null
}

const leaveMenu = (event: FocusEvent) => {
  const item = event.currentTarget as HTMLElement
  if (!item.contains(event.relatedTarget as Node | null)) closeMenu()
}

const dismissMenu = (event: KeyboardEvent) => {
  closeMenu()
  const item = event.currentTarget as HTMLElement
  item.querySelector('button')?.focus()
}

const bannerScrollRatio = 0.58
let bannerHeight = 0
let fadeStart = 0
let fadeDistance = 0
let updateFrame: number | null = null
let measureFrame: number | null = null

const updateBannerVisibility = () => {
  const maxOffset = bannerHeight + 24
  const nextOffset = Math.min(window.scrollY * bannerScrollRatio, maxOffset)

  bannerOffset.value = nextOffset

  if (bannerHeight === 0 || fadeDistance === 0) {
    primaryLogoOpacity.value = 0
  } else {
    const bannerBottom = bannerHeight - nextOffset
    const progress = (fadeStart - bannerBottom) / fadeDistance

    primaryLogoOpacity.value = Math.min(Math.max(progress, 0), 1)
  }

  updateFrame = null
}

const measureHeader = () => {
  measureFrame = null

  const nextBannerHeight = bannerRef.value?.offsetHeight ?? 0
  const primaryLogoRect = primaryLogoRef.value?.getBoundingClientRect()

  bannerHeight = nextBannerHeight
  fadeStart = primaryLogoRect ? primaryLogoRect.top + primaryLogoRect.height : 0
  fadeDistance = primaryLogoRect?.height ?? 0

  updateBannerVisibility()
}

const scheduleMeasurement = () => {
  if (measureFrame !== null) {
    window.cancelAnimationFrame(measureFrame)
  }

  measureFrame = window.requestAnimationFrame(measureHeader)
}

const handleScroll = () => {
  if (updateFrame !== null) return

  updateFrame = window.requestAnimationFrame(updateBannerVisibility)
}

onMounted(() => {
  // Measure after the initial Vue render has painted so geometry reads do not
  // force the browser to synchronously flush pending styles.
  measureFrame = window.requestAnimationFrame(() => {
    measureFrame = window.requestAnimationFrame(measureHeader)
  })

  window.addEventListener('scroll', handleScroll, { passive: true })
  window.addEventListener('resize', scheduleMeasurement)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
  window.removeEventListener('resize', scheduleMeasurement)

  if (updateFrame !== null) {
    window.cancelAnimationFrame(updateFrame)
  }

  if (measureFrame !== null) {
    window.cancelAnimationFrame(measureFrame)
  }
})
</script>

<template>
  <header class="site-header" role="banner">
    <nav class="site-nav" aria-label="Main navigation">
      <div class="site-nav__group site-nav__group--left">
        <a
          :href="leftNav[0].href"
          :class="{ 'is-active': isActivePath(leftNav[0].href) }"
          :aria-current="isActivePath(leftNav[0].href) ? 'page' : undefined"
          @click="closeMenu"
        >
          {{ leftNav[0].label }}
        </a>

        <div
          v-for="menu in menus"
          :key="menu.id"
          class="site-nav__item"
          @pointerenter="($event.pointerType === 'mouse') && (hoveredMenu = menu.id)"
          @pointerleave="closeMenu"
          @focusout="leaveMenu"
          @keydown.esc="dismissMenu"
        >
          <button
            type="button"
            :class="{ 'is-active': menuActive(menu.id) }"
            :aria-expanded="expandedMenu === menu.id"
            :aria-controls="menu.id + '-menu'"
            @click="openMenu === menu.id ? closeMenu() : (openMenu = menu.id)"
          >
            {{ menu.label }}
          </button>
          <div
            :id="menu.id + '-menu'"
            class="site-nav__submenu"
            :class="{ 'is-open': expandedMenu === menu.id }"
          >
            <a
              v-for="item in menu.links"
              :key="item.href"
              :href="item.href"
              :class="{ 'is-active': currentPath === item.href }"
              :aria-current="currentPath === item.href ? 'page' : undefined"
              @click="closeMenu"
            >
              <span>{{ item.label }}</span>
              <small>{{ item.summary }}</small>
            </a>
            <a
              class="site-nav__submenu-overview"
              :href="menu.href"
              :aria-current="currentPath === menu.href ? 'page' : undefined"
              @click="closeMenu"
            >
              <span>View all {{ menu.id }}</span>
            </a>
          </div>
        </div>

        <a
          :href="leftNav[1].href"
          :class="{ 'is-active': isActivePath(leftNav[1].href) }"
          :aria-current="isActivePath(leftNav[1].href) ? 'page' : undefined"
          @click="closeMenu"
        >
          {{ leftNav[1].label }}
        </a>
      </div>

      <div
        ref="bannerRef"
        class="site_logo_banner"
        :class="{ 'is-hidden': isBannerHidden }"
        :style="{ '--banner-offset': `${bannerOffset}px` }"
        aria-hidden="true"
        inert
      >
        <SiteLogo />
      </div>

      <div
        ref="primaryLogoRef"
        class="site-nav__logo"
        :class="{ 'is-visible': primaryLogoOpacity > 0.98 }"
        :style="{ '--primary-logo-opacity': primaryLogoOpacity }"
      >
        <SiteLogo />
      </div>

      <div class="site-nav__group site-nav__group--right">
        <a
          v-for="item in rightNav"
          :key="item.label"
          :href="item.href"
          :class="{ 'is-active': isActivePath(item.href) }"
          :aria-current="isActivePath(item.href) ? 'page' : undefined"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
      </div>

      <button
        class="site-nav__toggle"
        type="button"
        :aria-expanded="isOpen"
        aria-controls="mobile-nav"
        @click="isOpen = !isOpen"
      >
        Menu
      </button>
    </nav>

    <div id="mobile-nav" :inert="!isOpen" class="site-mobile-nav" :class="{ 'is-open': isOpen }">
      <a
        :href="leftNav[0].href"
        :class="{ 'is-active': isActivePath(leftNav[0].href) }"
        :aria-current="isActivePath(leftNav[0].href) ? 'page' : undefined"
        @click="closeMenu"
      >
        {{ leftNav[0].label }}
      </a>
      <template v-for="menu in menus" :key="menu.id">
        <a :href="menu.href" :class="{ 'is-active': menuActive(menu.id) }" @click="closeMenu">
          {{ menu.label }}
        </a>
        <a
          v-for="item in menu.links"
          :key="item.href"
          class="site-mobile-nav__child"
          :href="item.href"
          :class="{ 'is-active': currentPath === item.href }"
          :aria-current="currentPath === item.href ? 'page' : undefined"
          @click="closeMenu"
        >
          {{ item.label }}
        </a>
      </template>
      <a
        :href="leftNav[1].href"
        :class="{ 'is-active': isActivePath(leftNav[1].href) }"
        :aria-current="isActivePath(leftNav[1].href) ? 'page' : undefined"
        @click="closeMenu"
      >
        {{ leftNav[1].label }}
      </a>
      <a
        v-for="item in rightNav"
        :key="item.label"
        :href="item.href"
        :class="{ 'is-active': isActivePath(item.href) }"
        :aria-current="isActivePath(item.href) ? 'page' : undefined"
        @click="closeMenu"
      >
        {{ item.label }}
      </a>
    </div>
  </header>
</template>
