<script setup>
import { partnerNames } from '#shared/data/products.js'
</script>
<template>
  <SimplePage title="Notre méthode : le terrain décide, pas la fiche" meta-title="Notre méthode : le terrain décide" updated-at="2026-12-07" path="/methode" description="Comment Le Robot Idéal documente une tondeuse ou un robot de piscine : parcelle mesurée, guidage expliqué, valeur constructeur remise dans son contexte.">
    <p>Un robot de jardin est acheté pour une parcelle, pas pour un tableau de caractéristiques. Deux jardins de 800 m² peuvent exiger deux machines opposées selon la pente, les passages étroits et l'ombre. Le Robot Idéal décrit donc le terrain avant de présenter un modèle.</p>
    <p><strong>Transparence :</strong> les liens marchands de ce site sont affiliés à Amazon<template v-if="partnerNames.length"> et, sur certaines fiches, à {{ partnerNames.join(', ') }} via la plateforme Impact</template>. En tant que Partenaire Amazon, Le Robot Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Les pages qui en contiennent un le signalent avant le bouton. Le fonctionnement du financement est décrit sur la page <NuxtLink to="/affiliation">Affiliation</NuxtLink>.</p>
    <h2>1. La parcelle, mesurée et non estimée</h2>
    <p>Trois chiffres reviennent dans chaque guide : la surface réellement tondue (pas la surface du terrain, qui inclut maison, terrasse et massifs), la pente la plus forte, et la largeur du passage le plus étroit. S'y ajoutent les obstacles : arbres, jeux, mobilier, animaux.</p>
    <p>Une pente se mesure en pourcentage, avec un niveau et un mètre : hauteur divisée par distance horizontale. Un robot annoncé à 45 % ne monte pas 45 degrés — c'est 24°. La confusion est fréquente et coûte cher.</p>
    <h2>2. Trois guidages, trois contraintes</h2>
    <ul>
      <li><strong>Le fil périmétrique</strong> est prévisible et ne dépend ni du ciel ni du réseau. Il faut le poser, l'entretenir, et parfois le réparer.</li>
      <li><strong>Le RTK</strong> se positionne par satellite, avec ou sans antenne locale selon les modèles. Il demande une vue dégagée : sous les arbres ou entre des murs hauts, la précision se dégrade. Certains modèles ajoutent un abonnement cellulaire.</li>
      <li><strong>Le LiDAR</strong> cartographie sans satellite, ce qui règle le cas des zones ombragées. Il ne dispense pas de vérifier la surface utile annoncée.</li>
    </ul>
    <p>Nous indiquons le guidage de chaque modèle, et nous écrivons « non précisé » quand le fabricant ne documente pas la transmission ou le capteur. Nous ne déduisons jamais une capacité d'une valeur voisine.</p>
    <h2>3. Un maximum n'est pas une performance</h2>
    <p>Une pente maximale est mesurée sur herbe sèche et adhérente. Une surface maximale est une limite commerciale, pas une promesse de finition. Une autonomie en minutes ne dit rien du temps réellement passé à tondre une parcelle biscornue.</p>
    <p>Chaque valeur est donc reprise avec sa source et sa date, et les guides expliquent dans quelles conditions elle ne tient plus : herbe mouillée, terrain en dévers, zone encombrée.</p>
    <h2>4. Le coût sur trois saisons</h2>
    <p>Le prix d'achat n'est pas le coût. Il faut ajouter, selon le modèle : l'abonnement de connexion après la période offerte, le fil et ses connecteurs, les lames, la batterie à terme, l'hivernage. Nous listons ces postes quand le fabricant les documente, et nous écrivons « conditions non précisées » quand il ne le fait pas.</p>
    <h2>5. Ce qu'une vidéo d'essai ne montre pas</h2>
    <p>Les démonstrations sont filmées sur gazon préparé, par temps sec, sur une pelouse sans bordure. Elles ne montrent ni le comportement sur une pente humide, ni les finitions le long d'un mur, ni le bruit à 6 h du matin. Ces points sont traités comme des limites, pas comme des détails.</p>
    <h2>6. Ce que nous ne mettons pas en ligne</h2>
    <p>Aucun test que personne n'a réalisé, aucune note chiffrée sans protocole, aucun prix recopié d'une page marchande. Le site ne publie pas non plus de conseil d'installation électrique ni de traitement d'eau : la notice du fabricant et un professionnel priment.</p>
    <h2>7. Corrections</h2>
    <p>Les gammes changent vite, et une référence en fin de série peut rester en vente chez un revendeur. Nous signalons ces situations plutôt que de les masquer. Une erreur se signale par la <NuxtLink to="/contact">page Contact</NuxtLink> ; la correction est datée sur la page concernée.</p>
    <p><em>Méthode valable pour les deux rubriques : robots tondeuses et robots de piscine. Dernière révision : 7 décembre 2026.</em></p>
  </SimplePage>
</template>
