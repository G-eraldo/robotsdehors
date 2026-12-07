<script setup>
// Schéma original « surface / pente » d’un guide (bloc { chart: 'surface-pente', products: [...] }).
// Chaque rectangle = enveloppe d’usage annoncée par le fabricant, lue dans la ligne du catalogue (product.envelope) :
// aucun chiffre saisi dans la page. Le pointillé vertical = surface conseillée, 20 % sous la recommandation.
import { productBySlug } from '#shared/data/products.js'
const props = defineProps({ products: { type: Array, required: true }, caption: { type: String, default: '' } })
const colors = ['#1f7a4a', '#b4531a', '#2563a8']
const items = props.products.map(productBySlug).filter(p => p?.envelope).map((p, i) => ({ ...p.envelope, name: p.name, color: colors[i % colors.length] }))
const fr = n => n.toLocaleString('fr-FR')
const W = 420, H = 300, L = 46, R = 408, T = 34, B = 250
const xMax = Math.ceil(Math.max(...items.map(i => i.surface)) * 1.1 / 100) * 100
const yMax = Math.ceil(Math.max(...items.map(i => i.slope)) * 1.1 / 10) * 10
const x = v => L + (v / xMax) * (R - L)
const y = v => B - (v / yMax) * (B - T)
const xStep = xMax > 800 ? 250 : 100
const xTicks = Array.from({ length: Math.floor(xMax / xStep) + 1 }, (_, i) => i * xStep)
const yTicks = Array.from({ length: Math.floor(yMax / 20) + 1 }, (_, i) => i * 20)
const label = items.map(i => `${i.name} : ${fr(i.surface)} m² recommandés, ${i.slope} % de pente dans la zone, ${i.edge} % en bordure`).join(' ; ')
</script>

<template>
  <figure v-if="items.length" class="my-6 rounded-[var(--radius-card)] bg-surface p-4 shadow-card sm:p-5">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="`Schéma surface et pente. ${label}.`" class="block h-auto w-full" font-family="inherit">
      <g font-size="11" fill="currentColor" opacity=".65">
        <template v-for="t in yTicks" :key="`y${t}`">
          <line :x1="L" :x2="R" :y1="y(t)" :y2="y(t)" stroke="currentColor" stroke-opacity=".12" />
          <text :x="L - 6" :y="y(t) + 4" text-anchor="end">{{ t }} %</text>
        </template>
        <text v-for="t in xTicks" :key="`x${t}`" :x="x(t)" :y="B + 16" text-anchor="middle">{{ fr(t) }}</text>
        <text :x="(L + R) / 2" :y="B + 34" text-anchor="middle">Surface (m²)</text>
        <text :x="12" :y="(T + B) / 2" text-anchor="middle" :transform="`rotate(-90 12 ${(T + B) / 2})`">Pente dans la zone</text>
      </g>
      <g v-for="i in items" :key="i.name">
        <rect :x="L" :y="y(i.slope)" :width="x(i.surface) - L" :height="B - y(i.slope)" :fill="i.color" fill-opacity=".1" :stroke="i.color" stroke-width="2" />
        <line :x1="x(i.surface * 0.8)" :x2="x(i.surface * 0.8)" :y1="B" :y2="y(i.slope)" :stroke="i.color" stroke-width="1.5" stroke-dasharray="5 4" />
        <line v-if="i.edge !== i.slope" :x1="L" :x2="x(i.surface)" :y1="y(i.edge)" :y2="y(i.edge)" :stroke="i.color" stroke-width="1.5" stroke-dasharray="2 3" />
        <text v-if="i.edge !== i.slope" :x="x(i.surface) - 6" :y="y(i.edge) + 14" text-anchor="end" font-size="11" :fill="i.color">bordure {{ i.edge }} %</text>
        <text :x="L + 6" :y="y(i.slope) - 20" font-size="12" font-weight="600" :fill="i.color">{{ i.name }}</text>
        <text :x="L + 6" :y="y(i.slope) - 6" font-size="11" :fill="i.color">{{ fr(i.surface) }} m² · {{ i.slope }} %{{ i.edge === i.slope ? ', bordure comprise' : '' }}</text>
      </g>
      <line :x1="L" :x2="L" :y1="T" :y2="B" stroke="currentColor" stroke-opacity=".5" />
      <line :x1="L" :x2="R" :y1="B" :y2="B" stroke="currentColor" stroke-opacity=".5" />
    </svg>
    <figcaption v-if="caption" class="mt-3 text-xs leading-relaxed text-muted">{{ caption }} Schéma Le Robot Idéal, d’après les notices des fabricants.</figcaption>
  </figure>
</template>
