<script setup>
// Encadré produit d’un guide (bloc { offer: slug }) : nom, pour qui, points forts, un défaut, boutons marchands.
// Tout vient de la ligne du catalogue (products.js) : aucun texte propre à la page, aucun prix.
import { productBySlug } from '#shared/data/products.js'
import { categoryByKey } from '#shared/data/site.js'
const props = defineProps({ slug: { type: String, required: true } })
const product = productBySlug(props.slug)
const cat = product && categoryByKey(product.category)
const partner = product?.partner?.url ? product.partner : null
</script>

<template>
  <section v-if="product" class="my-6 rounded-[var(--radius-card)] bg-surface p-5 shadow-card sm:p-6" :aria-label="product.name">
    <p class="text-xs font-semibold uppercase tracking-[0.08em]" :style="{ color: cat.color }">{{ product.type }}</p>
    <h3 class="mt-1 text-[1.2rem] font-semibold leading-snug tracking-[-0.015em]">
      <NuxtLink :to="`/${cat.slug}/${product.slug}`" class="underline-offset-2 hover:underline">{{ product.name }}</NuxtLink>
    </h3>
    <p class="mt-2 text-[0.98rem] leading-relaxed"><strong class="font-semibold">Pour qui :</strong> {{ product.bestFor }}</p>
    <ul class="mt-3 list-none space-y-1 pl-0 text-sm text-ink/85">
      <li v-for="s in product.strengths.slice(0, 3)" :key="s"><span class="font-medium text-leaf">+</span> {{ s }}</li>
      <li><span class="font-medium text-accent-ink">−</span> {{ product.limits[0] }}</li>
    </ul>
    <div class="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
      <AmazonButton class="no-underline" :asin="product.asin" label="Voir le prix sur Amazon (lien partenaire)" />
      <a
        v-if="partner" :href="partner.url" target="_blank" rel="sponsored nofollow noopener"
        class="press inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 bg-surface px-4 py-2.5 text-sm font-medium text-ink no-underline hover:bg-ink/[0.04]"
      >Voir le prix chez {{ partner.name }} (lien partenaire)</a>
    </div>
  </section>
</template>
