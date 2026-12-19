<script setup lang="ts">
defineProps<{ showQuote?: boolean }>()
const source = 'https://www.journey.travel/case-studies/pob-hotels'
</script>

<template>
  <figure class="pob-results">
    <figcaption>
      <a class="text-link" :href="source">Journey’s PoB Hotels case study</a>
      reports these results for the combined website and digital marketing work.
    </figcaption>
    <dl>
      <div>
        <dt>Website traffic</dt>
        <dd>+416%</dd>
      </div>
      <div>
        <dt>New users</dt>
        <dd>650,000</dd>
      </div>
      <div>
        <dt>Return on ad spend</dt>
        <dd>+24%</dd>
      </div>
    </dl>
    <blockquote v-if="showQuote" :cite="source">
      <p>
        “This partnership with Journey supports our aspirations to amplify our digital presence and
        increase brand awareness.”
      </p>
      <footer>Kalindi Juneja, CEO of PoB Hotels, on working with Journey</footer>
    </blockquote>
  </figure>
</template>

<style scoped>
.pob-results {
  display: grid;
  gap: var(--space-lg);
  margin: 0;
  padding-block: var(--space-xl);
  border-block: 1px solid var(--line-soft);
  color: var(--ink);
}

figcaption {
  max-width: 66ch;
  font-size: 1.05rem;
  line-height: 1.55;
}

dl {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: var(--space-lg);
}

dl, dd, blockquote {
  margin: 0;
}

dt, footer {
  color: var(--ink-soft);
  font-size: 1rem;
}

dd {
  font: 800 clamp(2rem, 4vw, 3.4rem) / 1.15 var(--font-display);
  font-variant-numeric: tabular-nums;
}

blockquote p {
  max-width: 50ch;
  margin-bottom: var(--space-sm);
  font: 600 clamp(1.2rem, 2vw, 1.6rem) / 1.4 var(--font-display);
}
</style>
