<script setup>
import { products, partnerNames } from '#shared/data/products.js'
import { guides } from '#shared/data/guides.js'
</script>
<template>
  <SimplePage title="À propos : des robots pour un jardin réel" meta-title="À propos : des robots pour un jardin réel" updated-at="2026-12-21" path="/a-propos" :description="`Édité par Gérald François : deux rubriques, ${products.length} fiches documentées, ${guides.length} guides de décision, et la mention claire des appareils non testés.`">
    <p>Gérald François, développeur web indépendant, édite Le Robot Idéal, un site français de guides d'achat sur les robots tondeuses et les robots de piscine. Le site s'occupe d'une seule famille d'achats : les machines qui travaillent dehors, sur une pelouse ou dans un bassin — la tonte d'abord, la piscine ensuite.</p>
    <p><strong>Transparence :</strong> le financement du site repose sur des liens partenaires Amazon<template v-if="partnerNames.length"> et, sur certaines fiches, {{ partnerNames.join(', ') }} via la plateforme Impact</template>. En tant que Partenaire Amazon, Le Robot Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Les pages concernées l'indiquent avant le premier bouton.</p>
    <h2>Le point de départ</h2>
    <p>Un robot tondeuse se choisit à partir de trois choses : la surface que l'on tond vraiment, la pente la plus rude, et les coins où la machine devra manœuvrer. Un robot de piscine se choisit à partir du bassin : hors sol ou enterré, forme, revêtement, type de filtration.</p>
    <p>Les fiches marchandes ne hiérarchisent pas ces contraintes. Un modèle peut afficher 1 000 m² et buter sur un passage de 60 cm ; un autre annoncer 45 % de pente et patiner sur herbe grasse. Le site remet ces limites au premier plan ; la <NuxtLink to="/methode">méthode</NuxtLink> détaille les critères, la page <NuxtLink to="/affiliation">Affiliation</NuxtLink> le financement.</p>
    <h2>Ce que le site publie</h2>
    <ul>
      <li><strong>Deux rubriques</strong> : robots tondeuses et robots de piscine.</li>
      <li><strong>{{ products.length }} fiches documentaires</strong>, avec les valeurs du fabricant ou, à défaut, de la fiche Amazon, leur source et leur date.</li>
      <li><strong>{{ guides.length }} guides</strong> de décision : pente, guidage, hivernage, type de bassin, filaire ou batterie.</li>
    </ul>
    <p>Les fiches indiquent quand un appareil n'a pas été utilisé. Aucune ne porte de note chiffrée, aucune ne raconte un essai qui n'a pas eu lieu.</p>
    <h2>Ce que le site évite</h2>
    <p>Recopier un prix qui change, classer un modèle sur une valeur non documentée, et se prononcer sur ce qui relève d'un professionnel : raccordement électrique, étanchéité, traitement de l'eau. Sur ces sujets, la notice et l'artisan priment.</p>
    <h2>Signaler une erreur</h2>
    <p>Une référence erronée, une pente mal recopiée, un modèle qui n'est plus vendu : la <NuxtLink to="/contact">page Contact</NuxtLink> existe pour ça. La correction est datée sur la page corrigée.</p>
    <p><em>Dernière révision : 21 décembre 2026.</em></p>
  </SimplePage>
</template>
