<script setup>
import { site } from '#shared/data/site.js'
defineProps({ partner: { type: String, default: '' } }) // marque dont le lien partenaire (Impact) est affiché sur la page
</script>

<template>
  <!-- Divulgation affiliée : à placer avant le premier lien partenaire de la page. -->
  <p class="text-sm text-muted">En tant que Partenaire Amazon, {{ site.name }} réalise un bénéfice sur les achats remplissant les conditions requises.<template v-if="partner"> Le lien vers le site {{ partner }} est aussi un lien partenaire (plateforme Impact) qui peut rémunérer le site.</template> Cela ne change pas le prix payé.</p>
</template>
