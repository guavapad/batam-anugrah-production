<script setup>
import { site, googleReviews } from '../config'

const clients = ['Event PT shimano Batam', 'Event Dinas UMKM', ' Event kontor BKKBN Batam']
const initial = (name) => (name?.trim()?.[0] || 'G').toUpperCase()
const googlePaths = [
  ['#4285F4', 'M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z'],
  ['#34A853', 'M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z'],
  ['#FBBC05', 'M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z'],
  ['#EA4335', 'M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z'],
]
</script>
<template>
  <section id="tentang" class="bg-gray-50 py-16 sm:py-20">
    <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div class="max-w-3xl">
        <h2 class="font-serif text-3xl font-semibold sm:text-4xl">Dipercaya untuk ratusan acara</h2>
        <p class="mt-3 leading-relaxed text-charcoal/70">{{ site.name }} menyewakan tenda dan perlengkapan event dengan tim pemasang sendiri, bukan perantara. Itu sebabnya kualitas dan jadwal bisa kami jaga.</p>
      </div>
      <ul class="mt-8 flex flex-wrap gap-3">
        <li v-for="c in clients" :key="c" class="rounded-lg border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-charcoal/70">{{ c }}</li>
      </ul>

      <!-- <div class="mt-10 flex flex-col justify-between gap-5 rounded-xl border border-gray-200 bg-white p-6 sm:flex-row sm:items-center">
        <div class="flex items-center gap-4">
          <svg class="h-8 w-8 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path v-for="p in googlePaths" :key="p[0]" :fill="p[0]" :d="p[1]" />
          </svg>
          <div>
            <p class="text-sm font-semibold text-charcoal">Google Reviews</p>
            <div class="mt-0.5 flex flex-wrap items-center gap-2">
              <span class="text-2xl font-bold text-charcoal">{{ googleReviews.rating.toFixed(1) }}</span>
              <span class="text-base text-gold" aria-hidden="true">★★★★★</span>
              <span class="text-sm text-charcoal/60">({{ googleReviews.totalReviews }} ulasan)</span>
            </div>
          </div>
        </div>
        <div class="flex flex-wrap gap-3">
          <a :href="googleReviews.mapsUrl" target="_blank" rel="noopener noreferrer" class="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-charcoal hover:border-gold hover:text-gold">Lihat Semua Ulasan</a>
          <a :href="googleReviews.writeReviewUrl" target="_blank" rel="noopener noreferrer" class="rounded-lg bg-charcoal px-4 py-2.5 text-sm font-medium text-white hover:bg-gold">Tulis Ulasan</a>
        </div>
      </div>

      <div class="mt-6 grid gap-6 md:grid-cols-3">
        <figure v-for="r in googleReviews.items" :key="r.name" class="flex flex-col rounded-xl border border-gray-200 bg-white p-6">
          <div class="flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <span class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-charcoal text-sm font-semibold text-gold">{{ initial(r.name) }}</span>
              <div>
                <p class="text-sm font-semibold text-charcoal">{{ r.name }}</p>
                <p class="text-xs text-charcoal/50">{{ r.date }}</p>
              </div>
            </div>
            <svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
              <path v-for="p in googlePaths" :key="p[0]" :fill="p[0]" :d="p[1]" />
            </svg>
          </div>
          <div class="mt-4 flex items-center text-base" :aria-label="`${r.stars} dari 5 bintang`">
            <span class="text-gold">{{ '★'.repeat(r.stars) }}</span>
            <span v-if="r.stars < 5" class="text-gray-300">{{ '☆'.repeat(5 - r.stars) }}</span>
          </div>
          <blockquote class="mt-3 text-sm leading-relaxed text-charcoal/80">{{ r.text }}</blockquote>
          <figcaption class="mt-auto pt-4 text-xs text-charcoal/50">Diposting di Google</figcaption>
        </figure>
      </div> -->
    </div>
  </section>
</template>
