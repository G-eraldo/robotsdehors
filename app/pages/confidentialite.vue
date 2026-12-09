<script setup>
import { site } from '#shared/data/site.js'
import { partnerNames } from '#shared/data/products.js'
const consent = useAnalyticsConsent()
</script>
<template>
  <SimplePage title="Confidentialité" path="/confidentialite" noindex :description="consent.enabled ? `Données personnelles et cookies sur ${site.name} : mesure d’audience seulement avec votre accord, journaux techniques et liens partenaires.` : `Données personnelles et cookies sur ${site.name} : aucun traceur, journaux techniques et liens partenaires Amazon.`">
    <template v-if="consent.enabled">
      <h2>Mesure d’audience, avec votre accord</h2>
      <p>{{ site.name }} n’affiche pas de publicité. Avec votre accord seulement, le site utilise Google Analytics 4 (Google Ireland Limited) pour compter les pages vues et les clics vers les marchands partenaires. Les signaux Google et la personnalisation publicitaire sont désactivés ; l’événement de clic transmet le marchand, l’emplacement du lien et la page, sans donnée d’identification saisie par vous.</p>
      <p>Sans accord, aucun script Google n’est chargé. Votre choix est conservé six mois dans votre navigateur ; en cas de retrait, les cookies <code>_ga</code> du site sont supprimés.</p>
      <p><button type="button" class="press rounded-full border border-line bg-surface px-5 py-2.5 text-sm font-medium" @click="consent.reopen">Modifier mon choix</button></p>
    </template>
    <template v-else>
      <h2>Pas de traceur sur ce site</h2>
      <p>{{ site.name }} ne dépose aucun cookie, n’utilise pas d’outil de mesure d’audience et n’affiche pas de publicité. Aucun bandeau de consentement n’est donc nécessaire.</p>
    </template>
    <h2>Journaux techniques</h2>
    <p>Le serveur enregistre des journaux techniques (adresse IP, page demandée, date) pour la sécurité et le bon fonctionnement. Ils sont conservés pour une durée limitée et ne sont pas utilisés à des fins commerciales.</p>
    <h2>Liens vers Amazon</h2>
    <p>Lorsque vous cliquez sur un lien partenaire, vous quittez le site. Amazon peut alors déposer ses propres cookies pour attribuer l’achat, selon sa politique de confidentialité.</p>
    <template v-if="partnerNames.length">
      <h2>Liens vers les fabricants</h2>
      <p>Les liens partenaires vers {{ partnerNames.join(', ') }} passent par la plateforme Impact. Après le clic, Impact et le site du fabricant peuvent déposer leurs propres cookies pour attribuer l’achat, selon leurs politiques de confidentialité.</p>
    </template>
    <h2>Vos droits</h2>
    <p>Pour toute question sur vos données : <a :href="`mailto:${site.publisher.email}`">{{ site.publisher.email }}</a>. Vous pouvez aussi saisir la CNIL.</p>
  </SimplePage>
</template>
