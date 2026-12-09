# Le Robot Idéal

Site d’affiliation Amazon consacré aux robots tondeuses et robots de piscine. Nuxt 4 (SSR) + Tailwind CSS 4, contenus dans le code, déployé sur Dokploy.

## Démarrer

```sh
pnpm install
pnpm dev
```

Contrôles avant chaque mise en ligne :

```sh
pnpm check:content   # catalogue : slugs, ASIN, références croisées
pnpm build
pnpm check:seo       # démarre le serveur compilé et contrôle toutes les pages (title, H1, canonical, liens Amazon)
```

Garde-fou : `check:content` refuse un encadré produit (`{ offer: slug }`) hors catalogue, une page mère inconnue et un title ou une description de guide en double ; `check:seo` refuse un lien Amazon sans l’identifiant ou avec un autre, une page sans mention d’affiliation, un title ou une description en double, une page fille sans lien vers sa page mère (`parent`) et une page orpheline.

Garde-fou marchand (depuis le 07/12/2026) :
- `check:content`, pour chaque guide publié depuis le 07/12/2026 : un visuel utile est exigé (bloc `chart` tiré du catalogue ou bloc `image` aux droits confirmés). Chaque valeur chiffrée avec unité (m², %, °, dB, min, mm, cm, m, h, ans) doit figurer dans la ligne de catalogue d’un produit cité, dans la colonne de ce produit pour les tableaux, ou dans `editorialFigures` avec sa justification (marge éditoriale déclarée).
- `check:seo`, sur toutes les pages rendues : sont refusés un prix en euros, une promotion ou une réduction, une allégation de test (« non testé » reste permis), une image hébergée par Amazon et un ASIN hors catalogue.
- Contrôle de production en lecture seule : `CHECK_URL=https://lerobotideal.fr pnpm check:seo` exige l’identifiant `lerobotideal-21` sur chaque lien Amazon.

Après une mise en ligne vérifiée : `pnpm indexnow /chemin …` prévient Bing (IndexNow) des pages nouvelles ou modifiées.

## Où sont les contenus

- `shared/data/site.js` : identité, éditeur, rubriques et couleurs.
- `shared/data/products.js` : fiches produits (ASIN vérifiés le 27/11/2026, source et date sur chaque fiche).
- `shared/data/guides.js` : guides et contenu des pages rubriques (FAQ, tableau comparatif).
- `app/assets/css/main.css` : jetons du thème (bloc `@theme`).

Règles éditoriales (formation SEO) : une intention par page, réponse courte en tête, chiffres sourcés et datés, aucune note ni test inventé, aucun prix affiché, affiliation signalée, liens `rel="sponsored"`.

## Variables d’environnement (Dokploy)

```text
NUXT_PUBLIC_SITE_URL=https://lerobotideal.fr
NUXT_PUBLIC_SITE_LIVE=true        # false = recette (noindex, robots.txt bloquant, sitemap vide)
NUXT_PUBLIC_AMAZON_TAG=xxxxx-21   # identifiant de suivi propre à ce site
NUXT_PUBLIC_GA4_ID=G-F5T90LE8VH   # ID de mesure GA4 (public) ; vide = aucune mesure ni bannière
```

Sans `NUXT_PUBLIC_AMAZON_TAG`, les boutons Amazon ne s’affichent pas en production.
Sans `NUXT_PUBLIC_GA4_ID`, aucun script Google n’est chargé et la bannière de consentement n’apparaît pas. Avec l’ID, GA4 ne se charge qu’après « Accepter » et envoie l’événement `affiliate_click` (paramètres `merchant`, `link_location`) à chaque clic vers un marchand.

### GA4 : mesures améliorées à désactiver

Le code envoie lui-même des URL nettoyées : pas de paramètres, référent du premier chargement réduit à son origine, chemins inconnus ramenés à `/404`. Les mesures améliorées de GA4 renverraient en parallèle les URL brutes. Dans GA4, ouvrir Administration › Flux de données › flux web › **Mesures améliorées** et désactiver l’interrupteur général. Le détail :

- **Pages vues** et **changements d’historique** : URL complètes, et `page_view` en double avec ceux du site.
- **Clics sortants** : URL marchandes complètes, identifiant partenaire compris, et clics en double avec `affiliate_click`.
- **Recherche sur le site** : termes saisis.
- **Défilements**, **interactions avec les formulaires**, **engagement vidéo**, **téléchargements de fichiers** : inutiles ici.

Sur la propriété « Le Robot Idéal » (flux 16511391721, `G-F5T90LE8VH`), l’interrupteur général est déjà désactivé. Il faut le revérifier après toute création de flux.

## Déploiement Dokploy

1. Créer un dépôt GitHub et pousser `main`.
2. Dans Dokploy : nouvelle application, source GitHub, build type **Dockerfile**, port **3000**.
3. Renseigner les variables ci-dessus (d’abord `SITE_LIVE=false` sur le domaine provisoire).
4. Ajouter le domaine `lerobotideal.fr` (+ `www` en redirection), HTTPS Let’s Encrypt.
5. Passer `NUXT_PUBLIC_SITE_LIVE=true`, redéployer, puis déclarer le site et `/sitemap.xml` dans Google Search Console et Bing Webmaster Tools.

Saison haute : mars à juin. Mettre en ligne dès que possible pour être indexé avant le printemps, et compléter les contenus en janvier-février.
