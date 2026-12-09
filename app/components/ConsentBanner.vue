<script setup>
const { enabled, bannerOpen, accept, refuse } = useAnalyticsConsent()
</script>

<template>
  <section v-if="enabled && bannerOpen" class="consent-banner fixed inset-x-0 bottom-0 z-50 border-t border-line bg-surface shadow-lift" role="region" aria-labelledby="consent-title">
    <div class="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-8">
      <div class="max-w-3xl">
        <h2 id="consent-title" class="text-sm font-semibold">Mesure d’audience</h2>
        <p class="mt-1 text-sm leading-relaxed text-muted">Avec votre accord, le site utilise Google Analytics pour compter les visites et les clics vers les marchands partenaires, sans publicité ni profilage. Vous pouvez changer d’avis à tout moment depuis la page <NuxtLink to="/confidentialite" class="underline underline-offset-2">Confidentialité</NuxtLink>.</p>
      </div>
      <div class="flex shrink-0 gap-2">
        <button type="button" class="press flex-1 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium sm:min-w-28 sm:flex-none" @click="refuse">Refuser</button>
        <button type="button" class="press flex-1 rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium sm:min-w-28 sm:flex-none" @click="accept">Accepter</button>
      </div>
    </div>
  </section>
</template>
