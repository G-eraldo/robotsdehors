<script setup>
import { site, categoryBySlug } from '#shared/data/site.js'
import { productBySlug, productsByCategory, withArticle } from '#shared/data/products.js'
import { guideBySlug, productFaq } from '#shared/data/guides.js'
import { amazonUrl } from '~/composables/usePageSeo.js'

const route = useRoute()
const cat = categoryBySlug(route.params.category)
const product = productBySlug(route.params.slug)
if (!cat || product?.category !== cat.key) throw createError({ statusCode: 404, statusMessage: 'Fiche introuvable', fatal: true })

// Les trois fiches suivantes de la rubrique, en boucle : chaque fiche reçoit ainsi des liens, pas seulement les premières.
const siblings = productsByCategory(cat.key)
const position = siblings.findIndex(p => p.slug === product.slug)
const alternatives = [...siblings.slice(position + 1), ...siblings.slice(0, position)].slice(0, 3)
const guide = guideBySlug(product.guide || cat.pillarGuide)
const checked = new Date(product.checkedAt).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
const path = `/${cat.slug}/${product.slug}`
// La source Amazon passe aussi par le lien partenaire (et donc rel=sponsored).
const isAmazonSource = product.sourceUrl.startsWith('https://www.amazon.fr/')
const sourceHref = isAmazonSource ? (amazonUrl(product.asin, useRuntimeConfig().public.amazonTag) || product.sourceUrl) : product.sourceUrl
// Libellé affiché seulement quand le lien est réellement un lien partenaire (tag configuré).
const affiliateLinks = Boolean(useRuntimeConfig().public.amazonTag)
const partner = product.partner?.url ? product.partner : null // lien partenaire du fabricant (Impact), affiché seulement s'il est renseigné
const faq = productFaq(product)
usePageSeo({
  title: product.seoTitle || `${product.name} : fiche technique`,
  description: product.seoDescription || `${product.name} : ${product.bestFor.charAt(0).toLowerCase()}${product.bestFor.slice(1)}`,
  path,
  breadcrumbs: [[cat.label, `/${cat.slug}`], [product.name, path]],
  jsonLd: [{ '@type': 'FAQPage', mainEntity: faq.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
})
</script>

<template>
  <div v-if="product" class="mx-auto max-w-6xl px-5 pt-8 sm:px-8">
    <Crumbs :items="[{ label: cat.label, to: `/${cat.slug}` }, { label: product.name }]" />

    <section class="mt-6 grid items-center gap-8 md:grid-cols-[1.05fr_1fr] md:gap-12">
      <!-- Sur mobile, la réponse passe avant l’illustration. -->
      <figure class="order-last overflow-hidden md:order-none rounded-[2rem] bg-surface shadow-card">
        <div class="aspect-[4/3]">
          <img v-if="product.image" :src="product.image.src" :alt="product.image.alt" width="1200" height="805" class="h-full w-full object-cover">
          <ProductArt v-else :kind="product.category" :tint="cat.tint" :color="cat.color" />
        </div>
        <figcaption class="px-5 pb-4 text-xs text-muted">{{ product.image ? `${product.image.caption} · © ${product.image.credit}` : 'Illustration générique, pas une photo du modèle.' }}</figcaption>
      </figure>
      <div>
        <p class="text-sm font-medium uppercase tracking-[0.08em]" :style="{ color: cat.color }">{{ product.brand }} · {{ product.type }}</p>
        <h1 class="mt-2 text-[clamp(2rem,4.4vw,3.1rem)] font-semibold leading-[1.05] tracking-[-0.035em]">{{ product.name }}</h1>
        <div class="mt-5 rounded-2xl border border-line bg-surface/70 p-4">
          <p class="text-[1.05rem] leading-relaxed"><strong class="font-semibold">En bref :</strong> {{ product.bestFor }}</p>
          <ul class="mt-2.5 space-y-1 text-sm text-ink/80">
            <li><span class="font-medium text-leaf">Le plus :</span> {{ product.strengths[0] }}.</li>
            <li><span class="font-medium text-accent-ink">À savoir :</span> {{ product.limits[0] }}.</li>
          </ul>
        </div>
        <dl class="mt-6 grid grid-cols-2 gap-3">
          <div v-for="[k, v] in product.keySpecs" :key="k" class="rounded-2xl bg-surface px-4 py-3 shadow-card">
            <dt class="text-xs text-muted">{{ k }}</dt>
            <dd class="mt-0.5 font-semibold tracking-[-0.01em]">{{ v }}</dd>
          </div>
        </dl>
        <AffiliateDisclosure class="mt-6" :partner="partner?.name" />
        <div class="mt-7 flex flex-wrap items-center gap-4">
          <AmazonButton :asin="product.asin" size="lg" />
          <a v-if="partner" :href="partner.url" target="_blank" rel="sponsored nofollow noopener" class="press inline-flex items-center rounded-full border border-ink px-6 py-3.5 font-medium hover:bg-ink/5">Voir le prix chez {{ partner.name }}</a>
          <p class="text-xs leading-snug text-muted">{{ partner ? `Liens partenaires Amazon et ${partner.name}.` : 'Lien partenaire Amazon.' }}<br>Prix et disponibilité sur la page du marchand.</p>
        </div>
        <p class="mt-5 text-xs text-muted">Fiche rédigée par <NuxtLink to="/a-propos" class="underline underline-offset-2 hover:text-ink">{{ site.publisher.name }}</NuxtLink> · données vérifiées le {{ checked }}</p>
      </div>
    </section>

    <div class="mt-16 grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <article class="min-w-0">
        <h2 class="text-[1.6rem] font-semibold tracking-[-0.02em]">Que vaut {{ withArticle(product.name) }} ?</h2>
        <ContentBlocks class="mt-4" :blocks="product.verdict" />

        <div class="mt-10 grid gap-4 sm:grid-cols-2">
          <div class="rounded-[var(--radius-card)] bg-surface p-6 shadow-card">
            <h2 class="font-semibold">Quels sont ses points forts ?</h2>
            <ul class="mt-3 space-y-2.5 text-[0.95rem]">
              <li v-for="s in product.strengths" :key="s" class="flex gap-2.5"><span class="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-leaf" />{{ s }}</li>
            </ul>
          </div>
          <div class="rounded-[var(--radius-card)] bg-surface p-6 shadow-card">
            <h2 class="font-semibold">Quelles sont ses limites ?</h2>
            <ul class="mt-3 space-y-2.5 text-[0.95rem]">
              <li v-for="s in product.limits" :key="s" class="flex gap-2.5"><span class="mt-[0.45rem] size-1.5 shrink-0 rounded-full bg-accent" />{{ s }}</li>
            </ul>
          </div>
        </div>

        <h2 class="mt-14 text-[1.6rem] font-semibold tracking-[-0.02em]">Quelles sont ses caractéristiques ?</h2>
        <dl class="mt-4 divide-y divide-line overflow-hidden rounded-[var(--radius-card)] bg-surface shadow-card">
          <div v-for="[k, v] in product.specs" :key="k" class="grid grid-cols-[minmax(0,11rem)_1fr] gap-4 px-5 py-3 text-[0.95rem]">
            <dt class="text-muted">{{ k }}</dt><dd class="font-medium"><NuxtLink v-if="cat.specGuides?.[k]" :to="`/guides/${cat.specGuides[k]}`" class="underline underline-offset-2 hover:text-accent-ink">{{ v }}</NuxtLink><template v-else>{{ v }}</template></dd>
          </div>
        </dl>
        <p class="mt-3 text-xs text-muted">
          Source : <a :href="sourceHref" target="_blank" :rel="isAmazonSource ? 'sponsored nofollow noopener' : 'noopener'" class="underline underline-offset-2">{{ product.sourceLabel }}</a><template v-if="isAmazonSource && affiliateLinks"> (lien partenaire)</template>, vérifiée le {{ checked }}.
          Fiche documentaire : {{ site.name }} n’a pas testé cet appareil.
        </p>

        <h2 class="mt-14 text-[1.6rem] font-semibold tracking-[-0.02em]">Questions fréquentes</h2>
        <FaqList class="mt-4" :items="faq" />
      </article>

      <aside class="space-y-4 lg:sticky lg:top-24 lg:self-start">
        <div class="rounded-[var(--radius-card)] p-6" :style="{ background: cat.tint }">
          <p class="text-sm font-semibold">Pas sûr que ce soit le bon ?</p>
          <p class="mt-1.5 text-sm leading-relaxed text-ink/75">{{ guide ? 'Le guide explique les critères qui comptent vraiment pour ce choix.' : 'Les critères de choix sont détaillés sur la page de la rubrique.' }}</p>
          <NuxtLink v-if="guide" :to="`/guides/${guide.slug}`" class="press mt-4 inline-flex rounded-full bg-surface px-4 py-2 text-sm font-medium shadow-card">{{ guide.short }}</NuxtLink>
          <NuxtLink v-else :to="`/${cat.slug}`" class="press mt-4 inline-flex rounded-full bg-surface px-4 py-2 text-sm font-medium shadow-card">Comment choisir</NuxtLink>
        </div>
        <div class="rounded-[var(--radius-card)] bg-surface p-6 shadow-card">
          <p class="text-sm font-semibold">{{ product.name }}</p>
          <p class="mt-1 text-xs text-muted">{{ product.model }}</p>
          <AmazonButton class="mt-4 w-full" :asin="product.asin" />
          <a v-if="partner" :href="partner.url" target="_blank" rel="sponsored nofollow noopener" class="press mt-2 inline-flex w-full justify-center rounded-full border border-ink px-4 py-2.5 text-sm font-medium hover:bg-ink/5">Voir chez {{ partner.name }}</a>
          <p v-if="affiliateLinks || partner" class="mt-2 text-center text-xs text-muted">{{ partner ? 'Liens partenaires' : 'Lien partenaire' }}</p>
        </div>
      </aside>
    </div>

    <section v-if="alternatives.length" class="mt-20">
      <h2 class="text-[1.6rem] font-semibold tracking-[-0.02em]">Autres {{ cat.label.toLowerCase() }}</h2>
      <div class="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <ProductCard v-for="p in alternatives" :key="p.slug" :product="p" />
      </div>
    </section>
  </div>
</template>
