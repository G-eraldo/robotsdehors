<script setup>
import { site } from '#shared/data/site.js'
</script>

<template>
  <!-- Divulgation affiliée : à placer avant le premier lien partenaire de la page. -->
  <p class="text-sm text-muted">En tant que Partenaire Amazon, {{ site.name }} réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé.</p>
</template>
