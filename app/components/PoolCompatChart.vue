<script setup>
// Grille de compatibilité (bloc { chart: 'piscine-compat' }) lue dans la caractéristique « Type de piscine » des fiches citées.
import { productBySlug } from '#shared/data/products.js'

const props = defineProps({ products: { type: Array, required: true }, caption: { type: String, default: '' } })
const cols = ['Enterrée', 'Hors-sol rigide', 'Hors-sol souple']
const status = t => {
  const doubt = /selon/.test(t)
  return [
    /^Enterrée|enterrée/.test(t) ? 'oui' : 'non annoncé',
    doubt ? 'à vérifier' : /hors-sol à parois rigides|hors-sol$|Hors sol/.test(t) ? 'oui' : 'non annoncé',
    /Tubulaires Intex/.test(t) ? 'tubulaires Intex' : 'non annoncé'
  ]
}
const rows = props.products.map(slug => {
  const p = productBySlug(slug)
  const t = p.specs.find(s => s[0] === 'Type de piscine')[1]
  return { name: p.name, cells: status(t) }
})
const tone = { oui: 'bg-[#1f7a4a] text-white', 'tubulaires Intex': 'bg-[#1f7a4a] text-white', 'à vérifier': 'bg-[#f3e3c4] text-[#7a4a10]', 'non annoncé': 'bg-black/5 text-muted' }
</script>

<template>
  <figure class="my-6 rounded-[var(--radius-card)] bg-surface p-4 shadow-card sm:p-5">
    <div role="table" aria-label="Compatibilité annoncée par type de bassin" class="grid grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))] gap-1.5 text-xs sm:text-sm">
      <div role="row" class="contents">
        <span role="columnheader" />
        <span v-for="c in cols" :key="c" role="columnheader" class="px-1 pb-1 text-center font-semibold">{{ c }}</span>
      </div>
      <div v-for="r in rows" :key="r.name" role="row" class="contents">
        <span role="rowheader" class="self-center font-semibold">{{ r.name }}</span>
        <span v-for="(v, i) in r.cells" :key="i" role="cell" :class="tone[v]" class="rounded-md px-1 py-2 text-center">{{ v }}</span>
      </div>
    </div>
    <figcaption v-if="caption" class="mt-3 text-xs leading-relaxed text-muted">{{ caption }} Grille Le Robot Idéal, d’après le type de piscine indiqué sur chaque fiche.</figcaption>
  </figure>
</template>
