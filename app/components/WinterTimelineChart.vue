<script setup>
// Schéma original « calendrier d'hivernage » (bloc { chart: 'hivernage' }).
// Repères tirés des pages fabricants citées par le guide (lues le 15/12/2026) :
// Gardena : rentrer le robot fin octobre / début novembre, avant le gel.
// Worx : batterie chargée à 70–80 %, recharge tous les deux mois si possible.
// Husqvarna : pas de recharge sur la plupart des modèles, tous les trois mois sur certains anciens.
defineProps({ caption: { type: String, default: '' } })
const months = ['oct.', 'nov.', 'déc.', 'janv.', 'févr.', 'mars', 'avr.']
const W = 320, L = 78, R = 314, T = 30, row = 48
const x = m => L + (m / months.length) * (R - L) // m = mois depuis le 1er octobre (0 à 7)
const lanes = [
  { name: 'Tous', color: '#1f7a4a', band: [1, 5.5], text: 'Robot rangé : sec, hors gel' },
  { name: 'Gardena', color: '#2563a8', band: [0.75, 1.25], text: 'Rentrer avant le gel' },
  { name: 'Worx', color: '#b4531a', dots: [3, 5], text: 'Recharge tous les 2 mois' },
  { name: 'Husqvarna', color: '#6b4fa0', dots: [4], text: 'Anciens modèles : tous les 3 mois' }
]
const H = T + lanes.length * row + 20
const label = 'Calendrier d’hivernage d’octobre à avril. Gardena : rentrer le robot fin octobre ou début novembre, avant le gel. Robot rangé au sec et hors gel jusqu’au printemps. Worx : recharge de la batterie tous les deux mois. Husqvarna : recharge tous les trois mois sur certains modèles anciens seulement.'
</script>

<template>
  <figure class="my-6 rounded-[var(--radius-card)] bg-surface p-4 shadow-card sm:p-5">
    <svg :viewBox="`0 0 ${W} ${H}`" role="img" :aria-label="label" class="block h-auto w-full" font-family="inherit">
      <g font-size="11" fill="currentColor" opacity=".7">
        <template v-for="(m, i) in months" :key="m">
          <line :x1="x(i)" :x2="x(i)" :y1="T - 6" :y2="H - 20" stroke="currentColor" stroke-opacity=".12" />
          <text :x="x(i + 0.5)" :y="T - 12" text-anchor="middle">{{ m }}</text>
        </template>
      </g>
      <g v-for="(l, i) in lanes" :key="l.name" :transform="`translate(0 ${T + i * row})`">
        <text x="2" y="23" font-size="14" font-weight="600" :fill="l.color">{{ l.name }}</text>
        <rect v-if="l.band" :x="x(l.band[0])" y="8" :width="x(l.band[1]) - x(l.band[0])" height="20" rx="6" :fill="l.color" fill-opacity=".15" :stroke="l.color" stroke-width="1.5" />
        <circle v-for="d in l.dots || []" :key="d" :cx="x(d)" cy="18" r="7" :fill="l.color" />
        <text :x="L" y="44" font-size="13" :fill="l.color">{{ l.text }}</text>
      </g>
    </svg>
    <figcaption v-if="caption" class="mt-3 text-xs leading-relaxed text-muted">{{ caption }} Schéma Le Robot Idéal, d’après les pages d’assistance des fabricants.</figcaption>
  </figure>
</template>
