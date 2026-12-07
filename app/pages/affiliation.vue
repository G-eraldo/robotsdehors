<script setup>
import { partnerNames } from '#shared/data/products.js'
</script>
<template>
  <SimplePage title="Affiliation : le lien sert à voir le prix" meta-title="Affiliation : le lien sert à voir le prix" updated-at="2026-12-07" path="/affiliation" description="Programmes partenaires Amazon et Impact : ce que cela change à l&#x27;achat d&#x27;un robot, ce que cela ne change pas au choix du modèle, et pourquoi aucun prix n&#x27;est figé ici.">
    <p>Quand une fiche du Robot Idéal vous envoie vers Amazon, ce lien peut rémunérer le site. En tant que Partenaire Amazon, Le Robot Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Votre prix, lui, ne bouge pas : il est celui qu'affiche Amazon à ce moment-là.</p>
    <p v-if="partnerNames.length">Certaines fiches proposent aussi un lien vers le site du fabricant ({{ partnerNames.join(', ') }}). Ce lien passe par la plateforme d'affiliation Impact et peut rémunérer le site de la même façon ; il est signalé avant le bouton et porte la même mention.</p>
    <h2>Ce que le bouton fait, et ne fait pas</h2>
    <p>Il ouvre la page du marchand où figurent le prix, le stock, le vendeur et les conditions de retour. Il ne débloque aucune remise réservée, ne raccourcit aucun délai, ne modifie pas le service client. Si le produit ne vous convient pas, le retour se passe avec le marchand chez qui vous avez acheté, Amazon ou le fabricant, comme pour tout achat. La façon dont un modèle est retenu est expliquée dans la <NuxtLink to="/methode">méthode</NuxtLink>.</p>
    <p>Le bouton ne décide pas non plus de la place d'un modèle dans une rubrique : un robot est présenté parce qu'il correspond à un terrain, pas parce que sa commission est plus élevée.</p>
    <h2>Pourquoi le site ne recopie pas les prix</h2>
    <p>Un prix de robot change plusieurs fois par mois, parfois entre deux visites. Afficher un montant figé reviendrait à publier une information qui devient fausse sans que personne ne s'en aperçoive. Les pages décrivent donc ce qui ne bouge pas — surface, pente, guidage, autonomie, contenu de la boîte — et renvoient le prix au marchand.</p>
    <h2>Ce que le financement ne change pas</h2>
    <p>Les limites restent écrites, y compris celles qui peuvent faire renoncer : abonnement après la première année, station d'antenne à installer, pièces à changer. Aucun fabricant ne paie pour figurer ici, ne fournit de machine en échange d'un article, ni ne valide le texte avant publication.</p>
    <h2>Signaler un lien</h2>
    <p>Les liens partenaires portent <code>rel=&quot;sponsored&quot;</code> et sont annoncés près du bouton. Si un lien mène à un autre modèle que celui décrit — une variante, un lot, une référence voisine — la <NuxtLink to="/contact">page Contact</NuxtLink> permet de le signaler. C'est une correction prioritaire, parce qu'elle trompe au moment le plus coûteux : l'achat.</p>
    <h2>Questions fréquentes</h2>
    <p><strong>Le prix est-il identique si j'arrive par le site ?</strong> Oui. Amazon applique le même prix, que la visite vienne d'ici ou d'un accès direct.</p>
    <p><strong>Que touche le site ?</strong> Une part du montant des achats éligibles, fixée par le programme selon la catégorie. Le site ne voit ni votre nom, ni votre adresse, ni votre moyen de paiement.</p>
    <p><strong>Le modèle est en rupture, que faire ?</strong> Le suivi des stocks n'est pas assuré ici. Une fiche peut décrire un modèle momentanément indisponible ; la mention « fin de série » est ajoutée quand elle est connue.</p>
    <p><strong>Un fabricant peut-il acheter sa place ?</strong> Non. Le référencement dans une rubrique suit le terrain et le besoin, jamais un paiement.</p>
    <p><em>Dernière révision : 7 décembre 2026.</em></p>
  </SimplePage>
</template>
