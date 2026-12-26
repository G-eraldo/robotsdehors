# Le Robot Idéal — suivi

## Fait (27/11/2026)
- [x] Socle Nuxt 4 SSR + Tailwind 4, design vert/bleu avec hero sombre (≠ DomoKlub et Le Climat Idéal).
- [x] 2 rubriques (robots tondeuses, robots de piscine) avec tableau comparatif, FAQ, JSON-LD.
- [x] 15 fiches produits, ASIN vérifiés un par un sur amazon.fr ; écarts entre sources signalés sur les fiches.
- [x] 4 guides (2 piliers + fil/sans fil, filaire/sans fil).
- [x] Pages de confiance, robots/sitemap/llms.txt, `check:content` et `check:seo` (29 pages OK).

## Pour mettre en ligne (à faire par l’éditeur)
- [x] Domaine `lerobotideal.fr` acheté (28/11/2026).
- [ ] Identifiant de suivi Amazon dédié (ex. `lerobotideal-21`), site ajouté au compte Partenaires.
- [x] Dépôt GitHub, mise en ligne, `NUXT_PUBLIC_SITE_LIVE=true`, Search Console (accueil indexé, vérifié le 23/12/2026).

## Avant le printemps (saison mars–juin)
- [x] Guides robot tondeuse et pente (07/12), hivernage du robot tondeuse (15/12).
- [x] Guide robot piscine hors-sol (15/12, 4 400 recherches/mois, KD 0) ; robots Intex ZX300 (tubulaires) et ZX500R ajoutés. ZX100 écarté (vendu en seconde main, fond seul).
- [ ] Guide installer un fil périmétrique (demande faible, après la saison piscine).
- [ ] Husqvarna Automower Aspire R4 (B0DNYJXJ89) repéré le 15/12, 1 seul en stock : à ajouter si le stock se confirme (fiche husqvarna.com à lire).
- [x] Station RTK du GOAT O600 : listée dans le colis par Ecovacs UK, pas par la fiche Amazon ni la page française (15/12). Formulation prudente sur la fiche.
- [ ] Contrôle mensuel des ASIN (nouveaux millésimes en février-mars).

## Plan de reprise (19/12/2026, mots-clés Bing + Google)
- [x] Lot 1, remise au propre (19/12) : Nuxt 4.7.1, Vue 3.5.47, audit sans faille (remplace la PR 1), au moins 3 liens reçus par fiche.
- [x] Lot 2, janvier-février (rédigé le 19/12/2026) : étoffer les guides piscine `quel-robot-piscine-choisir` et `robot-piscine-filaire-ou-sans-fil` (« robot piscine sans fil », Google 14 800).
- [ ] Lot 3, avant mars : guide par surface (1 000 / 2 000 m²), Husqvarna (Google 22 200) si un modèle est disponible et sourcé.

## Audit SEO (21/12/2026, branche `fix/audit-seo-decembre`)
- [x] 17 fiches liées depuis l’accueil et les tableaux ; titres, H1 et descriptions revus ; avis étoffés ; accords « l’Intex ».
- [x] Sources fabricant pour Worx, Gardena (notice : 10 % de pente le long du fil), Scuba S1 et EcoSurfer S2.
- [x] Hébergeur Vercel dans les mentions légales, chiffres « À propos » calculés, mobile (réponse avant l’illustration, boutons de 44 px, bandeau réduit).
- [ ] Source fabricant pour les deux Zodiac (site injoignable le 21/12) et le Wybot C1 (la page officielle décrit la version 2026).
- [ ] Téléphone de Vercel à confirmer pour les mentions légales ; photos officielles à demander aux marques.
- [ ] Après mise en ligne : demander l’indexation dans Search Console (accueil, Mammotion, Navimow, Dreame, Intex ZX300, Liberty 300).

## Guide pente et liens internes (26/12/2026, PR 25)
- [x] Guide pente enrichi, carte « Terrain en pente ? » sur l’accueil, section « plus de 35 % » dans la rubrique tondeuses ; en ligne le 26/12/2026, titre conservé.
- [x] Stock Amazon LUBA et Navimow, `lerobotideal-21` et mobile (375 px) contrôlés ; IndexNow envoyé le 26/12 (accueil, rubrique tondeuses, guide pente).
- [ ] Demander l’indexation dans Search Console : guide pente, rubrique tondeuses, accueil.
- [ ] Mesurer le guide pente à J+28 (23/01/2027), avant tout changement de titre.
- [x] Dreame A1 Pro (B0DR35G7P3) absent d’Amazon.fr, remplacé par l’A2 1200 (B0GH7HVQV4) : fiche, rubrique, guides et redirection 301 en ligne le 26/12/2026 (PR 26). Plus aucun robot de la sélection ne couvre 2 000 m² : à traiter dans R1.
- [ ] `check:tracking` échoue parfois : gtag.js appelle `googletagmanager.com/a`, hors liste blanche. Décider si cette requête est acceptable.
