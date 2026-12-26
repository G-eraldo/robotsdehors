import { withArticle } from './products.js'

// Guides et contenus des pages rubriques. Méthode de choix ; aucun test revendiqué.
export const guides = [
  {
    "slug": "tondeuse-robot-pente",
    "featured": true,
    "category": "tondeuse",
    "kicker": "Guide",
    "short": "Robot tondeuse en pente",
    "title": "Robot tondeuse en pente : quel modèle pour 27, 45 ou 80 % ?",
    "metaTitle": "Robot tondeuse pente : quel modèle pour 27, 45 ou 80 % ?",
    "description": "45 % de pente, c’est 24°, pas 45°. Mesurez votre terrain en cinq minutes, puis comparez les limites annoncées de sept robots tondeuses, bordures comprises.",
    "answer": "Une pente se mesure en pourcentage, pas en degrés : 45 % correspond à 24°, et 80 % à 39°. Aucun robot de notre sélection n'atteint 45° (100 %). Le chiffre constructeur est un maximum sur terrain sec et adhérent ; la motricité, les pneus et l'herbe mouillée comptent autant que la valeur annoncée. Pour la transmission : la LUBA mini 2 AWD 1000 est annoncée à quatre roues motrices, le Navimow i205 AWD à trois roues motrices, et le Dreame A1 Pro ne la précise pas. « Comparatif documenté : produit non testé par la rédaction ».",
    "publishedAt": "2026-11-28",
    "updatedAt": "2026-12-26",
    "products": [
      "worx-landroid-plus-wr165e",
      "bosch-indego-m-plus-700",
      "gardena-sileno-life-1000",
      "segway-navimow-i205-awd",
      "ecovacs-goat-o600-rtk",
      "dreame-a1-pro",
      "mammotion-luba-mini-2-awd-1000"
    ],
    "body": [
      {
        "p": "Trois fiches pour une pente raide. Zone, bordure et transmission méritent d’être lues séparément avant de comparer."
      },
      {
        "table": {
          "head": [
            "Modèle",
            "Pente en zone",
            "Pente en bordure",
            "Surface",
            "Navigation",
            "Transmission",
            "Fiche"
          ],
          "rows": [
            [
              "Mammotion LUBA mini 2 AWD 1000",
              "80 % (38,6°)",
              "40 % (21,8°)",
              "1 000 m² recommandés",
              "RTK réseau + vision",
              "Roues motrices intégrales",
              "[Fiche](/robots-tondeuses/mammotion-luba-mini-2-awd-1000)"
            ],
            [
              "Segway Navimow i205 AWD",
              "45 % (24°), herbe sèche de 5 cm",
              "45 %",
              "500 m² recommandés",
              "RTK réseau + caméra",
              "3 roues motrices",
              "[Fiche](/robots-tondeuses/segway-navimow-i205-awd)"
            ],
            [
              "Dreame A1 Pro",
              "45 %",
              "Non publiée",
              "2 000 m² en mode efficacité",
              "LiDAR 3D",
              "Non précisée",
              "[Fiche](/robots-tondeuses/dreame-a1-pro)"
            ]
          ]
        }
      },
      {
        "p": "LUBA et Navimow : notices relues le 26 décembre 2026. Dreame : fiche relue le 26 décembre 2026."
      },
      {
        "chart": "surface-pente",
        "products": [
          "segway-navimow-i205-awd",
          "mammotion-luba-mini-2-awd-1000"
        ],
        "caption": "Surface annoncée et pente max en zone. LUBA et Navimow : fiches relues le 26 décembre 2026. La transmission n’est pas sur ce schéma."
      },
      {
        "offer": "mammotion-luba-mini-2-awd-1000"
      },
      {
        "offer": "segway-navimow-i205-awd"
      },
      {
        "p": "Vous hésitez entre les deux ? Voir [Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow)."
      },
      {
        "h2": "4x4 et terrain accidenté"
      },
      {
        "p": "Le terme « 4x4 » désigne en pratique une transmission intégrale, mais les fabricants n’emploient pas tous les mêmes mots. Voici ce que dit chaque fiche."
      },
      {
        "p": "La LUBA mini 2 AWD 1000 est annoncée « AWD (Four-Wheel-Drive) » sur la page Mammotion Europe, et « All-wheel-Drive (AWD) » dans sa notice (version 1.0, 01/2026, § 9.1). Le Navimow i205 AWD est annoncé « Trois roues motrices » sur la page Navimow France ; sa notice parle de « transmission intégrale ». Le Dreame A1 Pro ne précise pas sa transmission : sa fiche mentionne seulement des roues tout-terrain."
      },
      {
        "p": "La pente en zone n’est pas la pente en bordure. LUBA mini 2 : 80 % (38,6°) en zone, 40 % (21,8°) en bordure. Navimow i205 : 45 % (24°) en zone sur herbe sèche de 5 cm (page Navimow France, relue le 26 décembre 2026), et 45 % à la limite (notice rév. 260109-A). Dreame A1 Pro : 45 % en zone, bordure non publiée."
      },
      {
        "p": "Herbe humide : la page Navimow France (relue le 26 décembre 2026) réserve les 45 % à une herbe sèche de 5 cm. Les trois fiches ne donnent aucun chiffre pour l’herbe mouillée. Le § 7 rappelle déjà que les constructeurs mesurent sur un terrain sec."
      },
      {
        "p": "Guidage : LUBA mini 2, RTK réseau + vision. Navimow i205, RTK réseau + caméra, antenne fournie et facultative (à poser seulement sans RTK réseau). Dreame A1 Pro, LiDAR 3D. Aucune de ces fiches ne donne un chiffre de précision sous les arbres."
      },
      {
        "h2": "1. Pourcentage ou degrés : la confusion qui coûte cher"
      },
      {
        "p": "Une pente de 45 % monte de 45 cm sur 100 cm de distance horizontale. En degrés, cela fait 24,2°. La conversion est un simple arc tangente :"
      },
      {
        "table": {
          "head": [
            "Pente annoncée",
            "Angle réel",
            "Ce que ça représente"
          ],
          "rows": [
            [
              "27 %",
              "15,1°",
              "Pente douce, terrain de jardin classique"
            ],
            [
              "35 %",
              "19,3°",
              "Pente marquée mais courante"
            ],
            [
              "45 %",
              "24,2°",
              "Terrain franchement pentu"
            ],
            [
              "80 %",
              "38,7°",
              "Talus, butte, terrain très difficile"
            ]
          ]
        }
      },
      {
        "p": "La requête « tondeuse robot pente 45 degrés » est fréquente, et elle est piégeuse : un robot annoncé à 45 % ne monte pas une pente à 45°. Il lui faudrait 100 %. Les fabricants qui communiquent en degrés utilisent souvent la même valeur commerciale, ce qui entretient la confusion."
      },
      {
        "h2": "2. Pente en zone ou pente en bordure : deux limites, pas une"
      },
      {
        "p": "Certains constructeurs publient deux limites. La **zone de tonte** est la pente franchie en travail normal. La **bordure** est la pente tolérée le long du câble périphérique ou de la limite de zone, là où le robot ralentit, tourne et repart. À ne pas confondre avec le **disque de bordure** de 12 cm de la LUBA mini 2, qui est un organe de coupe."
      },
      {
        "p": "La seconde valeur est toujours la plus basse chez ceux qui la publient. Husqvarna donne 50 % en zone et 25 % le long du câble pour l'Automower 430X NERA, 70 % et 50 % pour la 435X AWD, 40 % et 15 % pour la 430X ([table Husqvarna](https://www.husqvarna.com/fr/assistance/optimisez-l-installation-de-votre-automower-sur-les-pentes-raides-ka-01431/)). Navimow annonce 30 % en zone et 10 % en bordure pour la i105, 45 % et 10 % pour la série H-VF ([spécifications Navimow](https://navimow.segway.com/pages/navimow-i-specs)). Mammotion publie 80 % et 40 % pour la LUBA mini 2 AWD 1000 ([notice, § 9.1](https://assets.eu.ctfassets.net/n0e6ajgmrw5w/2G8eWw8DimhQHdFGvcTZEE/73310abf9eaddde9e9a44d4dc46efbde/LUBA_mini_2_AWD_1000_User_Manual_v1.0_EN_202601-2.pdf))."
      },
      {
        "p": "**Règle de décision** : comparez la valeur de bordure à la pente mesurée le long de votre limite, et la valeur de zone à la partie la plus raide de la pelouse. Une pelouse à 30 % avec une limite à 20 % disqualifie un robot donné pour 45 % en zone et 10 % en bordure."
      },
      {
        "h2": "3. Mesurer sa pente en cinq minutes"
      },
      {
        "p": "La méthode la plus simple ne demande qu'un niveau et un mètre :"
      },
      {
        "p": "pente (%) = hauteur (cm) ÷ distance horizontale (cm) × 100. Exemple : 60 cm de montée sur 300 cm de longueur = 20 %."
      },
      {
        "p": "Mesurez **la partie la plus raide**, pas la moyenne du terrain : c'est là que le robot patinera ou s'arrêtera. Un téléphone avec un niveau à bulle donne des degrés, à convertir ensuite (tableau ci-dessus). Refaites la mesure à l'endroit où l'herbe reste humide plus longtemps : c'est souvent la même zone, et c'est celle qui décidera de l'achat."
      },
      {
        "h2": "4. Les sept robots et leur limite annoncée"
      },
      {
        "table": {
          "head": [
            "Modèle",
            "Guidage",
            "Surface max",
            "Pente max",
            "Transmission",
            "Coupe",
            "Bruit",
            "Pente en bordure"
          ],
          "rows": [
            [
              "[Worx Landroid Plus WR165E](/robots-tondeuses/worx-landroid-plus-wr165e)",
              "Fil périmétrique",
              "500 m²",
              "35 %",
              "2 roues motrices",
              "18 cm",
              "67 dB (page Worx, mesure non précisée)",
              "Non publiée ([page Worx](https://eu.worx.com/fr-fr/robot-tondeuse-landroid-s-robot-tondeuse-pour-pelouses-jusqua-500-m2-wr165e/), 21/12/2026)"
            ],
            [
              "[Bosch Indego M+ 700](/robots-tondeuses/bosch-indego-m-plus-700)",
              "Fil + cartographie",
              "700 m²",
              "27 %",
              "Non précisée",
              "19 cm",
              "63 dB",
              "Non publiée ([fiche Bosch](https://www.bosch-presse.de/pressportal/de/en/autonomous-lawn-care-for-medium-and-large-gardens-bosch-robotic-lawnmowers-indego-m-700-and-indego-m-700-207232.html), 07/12/2026)"
            ],
            [
              "[Gardena SILENO life 1000](/robots-tondeuses/gardena-sileno-life-1000)",
              "Fil périmétrique",
              "1 000 m²",
              "35 %",
              "Non précisée",
              "22 cm",
              "58 dB(A) garantis (puissance, notice)",
              "10 % ([notice Gardena, § 8.1](https://content.tdr.dss.husqvarnagroup.net/pub000082233/doc000150014), 21/12/2026)"
            ],
            [
              "[Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd)",
              "RTK réseau + caméra, sans fil ; antenne fournie, facultative",
              "500 m²",
              "45 %",
              "3 roues motrices",
              "18 cm",
              "59 dB(A) (puissance LWA, notice)",
              "45 % ([notice Navimow i2 AWD, § 2.3](https://navimow-support.zendesk.com/hc/en-us/article_attachments/55040459175193), 07/12/2026)"
            ],
            [
              "[Ecovacs GOAT O600 RTK](/robots-tondeuses/ecovacs-goat-o600-rtk)",
              "RTK + vision",
              "600 m²",
              "45 %",
              "Non précisée",
              "Non confirmée",
              "58 dB",
              "Non publiée ([page Ecovacs](https://www.ecovacs.com/fr/goat-robotic-lawn-mower/goat-o600-rtk), 07/12/2026)"
            ],
            [
              "[Dreame A1 Pro](/robots-tondeuses/dreame-a1-pro)",
              "LiDAR 3D, ni fil ni RTK",
              "2 000 m²",
              "45 %",
              "Non précisée",
              "22 cm",
              "Non communiqué",
              "Non publiée ([page Dreame](https://fr.dreametech.com/products/robot-tondeuse-dreame-a1-pro), 07/12/2026)"
            ],
            [
              "[Mammotion LUBA mini 2 AWD](/robots-tondeuses/mammotion-luba-mini-2-awd-1000)",
              "RTK réseau + 3 caméras",
              "1 000 m²",
              "80 % annoncés",
              "Roues motrices intégrales",
              "20 cm + bordure 12 cm",
              "64 dB (puissance LWA, notice) ; la page Mammotion affiche 58 dB sans préciser la mesure",
              "40 % (21,8°) ([notice, § 9.1](https://assets.eu.ctfassets.net/n0e6ajgmrw5w/2G8eWw8DimhQHdFGvcTZEE/73310abf9eaddde9e9a44d4dc46efbde/LUBA_mini_2_AWD_1000_User_Manual_v1.0_EN_202601-2.pdf), 07/12/2026)"
            ]
          ]
        }
      },
      {
        "p": "Trois précautions de lecture. **« Non publiée » ne veut pas dire zéro** : la valeur est absente de la source consultée, ce n'est ni une autorisation ni une interdiction. Ensuite, **« transmission non précisée » n'est pas un oubli** : sans mention de roues motrices, la motricité ne se déduit pas de la fiche. Enfin, les **deux modèles à motricité intégrale documentée** affichent 45 % et plus ; pour les deux autres à 45 %, la transmission n'est pas documentée par le fabricant, et rien ne permet de la supposer."
      },
      {
        "h2": "5. Quelle paire zone / bordure selon votre pente"
      },
      {
        "p": "Le tableau part de votre pente mesurée et indique la paire de valeurs à exiger, avec les modèles dont le constructeur publie les deux chiffres. Il ne dit rien de la transmission : elle ne se déduit pas d'un pourcentage."
      },
      {
        "table": {
          "head": [
            "Votre pente mesurée",
            "Zone / bordure à exiger",
            "Modèles documentés dans cette bande"
          ],
          "rows": [
            [
              "Jusqu'à 20 % (11,3°)",
              "30 % en zone, et une bordure au moins égale à la pente de votre limite",
              "Navimow i105 (30 % / 10 %) et Gardena SILENO life 1000 (35 % / 10 %) si la limite reste sous 10 % ; Automower 405X à 450X (40 % / 15 %)"
            ],
            [
              "20 à 35 % (11,3 à 19,3°)",
              "40 à 50 % en zone, 15 à 25 % en bordure selon votre limite",
              "Automower 430X (40 % / 15 %), 430X NERA (50 % / 25 %)"
            ],
            [
              "35 à 45 % (19,3 à 24,2°)",
              "70 % en zone, 50 % en bordure",
              "Automower 435X AWD (70 % / 50 %) ; Navimow série H-VF (45 % / 10 %) seulement si la limite reste sous 10 %"
            ],
            [
              "Au-delà de 45 % (24,2°)",
              "80 % en zone ; une seule bordure publiée dans cette bande",
              "Mammotion LUBA mini 2 AWD 1000 (80 % / 40 %) ; LUBA 3 AWD (80 % en zone, bordure non publiée)"
            ]
          ]
        }
      },
      {
        "h2": "6. Le gagnant par usage"
      },
      {
        "table": {
          "head": [
            "Votre terrain",
            "Robot",
            "Pourquoi"
          ],
          "rows": [
            [
              "Plat ou légère pente, jusqu'à 500 m², budget serré",
              "Worx Landroid Plus WR165E",
              "Fil et 35 %, aucun abonnement, batterie partagée avec l'outillage Worx"
            ],
            [
              "Jusqu'à 700 m², pente douce (≤ 27 %), tonte régulière",
              "Bosch Indego M+ 700",
              "Tonte en lignes parallèles plutôt qu'aléatoire"
            ],
            [
              "Jusqu'à 1 000 m², pente ≤ 35 % (10 % en bordure), pas d'appli",
              "Gardena SILENO life 1000",
              "Grande surface filaire simple ; vérifier la disponibilité, gamme en fin de cycle"
            ],
            [
              "30 à 45 %, petit jardin, sans installation de fil",
              "Segway Navimow i205 AWD",
              "3 roues motrices, sans fil ; antenne seulement sans RTK réseau ; 4G payante après un an"
            ],
            [
              "45 %, jardin encombré (jeux, mobilier, animaux)",
              "Ecovacs GOAT O600 RTK",
              "Détection d'obstacles par caméra ; vérifier si la station RTK est fournie"
            ],
            [
              "45 %, grand terrain sous les arbres",
              "Dreame A1 Pro",
              "LiDAR : ne dépend ni du GPS ni du réseau ; module cellulaire en option"
            ],
            [
              "Au-delà de 45 %, talus",
              "Mammotion LUBA mini 2 AWD",
              "80 % annoncés dans la zone de tonte, 40 % en bordure, roues intégrales ; valeur constructeur, pas un essai"
            ]
          ]
        }
      },
      {
        "h2": "7. Ce qui compte au-delà du chiffre"
      },
      {
        "p": "**L'adhérence réelle.** Un robot annoncé à 45 % peut patiner sur herbe grasse, sur terre meuble après la pluie ou en tonte transversale. Les constructeurs mesurent sur un terrain sec et préparé. Si votre pente est humide, prévoyez une marge : un robot donné pour 45 % sur une pente à 35 % est plus crédible qu'un 35 % sur une pente à 35 %."
      },
      {
        "p": "**Le sens de tonte.** Un robot qui attaque la pente en diagonale la monte mieux qu'en montée frontale, mais laisse des traces. Les modèles AWD gèrent ces trajectoires ; les autres peuvent nécessiter un réglage manuel des zones."
      },
      {
        "p": "**Le guidage et son environnement.** Le RTK a besoin de voir le ciel : sous des arbres ou entre des murs hauts, la précision se dégrade. Le LiDAR du Dreame A1 Pro contourne cette limite, au prix d'un robot plus volumineux. Le fil reste le plus prévisible, mais il faut le poser — comptez une demi-journée sur un terrain simple."
      },
      {
        "p": "**Le coût caché du sans-fil.** Le positionnement par réseau cellulaire suppose un abonnement après la période offerte : chez Navimow, Connect+ est offert un an puis payant (tarif sur le site du fabricant), et l’antivol exige ce service actif ; 4G incluse trois ans chez Mammotion sans conditions précisées ensuite, module cellulaire en option chez Dreame. Le filaire n'a pas cette ligne de dépense, mais il a le fil."
      },
      {
        "p": "**La sécurité.** Sur une pente forte, un robot qui glisse sort de sa zone. Vérifiez la présence d'un capteur de limite, d'une alarme de levage et d'un code PIN ; ce sont les points qui protègent aussi contre le vol."
      },
      {
        "h2": "8. Talus, bordures et zones à exclure"
      },
      {
        "p": "Quand la pente dépasse la valeur constructeur, il ne reste pas de réglage miracle. Husqvarna recommande d'isoler les zones trop inclinées en créant des zones d'exclusion autour des pentes situées au-delà de la limite du câble ([table Husqvarna](https://www.husqvarna.com/fr/assistance/optimisez-l-installation-de-votre-automower-sur-les-pentes-raides-ka-01431/))."
      },
      {
        "ul": [
          "**Zone d'exclusion** : la pente trop raide sort du programme, le robot tond le reste.",
          "**Talus laissé hors limite** : la limite passe en haut ou en bas du talus, la bande raide reste à la débroussailleuse.",
          "**Cas mixte** : une pelouse à 20 % avec une limite à 25 % le long d'un muret. La zone passe pour la plupart des modèles, la bordure non : c'est elle qui décide."
        ]
      },
      {
        "h2": "9. Questions fréquentes"
      },
      {
        "p": "**Un robot tondeuse peut-il monter 45 degrés ?** Non. 45° = 100 % de pente, et aucun modèle documenté ici n'y arrive : la valeur la plus haute est 80 % (38,7°) en zone chez Mammotion. Un robot annoncé à 45 % affronte 24,2°."
      },
      {
        "p": "**Jusqu'à quelle pente avec un robot filaire ?** Les trois filaires de la sélection sont donnés pour 27 à 35 %. Au-delà, il faut regarder du côté des modèles AWD."
      },
      {
        "p": "**Faut-il forcément un AWD ?** Pas sous 30 %. Au-delà, la motricité devient le critère principal, avant la surface et l'autonomie."
      },
      {
        "p": "**Et si l'herbe est mouillée ?** La pente maximale annoncée ne tient plus. Soit vous tondez plus souvent et plus court pour limiter la glissance, soit vous prenez une marge importante sur le chiffre constructeur."
      },
      {
        "p": "**Où installer une station RTK ?** Dégagée, avec vue sur la zone de tonte, à l'écart des arbres et des murs. Sur certains modèles, la présence de la station dans la boîte n'est pas précisée : à vérifier avant l'achat."
      },
      {
        "p": "**Un robot peut-il tondre un talus sans le tondre en travers ?** Oui, en le traitant en zones ou en le laissant en bordure. À configurer dans l'application, et à valider sur votre terrain : c'est le genre de réglage qui ne se lit pas sur une fiche."
      },
      {
        "p": "**Quelle pente maximale en bordure ?** Elle dépend du modèle et reste plus basse que la zone chez les constructeurs qui la publient : 10 % sur les Navimow i105 et série H-VF et sur la Gardena SILENO life, 15 % sur les Automower 405X à 450X, 25 % sur la 430X NERA, 50 % sur la 435X AWD, 40 % sur la LUBA mini 2 AWD 1000. Exception notable : 45 % en zone comme en bordure sur le Navimow i205 AWD. Pour quatre des sept robots de la sélection : non publiée."
      },
      {
        "p": "**Quelle pente pour la station RTK ?** Non publiée par les constructeurs consultés. La notice de la LUBA mini 2 AWD 1000 demande pour la station de charge une surface plane, sans pente marquée, sans donner de chiffre."
      },
      {
        "p": "**Que faire d'un talus trop raide ?** L'isoler par une zone d'exclusion, ou faire passer la limite en haut ou en bas du talus et le laisser à la débroussailleuse. Aucun réglage d'application ne rend praticable une pente que le constructeur exclut."
      },
      {
        "h2": "Sources"
      },
      {
        "ul": [
          "Fiches produit Le Robot Idéal des sept modèles cités, valeurs reprises des sites fabricants et d'Amazon.fr, vérifiées le 27/11/2026.",
          "Conversion pourcentage → degrés : arctangente (45 % = 24,2°, 80 % = 38,7°), calcul arithmétique.",
          "Husqvarna, [« Optimisez l'installation de votre Automower sur les pentes raides »](https://www.husqvarna.com/fr/assistance/optimisez-l-installation-de-votre-automower-sur-les-pentes-raides-ka-01431/) (page modifiée le 11/02/2026) : pente en zone et le long du câble par modèle, zones d'exclusion ; consultée le 07/12/2026.",
          "Segway Navimow, [spécifications de la gamme i](https://navimow.segway.com/pages/navimow-i-specs) : « Maximum Slope Ability » et « Maximum Slope Performance at Boundary » (i105, i108, H-VF) ; [page i2 AWD](https://fr.navimow.com/products/navimow-i2-awd-robot-lawn-mower), 45 % ; [notice i2 AWD](https://navimow-support.zendesk.com/hc/en-us/article_attachments/55040459175193) (rév. 260109-A, § 2.3), 45 % en zone et 45 % à la limite ; consultées le 07/12/2026.",
          "Gardena, [aide « Wie groß darf die Steigung … »](https://help.gardena.com/hc/de/articles/4450576392732-Wie-gro%C3%9F-darf-die-Steigung-f%C3%BCr-den-GARDENA-M%C3%A4hroboter-maximal-sein) (en allemand) : 35 % dans la zone de travail pour la SILENO life, aucune valeur de bordure ; consultée le 07/12/2026. [Notice SILENO city / SILENO life](https://content.tdr.dss.husqvarnagroup.net/pub000082233/doc000150014) (en anglais, 20/08/2021, § 8.1) : 35 % en zone, 10 % le long du fil ; consultée le 21/12/2026.",
          "Mammotion, [page LUBA 3 AWD](https://mammotion.com/pages/luba-3-awd-robot-lawn-mower) : 80 % (38,6°), aucune valeur de bordure ; consultée le 07/12/2026.",
          "Pages fabricant des sept robots de la sélection (liens dans la colonne « Pente en bordure ») : aucune ne publie de pente en bordure ; les notices Mammotion, Navimow i2 AWD et Gardena la publient ; consultées les 07/12/2026 et 21/12/2026.",
          "Mammotion LUBA mini 2 AWD 1000 : [notice officielle en anglais](https://assets.eu.ctfassets.net/n0e6ajgmrw5w/2G8eWw8DimhQHdFGvcTZEE/73310abf9eaddde9e9a44d4dc46efbde/LUBA_mini_2_AWD_1000_User_Manual_v1.0_EN_202601-2.pdf) (version 1.0 de 01/2026, § 9.1), « Max Slope inside Task Area 80 % (38.6°) » et « Max Slope at Edge 40 % (21.8°) », § 3.2 pour la station de charge, consultée le 07/12/2026.",
          "Conditions d'abonnement Navimow (Connect+ offert un an, puis payant ; antivol soumis à un service 4G actif) : [page Navimow i2 AWD](https://fr.navimow.com/products/navimow-i2-awd-robot-lawn-mower) et notice i2 AWD, § 4.4, relues le 07/12/2026. Aucun tarif n’est repris ici.",
          "Dreame, [fiche A1 Pro](https://fr.dreametech.com/products/robot-tondeuse-dreame-a1-pro) : pente 45 % (24°), surface 2 000 m² en mode efficacité, 1 000 m² par 24 h en standard, transmission non précisée ; consultée le 26 décembre 2026.",
          "Mammotion, [page LUBA mini 2 AWD 1000](https://eu.mammotion.com/products/luba-mini-2-awd-1000-robot-lawn-mower) : « AWD (Four-Wheel-Drive) » ; consultée le 26 décembre 2026."
        ]
      },
      {
        "p": "*Le Robot Idéal n'a pas testé ces appareils. Les pentes indiquées sont des valeurs constructeur, pas des mesures ; aucune tonte n'a été réalisée sur terrain pentu pour ce guide.*"
      },
      {
        "p": "Pour le choix des critères dans l'ordre : [quel robot tondeuse choisir](/robots-tondeuses), et pour la technologie de guidage : [avec ou sans fil périmétrique](/guides/robot-tondeuse-avec-ou-sans-fil)."
      }
    ]
  },
  // ——— Comparatif de marques (sous-silo « sans fil », page mère : robot-tondeuse-avec-ou-sans-fil) ———
  // Révision du 07/12/2026 après relecture : chiffres alignés sur les notices fabricant (Navimow i2 AWD rév. 260109-A,
  // Mammotion LUBA mini 2 AWD 1000 v1.0 01/2026). coherence: true → check-content exige que chaque chiffre de la page
  // figure dans la ligne de catalogue d’un des deux produits, ou dans editorialFigures avec sa justification.
  {
    slug: 'mammotion-ou-segway-navimow', category: 'tondeuse', parent: 'robot-tondeuse-avec-ou-sans-fil', coherence: true,
    kicker: 'Comparatif', short: 'Mammotion ou Navimow ?',
    title: 'Mammotion ou Segway Navimow : LUBA mini 2 AWD ou i205 AWD ?',
    metaTitle: 'Mammotion ou Segway Navimow : lequel choisir ?',
    description: 'LUBA mini 2 AWD 1000 contre Navimow i205 AWD : surface, pente, bruit, antenne, antivol et abonnement, d’après les notices des fabricants.',
    publishedAt: '2026-12-07', updatedAt: '2026-12-07',
    answer: 'Jusqu’à 400 m² environ et 45 % de pente : le Segway Navimow i205 AWD, plus silencieux, avec alarmes antivol sonores tant que la 4G est active. Au-delà de 400 m² environ, au-delà de 45 % de pente ou avec beaucoup de bordures à finir : le Mammotion LUBA mini 2 AWD 1000. Les deux corrigent leur position par le réseau mobile : vérifiez la couverture 4G au fond du jardin.',
    // Chiffres propres à la page, absents du catalogue : chacun avec sa justification (contrôlé par check-content).
    editorialFigures: {
      '400 m²': 'surface conseillée : 500 m² recommandés par Navimow moins la marge de 20 à 30 % du hub /robots-tondeuses',
      '800 m²': 'surface conseillée : 1 000 m² recommandés par Mammotion moins la même marge',
      '20 %': 'bas de la marge de surface du hub /robots-tondeuses',
      '30 %': 'haut de la marge de surface du hub /robots-tondeuses'
    },
    products: ['mammotion-luba-mini-2-awd-1000', 'segway-navimow-i205-awd'],
    body: [
      { p: 'Données fabricant (pages produit et notices) relevées le 7 décembre 2026. Le Robot Idéal n’a testé aucun des deux robots : voir [notre méthode](/methode).' },
      { h2: 'Le match en un tableau' },
      { table: { head: ['', 'Mammotion LUBA mini 2 AWD 1000', 'Segway Navimow i205 AWD'], rows: [
        ['Surface recommandée (fabricant)', '**1 000 m²**', '500 m²'],
        ['Surface conseillée (marge de 20 à 30 %)', '**800 m² environ**', '400 m² environ'],
        ['Pente maximale dans la zone', '**80 % (38,6°)**', '45 % (24°)'],
        ['Pente maximale en bordure', '40 % (21,8°)', '**45 %**'],
        ['Transmission', 'Intégrale', '3 roues motrices'],
        ['Guidage', 'RTK réseau + vision 3 caméras', 'RTK réseau + vision'],
        ['Antenne RTK', 'Aucune', 'Fournie, à installer seulement sans RTK réseau dans votre zone'],
        ['Coupe', '20 cm + disque de bordure 12 cm', '18 cm'],
        ['Hauteur de coupe', '20 à 65 mm, réglée dans l’appli', '20 à 60 mm, réglage manuel'],
        ['Autonomie par charge', '**150 min**', '60 min (125 m²/h)'],
        ['Bruit (notices) : puissance LWA / pression LpA', '64 / 56 dB(A)', '**59 / 51 dB(A)**'],
        ['Réseau mobile', '**4G offerte 3 ans**', 'RTK réseau inclus ; 4G (Connect+) offerte 1 an'],
        ['Étanchéité', 'IPX6', 'IP66'],
        ['Garantie annoncée', '3 ans', '3 ans']
      ] } },
      { p: 'En gras, l’avantage net sur la ligne. **Bruit** : les deux notices donnent la même grandeur, avec la même incertitude de 3 dB, donc les chiffres se comparent. La page Mammotion affiche 58 dB sans préciser la mesure ; la valeur de 59 dB(A) de la page Navimow est sa puissance LWA.' },
      { h2: 'Où se place votre terrain' },
      { chart: 'surface-pente', products: ['segway-navimow-i205-awd', 'mammotion-luba-mini-2-awd-1000'], caption: 'Chaque rectangle couvre la surface recommandée et la pente maximale dans la zone annoncées par le fabricant. Le pointillé vertical marque la surface conseillée, 20 % plus bas (haut de notre marge de 20 à 30 %) ; le pointillé horizontal, la pente maximale en bordure. Placez le point de votre jardin : surface tondue et pente la plus raide.' },
      { h2: 'Pour qui chaque robot ?' },
      { offer: 'segway-navimow-i205-awd' },
      { offer: 'mammotion-luba-mini-2-awd-1000' },
      { h2: 'Les différences qui décident' },
      { h3: 'La surface : du simple au double' },
      { p: 'Navimow recommande le i205 AWD pour 500 m², Mammotion le LUBA mini 2 AWD 1000 pour 1 000 m². Nous retirons 20 à 30 % pour les recoins et la pousse de printemps ([même règle que notre sélection](/robots-tondeuses)) : 400 m² environ d’un côté, 800 m² environ de l’autre. L’autonomie suit : 60 min et 125 m²/h pour le Navimow, 150 min pour le Mammotion.' },
      { h3: 'La pente : zone et bordure' },
      { p: 'Dans la zone de tonte, le Mammotion est annoncé à 80 %, le Navimow à 45 %, mesuré par Navimow sur herbe sèche de 5 cm. Le long de la limite, l’ordre s’inverse : 45 % pour le Navimow, 40 % pour le Mammotion. Mesurez les deux endroits : la méthode est dans le guide [robot tondeuse en pente](/guides/tondeuse-robot-pente).' },
      { h3: 'Antivol : fonction par fonction' },
      { table: { head: ['Fonction (notices)', 'Mammotion LUBA mini 2 AWD 1000', 'Segway Navimow i205 AWD'], rows: [
        ['Localisation GPS du robot', 'Oui', 'Oui'],
        ['Sortie de la zone', 'Notification dans l’appli au-delà de 50 m', 'Alarme sonore et notification, rayon réglable'],
        ['Robot soulevé', 'Capteur de levage (arrêt de sécurité), alarme non décrite', 'Alarme sonore et notification'],
        ['Code PIN', 'Non décrit', 'Oui, pour arrêter une alarme ou éteindre le robot'],
        ['Condition', 'Non précisée', 'Service 4G actif']
      ] } },
      { p: 'Chez Navimow, l’antivol ne fonctionne qu’avec un service 4G actif : offert un an, il est payant ensuite. Mammotion offre trois ans de 4G et ne publie pas le tarif suivant sur la page du modèle.' },
      { h3: 'Bordures et finitions' },
      { p: 'Le Mammotion ajoute un disque de bordure de 12 cm. Selon Mammotion, il coupe à 5,5 cm des murs : moins de passages à la débroussailleuse le long des allées.' },
      { h2: 'À vérifier avant d’acheter' },
      { ul: [
        '**La couverture mobile.** Les deux corrigent leur position par le RTK réseau. Sans couverture, le Navimow peut utiliser l’antenne fournie ; la notice du Mammotion ne prévoit pas d’antenne. Autre option : un robot guidé par LiDAR comme le [Dreame A1 Pro](/robots-tondeuses/dreame-a1-pro).',
        '**Les arbres.** Les deux combinent RTK et caméras. Mammotion annonce un positionnement fiable sous les arbres et les avant-toits : c’est une promesse du fabricant.',
        '**Les autres modèles.** Navimow vend la même série en i206, i208 et i210 AWD, pour de plus grandes surfaces. Ils ne sont pas encore documentés ici. Pour choisir le guidage avant la marque : [robot tondeuse avec ou sans fil](/guides/robot-tondeuse-avec-ou-sans-fil).'
      ] },
      { h2: 'Questions fréquentes' },
      { p: '**Mammotion ou Navimow : lequel est le plus fiable ?** Aucune donnée de fiabilité publiée par une source indépendante n’est reprise ici. Les deux fabricants annoncent une garantie de 3 ans.' },
      { p: '**Faut-il installer l’antenne fournie avec le Navimow ?** Non, si le RTK réseau est disponible dans votre zone : la notice le présente comme recommandé, activé automatiquement et gratuit. L’antenne sert seulement là où il n’est pas disponible.' },
      { p: '**Lequel est le plus silencieux ?** Le Navimow, d’après les notices : puissance acoustique LWA de 59 dB(A) contre 64 dB(A) pour le Mammotion.' },
      { p: '**Que devient l’antivol après la période offerte ?** Chez Navimow, il exige un service 4G actif, offert un an puis payant. Chez Mammotion, la notice ne précise pas cette condition.' },
      { h2: 'Sources' },
      { ul: [
        'Segway Navimow, [notice i2 AWD en français](https://navimow-support.zendesk.com/hc/en-us/article_attachments/55040459175193) (rév. 260109-A) : § 2.3 (500 m², 125 m²/h, pente 45 % en zone et 45 % à la limite, LWA 59 dB(A) et LpA 51 dB(A), IP66), § 3.3 et 3.4 (RTK réseau recommandé et gratuit, antenne facultative), § 4.4 (alarmes de levage et de géobarrière, code PIN, 4G requise) ; relue le 07/12/2026.',
        'Segway Navimow, [page Navimow i2 AWD](https://fr.navimow.com/products/navimow-i2-awd-robot-lawn-mower) : 45 % (24°) sur herbe sèche de 5 cm, 3 roues motrices, 60 min par charge, 20 à 60 mm, 18 cm, Connect+ offert 1 an, contenu de la boîte, garantie ; consultée le 07/12/2026.',
        'Mammotion, [notice LUBA mini 2 AWD 1000](https://assets.eu.ctfassets.net/n0e6ajgmrw5w/2G8eWw8DimhQHdFGvcTZEE/73310abf9eaddde9e9a44d4dc46efbde/LUBA_mini_2_AWD_1000_User_Manual_v1.0_EN_202601-2.pdf) (v1.0, 01/2026) : § 9.1 (1 000 m², 80 % (38,6°) en zone, 40 % (21,8°) en bordure, 150 min, LWA 64 dB et LpA 56 dB, IPX6), § 5.4 (alerte au-delà de 50 m, suivi GPS) ; relue le 07/12/2026.',
        'Mammotion, [page LUBA mini 2 AWD 1000](https://fr.mammotion.com/products/robot-tondeuse-luba-mini-2-awd-1000) : disque de bordure à 5,5 cm des murs, 4G offerte 3 ans, garantie 3 ans, 58 dB affichés ; consultée le 07/12/2026.',
        'Fiches Le Robot Idéal du [Mammotion LUBA mini 2 AWD](/robots-tondeuses/mammotion-luba-mini-2-awd-1000) et du [Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd).'
      ] },
      { p: '*Comparatif documentaire : aucun des deux robots n’a été testé par Le Robot Idéal.*' }
    ]
  },
  // ——— Robots tondeuses ———
  {
    slug: 'robot-tondeuse-avec-ou-sans-fil', category: 'tondeuse', featured: true,
    kicker: 'Comparer', short: 'Avec ou sans fil ?',
    title: 'Robot tondeuse avec ou sans fil périmétrique ?',
    description: 'Fil, RTK avec antenne, RTK réseau, vision ou LiDAR : comment chaque robot sait où il est, et lequel convient à votre terrain.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-07',
    answer: 'Le fil reste le plus fiable sur un terrain simple et dégagé, mais demande une installation. Le sans-fil (RTK) évite la pose et tond en lignes, à condition d’avoir assez de ciel dégagé. Sous beaucoup d’arbres ou entre des murs, préférez un robot guidé par caméra ou LiDAR.',
    products: ['bosch-indego-m-plus-700', 'mammotion-luba-mini-2-awd-1000', 'ecovacs-goat-o600-rtk', 'dreame-a1-pro'],
    body: [
      { h2: 'Comment fonctionne le fil périmétrique ?' },
      { p: 'Un fil basse tension, posé au sol avec des cavaliers ou enterré, délimite la zone à tondre. Le robot le détecte et ne le franchit pas. C’est éprouvé et indépendant du ciel ou du réseau. En contrepartie : une pose qui prend du temps, et un fil qu’il faut réparer s’il est coupé par une bêche ou un scarificateur.' },
      { h2: 'Qu’est-ce que le RTK ?' },
      { p: 'Le RTK corrige la position satellite pour atteindre une précision de quelques centimètres. Deux variantes : une **antenne** à installer chez vous, ou une **correction par le réseau** mobile (NRTK), sans antenne. Dans les deux cas, le robot a besoin de voir une bonne part du ciel. Grands arbres, murs hauts ou abri de jardin peuvent créer des zones où il perd sa précision.' },
      { h2: 'Et les robots à caméra ou LiDAR ?' },
      { p: 'Certains robots se repèrent avec des caméras ou un LiDAR (un capteur laser qui mesure les distances). Ils n’ont pas besoin du ciel, ce qui les rend intéressants sous les arbres. Beaucoup de modèles récents combinent RTK et vision pour cumuler les avantages.' },
      { table: { head: ['Votre terrain', 'Guidage conseillé'], rows: [
        ['Pelouse simple, dégagée, une seule zone', 'Fil périmétrique ou RTK'],
        ['Plusieurs zones, envie de ne rien poser', 'RTK (antenne ou réseau)'],
        ['Beaucoup d’arbres, murs hauts', 'Vision ou LiDAR, ou RTK + vision'],
        ['Couverture mobile faible au jardin', 'Fil, RTK avec antenne ou LiDAR (pas de RTK réseau)']
      ] } },
      { h2: 'Quels coûts prévoir après l’achat ?' },
      { ul: ['**Abonnement cellulaire** sur certains modèles connectés en 4G, parfois gratuit la première année seulement.', '**Lames** de rechange, à changer régulièrement.', '**Fil et cavaliers** supplémentaires si vous agrandissez la zone.'] },
      { h2: 'Sans fil : quelle marque ?' },
      { p: 'Vous avez choisi le sans-fil et hésitez entre deux marques ? Notre comparatif [Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow) oppose le LUBA mini 2 AWD 1000 et le i205 AWD : surface, pente, antivol et abonnement.' }
    ]
  },

  {
    slug: 'hivernage-robot-tondeuse', category: 'tondeuse',
    kicker: 'Entretien', short: 'Hivernage',
    title: 'Hivernage du robot tondeuse : robot, batterie et station',
    metaTitle: 'Hivernage robot tondeuse : les bons gestes',
    description: 'Ranger son robot tondeuse pour l’hiver : nettoyage, charge de la batterie, station dedans ou dehors. Ce que disent Gardena, Husqvarna et Worx.',
    publishedAt: '2026-12-15', updatedAt: '2026-12-15',
    answer: 'Nettoyez le robot, chargez la batterie comme l’indique le fabricant, éteignez-le et rangez-le à l’intérieur, au sec et à l’abri du gel. Pour la station de charge, les consignes varient selon la marque : la rentrer est toujours possible, la laisser dehors seulement si la notice l’autorise.',
    products: ['worx-landroid-plus-wr165e', 'gardena-sileno-life-1000'],
    editorialFigures: { '70 à 80 %': 'Niveau de charge de stockage publié par Worx (wiki officiel, Winter Season Preparation, lu le 15/12/2026).' },
    sources: [
      { label: 'Gardena — Hivernage de votre robot tondeuse', url: 'https://gardena.com/be-fr/c/assistance/planification-conseils/tondeuse-robot/entretien/hivernage-robots-tondeuses' },
      { label: 'Husqvarna — Guide de remisage hivernal complet pour votre robot tondeuse Automower', url: 'https://www.husqvarna.com/fr/assistance/husqvarna-self-service/guide-de-remisage-hivernal-complet-pour-votre-robot-tondeuse-automower-ka-70051/' },
      { label: 'Worx — How to prepare Landroid for winter storage? (en anglais)', url: 'https://wiki.worx.com/en/Landroid-Vision-Maintenance/Winter-Season-Preparation' }
    ],
    body: [
      { p: 'En tant que Partenaire Amazon, Le Robot Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé.' },
      { p: 'Le Robot Idéal n’a testé aucun de ces robots : ce guide s’appuie sur les pages d’assistance des fabricants, consultées le 15 décembre 2026.' },
      { h2: 'Quand rentrer le robot ?' },
      { p: 'Avant les premières gelées. Gardena explique que les batteries de ses robots ne supportent pas le gel et situe le bon moment entre la fin octobre et le début novembre ([Gardena](https://gardena.com/be-fr/c/assistance/planification-conseils/tondeuse-robot/entretien/hivernage-robots-tondeuses)). Husqvarna conseille de laisser l’herbe un peu plus haute avant l’hiver ([Husqvarna](https://www.husqvarna.com/fr/assistance/husqvarna-self-service/guide-de-remisage-hivernal-complet-pour-votre-robot-tondeuse-automower-ka-70051/)).' },
      { h2: '1. Nettoyer et contrôler' },
      { ul: [
        '**Coupez l’alimentation** du robot avant de toucher au disque de coupe.',
        '**Nettoyez la coque, le disque de coupe et les roues.** Worx déconseille le jet haute pression : l’humidité peut abîmer les composants.',
        '**Nettoyez les contacts de charge** du robot et de la station. Gardena et Worx proposent un léger ponçage au papier fin s’ils sont ternis ; Husqvarna demande de vérifier l’absence de corrosion.',
        '**Remplacez les lames émoussées** maintenant : les trois fabricants le conseillent avant le rangement, pour repartir prêt au printemps.'
      ] },
      { h2: '2. La batterie : suivez la consigne de votre marque' },
      { p: 'Tous demandent de ne pas ranger une batterie vide, mais pas de la même façon :' },
      { table: { head: ['Fabricant', 'Charge avant rangement', 'Pendant l’hiver'], rows: [
        ['Gardena (SILENO)', 'Charge complète, puis robot éteint au bouton marche/arrêt', 'Rien de précisé'],
        ['Husqvarna (Automower)', 'Charge complète, puis robot éteint', 'Pas de recharge sur la plupart des modèles ; tous les trois mois sur certains modèles plus anciens'],
        ['Worx (Landroid)', 'Environ 70 à 80 %, batterie retirée du robot', 'Recharge tous les deux mois si possible']
      ] } },
      { p: 'Worx est le seul des trois à demander de **toujours retirer la batterie** avant de ranger le robot, puis de stocker robot et batterie au sec, hors gel, loin du soleil et des sources de chaleur. Pour les autres marques, la notice de votre modèle fait foi.' },
      { chart: 'hivernage', caption: 'Les repères de rentrée et de recharge publiés par Gardena, Worx et Husqvarna, sur un hiver type. Votre notice prime sur ce calendrier.' },
      { h2: '3. Où ranger le robot ?' },
      { p: 'À l’intérieur, au sec, à l’abri du gel : garage, abri, sous-sol. Husqvarna demande de le poser sur ses quatre roues sur une surface plane, ou sur un support mural ; Gardena accepte qu’il soit rangé debout ou accroché au mur.' },
      { h2: '4. Et la station de charge ?' },
      { table: { head: ['Fabricant', 'Station de charge', 'Câbles et antenne'], rows: [
        ['Gardena', 'À rentrer de préférence ; si elle reste sur la pelouse, elle doit rester branchée', 'Les câbles restent dans la pelouse'],
        ['Husqvarna', 'Fortement conseillé de rentrer station et alimentation ; si la station reste dehors, la laisser branchée', 'Câbles périphérique et guide en place ; station de référence EPOS (RTK) dehors et branchée, ce qui conserve la carte'],
        ['Worx', 'Peut rester dehors ; à rentrer si vous attendez des froids extrêmes', 'Non précisé']
      ] } },
      { p: 'Retenez la logique commune : une station dehors **reste branchée**, une station rentrée se range avec son alimentation, au sec. Sur un Automower sans fil, Husqvarna précise que la station de référence EPOS doit être reposée exactement au même endroit si vous la rentrez, sinon il faut recréer les limites virtuelles.' },
      { callout: 'Sur un Landroid, le verrouillage antivol s’enclenche si le robot perd le Wi-Fi pendant 72 heures. Si vous le rangez hors de portée du Wi-Fi, Worx demande de désactiver cette fonction dans l’appli avant le rangement. Chez Husqvarna, la fonction GeoFence se désactive si le robot est remisé hors de sa zone.', title: 'Antivol' },
      { h2: '5. Au printemps' },
      { p: 'Remettez la station en place et branchez-la, rechargez le robot, puis vérifiez les réglages dans l’appli avant la première tonte. Si vous hésitez à changer de robot pour la saison prochaine, notre guide [avec ou sans fil périmétrique](/guides/robot-tondeuse-avec-ou-sans-fil) aide à choisir le guidage, et [celui sur la pente](/guides/tondeuse-robot-pente) à lire les chiffres des fabricants.' }
    ]
  },

  // ——— Robots de piscine ———
  {
    slug: 'robot-piscine-hors-sol', category: 'piscine',
    kicker: 'Guide', short: 'Robot piscine hors-sol',
    title: 'Robot de piscine hors-sol : lequel pour une paroi rigide ou souple ?',
    metaTitle: 'Robot piscine hors sol : lequel pour rigide ou tubulaire ?',
    description: 'Paroi rigide, tubulaire ou autoportante : quel robot de piscine hors-sol est annoncé compatible, jusqu’à quelle taille et pour quel poids.',
    publishedAt: '2026-12-15', updatedAt: '2026-12-21',
    answer: 'Regardez d’abord la paroi de votre bassin. Pour une piscine tubulaire Intex, le fabricant annonce son robot hydraulique ZX300 (pas pour les autostables). Pour un hors-sol rigide (acier, bois, résine), les Zodiac et Dolphin de notre sélection conviennent. Aucun robot de la sélection n’est annoncé nommément pour une piscine autoportante. Vérifiez ensuite la longueur maximale du bassin et le poids du robot, qu’il faudra sortir par-dessus le bord.',
    products: ['intex-zx300', 'intex-zx500r', 'zodiac-tornax-gt3220', 'dolphin-liberty-300'],
    body: [
      { p: 'En tant que Partenaire Amazon, Le Robot Idéal réalise un bénéfice sur les achats remplissant les conditions requises. Cela ne change pas le prix payé. Les robots cités n’ont pas été testés : les informations viennent des fiches fabricant et marchand, avec leur source.' },
      { h2: '1. Paroi rigide ou souple : le critère qui élimine' },
      { p: 'Un hors-sol « rigide » a une structure en acier, en bois ou en résine, avec un liner tendu à l’intérieur. Un hors-sol « souple » regroupe les piscines tubulaires (armature en tubes) et autoportantes (boudin gonflable). Pour un robot qui grimpe aux parois, la différence compte : une paroi souple se déforme sous son poids. Les fabricants de robots généralistes ne s’engagent que sur les parois rigides ; pour les tubulaires, c’est Intex, fabricant de bassins, qui annonce ses propres robots.' },
      { chart: 'piscine-compat', products: ['intex-zx300', 'intex-zx500r', 'zodiac-tornax-gt3220', 'dolphin-liberty-300', 'dolphin-nautilus-cc-pro'], caption: '« Non annoncé » signifie que la fiche ne mentionne pas ce type de bassin, pas qu’il est interdit.' },
      { p: 'Zodiac présente le [Tornax GT3220](/robots-piscine/zodiac-tornax-gt3220) pour les piscines enterrées et hors-sol à parois rigides. Maytronics annonce le [Dolphin Liberty 300](/robots-piscine/dolphin-liberty-300) pour les piscines enterrées et hors-sol, sans préciser le type de paroi. Le [Dolphin Nautilus CC Pro](/robots-piscine/dolphin-nautilus-cc-pro) est un cas à part : Amazon le présente comme un robot hors-sol, alors que la fiche européenne de Maytronics le réserve aux piscines enterrées.' },
      { h2: 'Piscine tubulaire : les robots Intex' },
      { p: 'Intex annonce l’[Intex ZX300](/robots-piscine/intex-zx300) compatible avec l’ensemble de ses piscines tubulaires, sauf les autostables, jusqu’à 6,10 m de diamètre ou 7,32 × 3,66 m. C’est un robot hydraulique : il se branche sur la buse de refoulement et fonctionne grâce au groupe de filtration, qui doit débiter 6 à 13 m³/h. Pas de moteur ni de câble électrique dans l’eau, mais il dépend de votre pompe.' },
      { p: 'L’[Intex ZX500R](/robots-piscine/intex-zx500r) fonctionne sur batterie (2 h d’autonomie) et nettoie aussi la ligne d’eau. Intex le dit compatible avec toutes les piscines hors sol, sans citer nommément les tubulaires ni les autostables.' },
      { callout: 'Piscine autoportante (autostable) ? Intex exclut ses robots hydrauliques ZX300 et ZX100, et aucun robot de notre sélection ne la cite nommément. Faites confirmer la compatibilité par écrit par le vendeur avant d’acheter.', title: 'Bassin autoportant' },
      { h2: '2. Les dimensions du bassin' },
      { p: 'Comparez la longueur de votre bassin avec la limite annoncée : 9 × 4 m pour le Tornax GT3220, 10 m pour le Liberty 300. Un robot filaire doit aussi atteindre le fond le plus éloigné avec son câble (16,5 m pour le GT3220), en tenant compte de la hauteur de la paroi à franchir depuis la prise.' },
      { h2: '3. Câble ou batterie au bord d’un hors-sol' },
      { p: 'Sur un hors-sol, le câble passe par-dessus le bord et la margelle est souvent étroite : il faut un endroit stable pour le boîtier et une prise protégée. Un robot sur batterie évite ce passage ; le Liberty 300 annonce 150 min d’autonomie et une recharge par induction. Les deux options sont comparées dans [robot de piscine filaire ou sans fil](/guides/robot-piscine-filaire-ou-sans-fil).' },
      { h2: '4. Le poids à sortir de l’eau' },
      { p: 'Après chaque cycle, il faut sortir le robot pour vider son filtre, et sur un hors-sol on le soulève par-dessus une paroi haute, souvent depuis une échelle. Le GT3220 pèse 5,5 kg, le Liberty 300 8,1 kg, à vide : plein d’eau, c’est davantage.' },
      { h2: '5. Électrique ou hydraulique : qui fait le travail ?' },
      { p: 'Un robot électrique, filaire ou sur batterie, aspire et filtre l’eau avec son propre moteur. Il ne demande rien au groupe de filtration du hors-sol, souvent modeste. Un robot hydraulique comme le ZX300 utilise au contraire le débit de la filtration : vérifiez la fiche de votre pompe avant achat.' },
      { p: 'Pour les autres critères (zones nettoyées, filtration, appli), voir [quel robot de piscine choisir](/guides/quel-robot-piscine-choisir).' }
    ]
  },
  {
    slug: 'quel-robot-piscine-choisir', category: 'piscine', featured: true,
    kicker: 'Guide d’achat', short: 'Quel robot de piscine ?',
    title: 'Quel robot de piscine choisir ?',
    metaTitle: 'Quel robot piscine choisir ? Le bon modèle selon votre bassin',
    description: 'Tubulaire, hors-sol ou enterrée, 8 ou 15 m de long, fond seul ou parois : quel robot de piscine choisir selon votre bassin, d’après les fiches fabricants.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-19',
    answer: 'Partez du bassin, pas du robot. Son type (tubulaire, hors-sol rigide, enterré) élimine déjà une partie des modèles, sa longueur en élimine d’autres. Choisissez ensuite les zones à nettoyer, puis le câble ou la batterie. Pour une piscine familiale jusqu’à 10 × 5 m, un filaire fond, parois et ligne d’eau comme le Zodiac CNX 20 couvre le besoin.',
    products: ['intex-zx300', 'zodiac-tornax-gt3220', 'zodiac-cnx-20', 'dolphin-nautilus-cc-pro', 'dolphin-liberty-300', 'beatbot-aquasense-2'],
    sources: [
      { label: 'Intex — fiche du robot ZX300', url: 'https://www.intex.fr/robot-piscine/4173-28005ex-robot-de-piscine-zx300-6941057420714.html' },
      { label: 'Maytronics — fiche du Dolphin Liberty 300 (consultée le 19 décembre 2026)', url: 'https://www.maytronics.com/global/dolphin-liberty-300/99998130-EU.html' },
      { label: 'Maytronics — fiche du Dolphin Nautilus CC Pro', url: 'https://www.maytronics.com/global/robotic-pool-cleaners/dolphin-pool-cleaners/best-performance/dolphin-nautilus-cc-pro/99996207-EU.html' },
      { label: 'Beatbot — fiche de l’AquaSense 2 (consultée le 19 décembre 2026)', url: 'https://fr.beatbot.com/products/aquasense-2' }
    ],
    body: [
      { h2: 'Quel robot pour quel bassin ?' },
      { p: 'Trouvez votre ligne, puis vérifiez la fiche du modèle. Les limites viennent des fabricants ou des fiches marchandes. Nous n’avons testé aucun de ces robots.' },
      { table: { head: ['Votre bassin', 'Modèle à regarder', 'Pourquoi'], rows: [
        ['Tubulaire Intex, jusqu’à 7,32 × 3,66 m', '[Intex ZX300](/robots-piscine/intex-zx300)', 'Intex l’annonce pour ses tubulaires, sauf autostables. Il se branche sur la filtration'],
        ['Enterré ou hors-sol rigide, jusqu’à 9 × 4 m', '[Zodiac TornaX GT 3220](/robots-piscine/zodiac-tornax-gt3220)', 'Filaire de 5,5 kg, fond et parois'],
        ['Familial, jusqu’à 10 × 5 m', '[Zodiac CNX 20](/robots-piscine/zodiac-cnx-20)', 'Filaire, fond, parois et ligne d’eau, filtre de 4 L'],
        ['Enterré, jusqu’à 15 m', '[Dolphin Nautilus CC Pro](/robots-piscine/dolphin-nautilus-cc-pro)', 'Filaire, câble de 17 m, programmation par appli'],
        ['Enterré ou hors-sol jusqu’à 10 m, sans câble', '[Dolphin Liberty 300](/robots-piscine/dolphin-liberty-300)', 'Batterie, 150 min annoncées'],
        ['Grande surface, sans câble', '[Beatbot AquaSense 2](/robots-piscine/beatbot-aquasense-2)', 'Jusqu’à 300 m² annoncés, remonte seul en surface']
      ] } },
      { h2: '1. Le type de bassin élimine en premier' },
      { p: 'Un robot qui grimpe a besoin d’une paroi qui résiste. Les modèles prévus pour une piscine enterrée ou un hors-sol en acier, en bois ou en résine ne sont pas annoncés pour une paroi souple. Pour une tubulaire ou une autoportante, partez toujours de la liste de compatibilité du fabricant.' },
      { chart: 'piscine-compat', products: ['intex-zx300', 'intex-zx500r', 'zodiac-tornax-gt3220', 'dolphin-liberty-300', 'dolphin-nautilus-cc-pro'], caption: '« Non annoncé » signifie que la fiche ne mentionne pas ce type de bassin, pas qu’il est interdit.' },
      { p: 'Le cas des bassins hors-sol est détaillé dans [robot de piscine hors-sol](/guides/robot-piscine-hors-sol).' },
      { h2: '2. La taille : longueur, câble et surface réelle' },
      { p: 'Pour un filaire, la longueur du bassin compte plus que sa surface. Le câble doit aller du boîtier au point le plus éloigné, en descendant jusqu’au fond. Mesurez aussi la distance entre la prise et le bord.' },
      { p: 'Pour un robot sur batterie, les fabricants annoncent des m². Demandez-vous lesquels. Un bassin de 8 × 4 m a 32 m² de fond, mais ses parois en ajoutent 36 si l’eau fait 1,5 m de profondeur. Un robot qui nettoie tout doit donc couvrir environ 68 m², plus du double de la surface d’eau.' },
      { h2: '3. Fond, parois, ligne d’eau ou surface ?' },
      { table: { head: ['Zones', 'Ce que ça change', 'Pour qui'], rows: [
        ['Fond seul', 'Les parois restent à brosser à la main', 'Petit bassin, fond plat'],
        ['Fond et parois', 'Retire aussi le dépôt et les algues qui s’installent sur les côtés', 'La plupart des bassins'],
        ['Fond, parois et ligne d’eau', 'Frotte la bande grasse laissée par la crème solaire', 'Bassin très fréquenté'],
        ['Surface', 'Ramasse feuilles et insectes avant qu’ils ne coulent', 'Bassin sous les arbres, en plus du robot de fond']
      ] } },
      { p: 'Aucun robot de fond de la sélection ne ramasse ce qui flotte. Pour cela, il faut un appareil à part, comme le skimmer solaire [Aiper EcoSurfer S2](/robots-piscine/aiper-ecosurfer-s2).' },
      { h2: '4. Filaire, batterie ou hydraulique ?' },
      { ul: [
        '**Filaire** : pas de batterie à recharger ni à remplacer. Il faut dérouler et ranger le câble.',
        '**Sur batterie** : rien à brancher au bord de l’eau. Il faut le sortir et le recharger après l’usage.',
        '**Hydraulique** : branché sur la filtration, sans moteur électrique dans l’eau. Il dépend du débit de votre pompe : 6 à 13 m³/h pour l’Intex ZX300.'
      ] },
      { p: 'La comparaison complète, modèle par modèle, est dans [robot de piscine sans fil ou filaire](/guides/robot-piscine-filaire-ou-sans-fil).' },
      { h2: '5. Filtration : que veulent dire les microns ?' },
      { p: 'Le chiffre indique la taille des particules retenues : plus il est bas, plus le filtre est fin. Les Zodiac de la sélection sont à 100 µm, le Beatbot AquaSense 2 à 150 µm, le Wybot C1 à 180 µm. L’[Aiper Scuba S1](/robots-piscine/aiper-scuba-s1) ajoute un filtre ultra-fin de 3 µm. Maytronics ne publie pas la finesse de ses filtres.' },
      { p: 'Un filtre très fin retient mieux la poussière, mais se bouche plus vite. Pour des feuilles, c’est le volume du panier qui compte : 4 L sur le CNX 20, 2 L sur l’AquaSense 2.' },
      { h2: '6. Le poids, qu’on oublie toujours' },
      { p: 'Vous sortirez le robot de l’eau à chaque nettoyage. Le TornaX GT 3220 pèse 5,5 kg, le Liberty 300 8,1 kg et l’AquaSense 2 10,5 kg, à vide. Plein d’eau, c’est plus. Si le poids vous gêne, regardez comment il revient : l’AquaSense 2 remonte en surface, le Liberty 300 [grimpe jusqu’au bord](https://www.maytronics.com/global/dolphin-liberty-300/99998130-EU.html) en fin de cycle.' },
      { callout: 'Les fiches marchandes et celles des fabricants se contredisent parfois. Exemple : Amazon présente le Nautilus CC Pro comme un robot hors-sol, alors que Maytronics Europe l’annonce pour les piscines enterrées. En cas d’écart, suivez le fabricant.', title: 'Avant de commander' },
      { h2: 'Questions fréquentes' },
      { h3: 'Quel est le robot de piscine le plus efficace ?' },
      { p: 'Nous ne pouvons pas désigner un gagnant : nous n’avons pas testé ces robots, et les fabricants ne publient pas de mesure commune. Le plus sûr est un modèle annoncé pour votre type de bassin, à la bonne longueur, qui nettoie les zones qui s’encrassent chez vous.' },
      { h3: 'Quelle marque choisir ?' },
      { p: 'Zodiac et Dolphin sont des marques spécialisées, avec surtout des filaires. Aiper, Beatbot et Wybot se concentrent sur la batterie. Intex fabrique à la fois le bassin et le robot, ce qui règle la question de la compatibilité pour ses tubulaires. Comparez aussi la garantie : 2 ans annoncés par Maytronics pour le Liberty 300, 3 ans par Beatbot pour l’AquaSense 2.' },
      { h3: 'Peut-on se baigner pendant que le robot travaille ?' },
      { p: 'Non : les notices le déconseillent généralement. Lancez-le quand personne n’est dans l’eau, puis rincez le filtre.' },
      { h3: 'Un robot remplace-t-il la pompe et le filtre ?' },
      { p: 'Non. Il ramasse ce qui s’est déposé. La filtration et le traitement de l’eau restent nécessaires.' },
      { p: 'Tous les modèles, avec leurs caractéristiques côte à côte, sont sur la page [robots de piscine](/robots-piscine).' }
    ]
  },
  {
    slug: 'robot-piscine-filaire-ou-sans-fil', category: 'piscine', featured: true,
    kicker: 'Comparer', short: 'Sans fil ou filaire ?',
    title: 'Robot de piscine sans fil : 5 modèles comparés au filaire',
    metaTitle: 'Robot piscine sans fil : 5 modèles comparés au filaire',
    description: 'Autonomie, recharge, poids, filtration : cinq robots de piscine sans fil comparés sur documents, et les cas où un filaire reste préférable.',
    publishedAt: '2026-11-27', updatedAt: '2026-12-21',
    answer: 'Sans fil si votre bassin reste dans la surface annoncée et que vous acceptez de sortir le robot pour le recharger. Filaire si le bassin est long, si vous nettoyez souvent ou si vous voulez éviter une batterie qui vieillit. Les cinq robots sans fil de notre sélection annoncent 2 à 4 heures d’autonomie selon le mode.',
    products: ['dolphin-liberty-300', 'beatbot-aquasense-2', 'wybot-c1', 'aiper-scuba-s1', 'intex-zx500r', 'zodiac-cnx-20'],
    sources: [
      { label: 'Maytronics — fiche du Dolphin Liberty 300 (consultée le 19 décembre 2026)', url: 'https://www.maytronics.com/global/dolphin-liberty-300/99998130-EU.html' },
      { label: 'Beatbot — fiche de l’AquaSense 2 (consultée le 19 décembre 2026)', url: 'https://fr.beatbot.com/products/aquasense-2' },
      { label: 'Aiper — fiche du Scuba S1 (consultée le 21 décembre 2026)', url: 'https://aiper.com/fr/aiper-scuba-series/aiper-scuba-s1' },
      { label: 'Intex — fiche du robot ZX500R', url: 'https://www.intex.fr/robot-piscine/4994-28624-robot-de-piscine-electrique-zx500r-6941057429106.html' },
      { label: 'Fiche d’hivernage Dolphin Liberty, diffusée par Piscine Center', url: 'https://piscine-center.net/pdf/telechargement/67005/liberty-hivernage.pdf' },
      { label: 'Wybot — notice Wybot C1 (OS7010C), tableau « DEVICE SPECIFICATION », p. 14 (consultée le 23 décembre 2026)', url: 'https://piscine-center.net/pdf/telechargement/73333/notice-wybot-c1-compressed.pdf' },
      { label: 'Fiche d’hivernage Wybot, diffusée par Piscine Center', url: 'https://www.piscine-center.net/pdf/telechargement/75027/hivernage-robot-wybot-75027.pdf' }
    ],
    body: [
      { h2: 'Sans fil ou filaire : qu’est-ce qui change ?' },
      { table: { head: ['', 'Sans fil', 'Filaire'], rows: [
        ['Mise en route', 'Poser le robot dans l’eau', 'Brancher le boîtier, dérouler le câble'],
        ['Durée de nettoyage', 'Limitée par la batterie', 'Un cycle complet à chaque fois'],
        ['Taille de bassin', 'Limitée par l’autonomie', 'Limitée par la longueur du câble'],
        ['Après le cycle', 'Le sortir, rincer le filtre, recharger', 'Le sortir, rincer le filtre, ranger le câble'],
        ['Deux nettoyages de suite', 'Il faut attendre la recharge', 'Possible'],
        ['Avec le temps', 'La batterie perd en capacité', 'Le câble peut s’entortiller'],
        ['L’hiver', 'Batterie à stocker partiellement chargée', 'Rangement au sec']
      ] } },
      { h2: 'Quel robot de piscine sans fil choisir ?' },
      { p: 'Voici les cinq modèles sur batterie de notre sélection. Les chiffres viennent des fiches fabricants ou marchandes citées sur chaque page. Robots non testés.' },
      { table: { head: ['Modèle', 'Autonomie', 'Recharge', 'Bassin annoncé', 'Filtration', 'Poids'], rows: [
        ['[Dolphin Liberty 300](/robots-piscine/dolphin-liberty-300)', '150 min', 'Induction, durée non relevée', '10 m, enterré ou hors-sol', 'Non publiée', '8,1 kg'],
        ['[Beatbot AquaSense 2](/robots-piscine/beatbot-aquasense-2)', '240 min (fond), 150 min (complet)', '3,5 à 4 h, sans fil', '300 m²', '150 µm', '10,5 kg'],
        ['[Wybot C1](/robots-piscine/wybot-c1)', '120 à 150 min', '3 h', '120 à 150 m²', '180 µm', '8 kg'],
        ['[Aiper Scuba S1](/robots-piscine/aiper-scuba-s1)', '180 min', '3 à 4 h', '150 m², 15 m de long', '180 µm + 3 µm', '7,5 kg (fiche Amazon)'],
        ['[Intex ZX500R](/robots-piscine/intex-zx500r)', '120 min', '3 h', '176 m², hors-sol et enterré', '180 µm', 'Non relevé']
      ] } },
      { p: 'Tous nettoient le fond, les parois et la ligne d’eau. La différence se fait sur l’usage :' },
      { ul: [
        '**Bassin jusqu’à 10 m, sans appli** : le Liberty 300. Maytronics annonce clairement la compatibilité enterré et hors-sol, ce que Beatbot ne précise pas. Wybot ne précise pas le type de bassin pour la référence OS7010C. Sa fiche FR de septembre 2025 parle de piscines hors sol ou semi-enterrées, sans citer la référence.',
        '**Grand bassin, ou difficulté à soulever le robot** : l’AquaSense 2, qui [se gare en surface](https://fr.beatbot.com/products/aquasense-2) en fin de cycle. C’est aussi le plus lourd une fois hors de l’eau.',
        '**Programmation régulière** : le Wybot C1 (cycles de 30 à 120 minutes, selon sa notice).',
        '**Poussière fine** : le Scuba S1, pour son filtre de 3 µm. Aiper l’annonce jusqu’à 150 m², d’abord pour les piscines enterrées.',
        '**Hors-sol Intex** : le ZX500R, annoncé par Intex pour les piscines hors sol.'
      ] },
      { h2: 'Les inconvénients d’un robot sans fil' },
      { p: '**L’autonomie n’est pas une surface.** Les durées sont annoncées batterie neuve, parfois pour le fond seul. L’AquaSense 2 passe ainsi de 240 à 150 minutes quand il nettoie aussi les parois.' },
      { p: '**Il faut le sortir à chaque fois.** Un filaire aussi, mais lui n’attend pas d’être rechargé pour resservir. Regardez donc comment le robot revient : surface pour l’AquaSense 2, bord du bassin pour le Wybot C1 quand la batterie faiblit, montée à la paroi en fin de cycle pour le Liberty 300. Avec l’Intex ZX500R, un crochet est fourni.' },
      { p: '**La batterie s’use.** C’est la pièce qui fixera la durée de vie de l’appareil. Avant d’acheter, demandez au vendeur si elle se remplace, par qui, et pendant combien de temps la pièce restera disponible.' },
      { h2: 'Quand préférer un filaire ?' },
      { ul: [
        '**Bassin de plus de 10 m de long** : le [Dolphin Nautilus CC Pro](/robots-piscine/dolphin-nautilus-cc-pro) est annoncé jusqu’à 15 m, en piscine enterrée.',
        '**Nettoyages rapprochés**, au printemps ou après un orage : pas d’attente entre deux cycles.',
        '**Robot que vous voulez garder longtemps** : pas de batterie à remplacer.',
        '**Petit bassin et envie de léger** : le [Zodiac TornaX GT 3220](/robots-piscine/zodiac-tornax-gt3220) pèse 5,5 kg, moins que tous les sans-fil dont nous avons le poids.'
      ] },
      { p: 'Pour un bassin familial jusqu’à 10 × 5 m, le [Zodiac CNX 20](/robots-piscine/zodiac-cnx-20) nettoie fond, parois et ligne d’eau en 150 minutes, avec un filtre de 4 L.' },
      { h2: 'Comment ranger un robot sans fil l’hiver ?' },
      { p: 'C’est l’étape qui abîme ou préserve la batterie. Les consignes changent d’une marque à l’autre, suivez celles de votre modèle.' },
      { table: { head: ['', 'Dolphin Liberty', 'Wybot'], rows: [
        ['Charge avant rangement', 'Au moins 50 %', 'Entre 70 et 80 %'],
        ['Pendant l’hiver', 'Chargeur débranché', 'Vérifier la charge tous les trois mois'],
        ['Lieu', 'À l’ombre et au sec, de −10 à 40 °C', 'Sec, ventilé, à l’ombre'],
        ['Au printemps', 'Charger à 100 % pour le réveiller', 'Charger à 100 %']
      ] } },
      { p: 'Sources : fiches d’hivernage [Liberty](https://piscine-center.net/pdf/telechargement/67005/liberty-hivernage.pdf) et [Wybot](https://www.piscine-center.net/pdf/telechargement/75027/hivernage-robot-wybot-75027.pdf). Dans tous les cas, rincez le filtre et laissez-le sécher avant de fermer.' },
      { h2: 'Questions fréquentes' },
      { h3: 'Un robot sans fil peut-il rester dans l’eau ?' },
      { p: 'Pas entre deux nettoyages, sauf si la notice le prévoit. Il faut le sortir pour vider le filtre et le recharger.' },
      { h3: 'Un robot sans fil convient-il à une piscine hors-sol ?' },
      { p: 'Seulement si le fabricant l’annonce. C’est le cas du Liberty 300 et de l’Intex ZX500R. Pour une paroi souple, lisez d’abord [robot de piscine hors-sol](/guides/robot-piscine-hors-sol).' },
      { h3: 'Un robot sans fil ramasse-t-il les feuilles à la surface ?' },
      { p: 'Non, pas ceux de cette sélection. Ils travaillent au fond, sur les parois et à la ligne d’eau. Sous des arbres, un skimmer comme l’[Aiper EcoSurfer S2](/robots-piscine/aiper-ecosurfer-s2) les complète.' },
      { p: 'Vous hésitez encore sur la taille ou le type de bassin ? Reprenez le choix depuis le début avec [quel robot de piscine choisir](/guides/quel-robot-piscine-choisir).' }
    ]
  }
]

// Pages rubriques (hubs).
export const hubs = {
  tondeuse: {
    h1: 'Robot tondeuse : 7 modèles comparés selon votre terrain',
    metaTitle: 'Robot tondeuse : comparatif de 7 modèles selon le terrain',
    description: 'Avec ou sans fil, de 500 à 2 000 m², de 27 à 80 % de pente : sept robots tondeuses comparés sur documents, avec un choix par terrain.',
    lead: 'Fil ou pas fil, petit ou grand terrain, pentes et arbres : sept robots comparés sur les données de leurs fabricants.',
    updatedAt: '2026-12-26',
    picks: [
      { label: 'Petit jardin simple', slug: 'worx-landroid-plus-wr165e', why: 'Jusqu’à 500 m² avec fil : fiable, indépendant du ciel et du réseau, appli et capteur de pluie.' },
      { label: 'Rien à installer', slug: 'segway-navimow-i205-awd', why: 'Sans fil (RTK réseau + caméra, antenne fournie seulement en secours), 3 roues motrices, 500 m² recommandés et 45 % de pente.' },
      { label: 'Terrain très pentu', slug: 'mammotion-luba-mini-2-awd-1000', why: 'La plus forte pente annoncée de la sélection (80 %), jusqu’à 1 000 m², disque de bordure.' },
      { label: 'Grand terrain arboré', slug: 'dreame-a1-pro', why: 'Guidage LiDAR sans satellite, à l’aise sous les arbres, jusqu’à 2 000 m².' }
    ],
    selectionNote: 'Caractéristiques relevées sur les pages et notices des fabricants entre le 27 novembre et le 21 décembre 2026. Robots non testés par l’éditeur.',
    compare: [{ key: 'guidage', label: 'Guidage' }, { key: 'surface', label: 'Surface max' }, { key: 'pente', label: 'Pente max' }, { key: 'hauteur', label: 'Hauteur de coupe' }],
    body: [
      { p: 'Partez de votre terrain : surface réelle avec une marge de 20 à 30 %, pente la plus forte, présence d’arbres et de zones séparées. Jardin simple et dégagé : un robot à fil suffit. Pentes fortes, plusieurs zones ou envie de ne rien installer : un robot sans fil (RTK, vision ou LiDAR), en vérifiant la couverture satellite ou mobile.' },
      { p: 'Notez trois choses avant de comparer : **la surface réelle** (et ajoutez 20 à 30 %), **la pente la plus forte**, et **ce qui gêne la vue du ciel** (arbres, murs, abri).' },
      { ul: ['Terrain dégagé, une zone : fil ou RTK.', 'Plusieurs zones, pas envie de poser de fil : RTK avec antenne ou réseau.', 'Beaucoup d’arbres : vision ou LiDAR.', 'Pentes de plus de 35 % : roues motrices intégrales.'] },
      { p: 'La méthode complète suit ci-dessous.' },
      { h3: 'Quelle surface de tonte prévoir ?' },
      { p: 'La surface maximale annoncée suppose un terrain simple et un robot qui tond presque tous les jours. Avec des massifs, des recoins ou une pelouse qui pousse vite au printemps, prenez un modèle dont la capacité dépasse votre surface de 20 à 30 %.' },
      { h3: 'Quelle pente le robot doit-il gravir ?' },
      { p: 'Repérez la pente la plus raide du terrain, pas la moyenne. Une pente de 35 % correspond à 35 cm de dénivelé sur 1 m à l’horizontale. Au-delà de 35 à 40 %, regardez les robots à roues motrices intégrales (AWD).' },
      { h3: 'Pour les pentes de plus de 35 %' },
      { p: 'Lisez la zone et la bordure avant de choisir. Le guide pente détaille les pourcentages déjà publiés. Le comparatif départage Mammotion et Segway Navimow.' },
      { p: 'LUBA mini 2 AWD 1000 : 80 % en zone, 40 % en bordure, quatre roues motrices annoncées. Navimow i205 AWD : 45 % en zone et en bordure, 3 roues motrices, herbe sèche de 5 cm. Dreame A1 Pro : 45 % en zone, bordure non publiée, transmission non précisée.' },
      { ul: [
        '[Tondeuse robot en pente](/guides/tondeuse-robot-pente)',
        '[Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow)',
        '[Mammotion LUBA mini 2 AWD 1000](/robots-tondeuses/mammotion-luba-mini-2-awd-1000)',
        '[Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd)',
        '[Dreame A1 Pro](/robots-tondeuses/dreame-a1-pro)'
      ] },
      { h3: 'Fil, satellite ou capteurs : quel guidage ?' },
      { table: { head: ['Guidage', 'Installation', 'Atouts', 'Points de vigilance'], rows: [
        ['Fil périmétrique', 'Fil à poser ou enterrer autour de la pelouse', 'Fiable, indépendant du ciel et du réseau', 'Pose longue, fil à réparer s’il est coupé'],
        ['RTK avec antenne', 'Antenne à placer, zones dessinées dans l’appli', 'Tonte en lignes, zones multiples', 'Signal satellite gêné par les arbres et les murs'],
        ['RTK réseau (NRTK)', 'Aucune antenne, correction via le réseau mobile', 'Mise en route rapide', 'Dépend de la couverture mobile ; abonnement possible'],
        ['Vision / LiDAR', 'Cartographie par capteurs', 'À l’aise sous les arbres', 'Technologie récente, réglages dans l’appli']
      ] } },
      { p: 'Le détail est dans [robot tondeuse avec ou sans fil](/guides/robot-tondeuse-avec-ou-sans-fil).' },
      { h3: 'Votre jardin a-t-il plusieurs zones ?' },
      { p: 'Plusieurs pelouses reliées par un passage étroit, un portillon, une allée ? Vérifiez la largeur minimale de passage indiquée dans la notice et la gestion des zones multiples. Les robots sans fil gèrent généralement mieux plusieurs zones que les robots filaires d’entrée de gamme.' },
      { h3: 'Quelles sécurités exiger ?' },
      { ul: [
        '**Capteurs de levage et d’inclinaison** : la lame s’arrête quand le robot est soulevé.',
        '**Antivol** : code PIN au minimum ; alarme et localisation GPS sur les modèles connectés.',
        '**Faune** : plusieurs associations de protection de la nature conseillent de ne pas tondre la nuit, quand les hérissons sont actifs. Programmez la tonte en journée.',
        '**Enfants et animaux** : pas de tonte quand ils jouent sur la pelouse, même avec détection d’obstacles.'
      ] },
      { callout: 'La fiche produit Amazon et la page du fabricant ne disent pas toujours la même chose (largeur de coupe, contenu de la boîte). En cas de doute, nos fiches signalent l’écart ; vérifiez la référence exacte avant de commander.', title: 'Comparer les sources' }
    ],
    faq: [
      { q: 'Un robot tondeuse sans fil a-t-il besoin d’une antenne ?', a: 'Ça dépend du modèle. Certains robots RTK utilisent une antenne à installer dans le jardin ; d’autres corrigent leur position via le réseau mobile, sans antenne. Les robots à vision ou LiDAR n’ont besoin ni de l’une ni de l’autre.' },
      { q: 'Peut-on laisser un robot tondeuse dehors l’hiver ?', a: 'La plupart des fabricants recommandent de le nettoyer, recharger la batterie et le ranger à l’abri du gel pendant l’hiver. Suivez la notice de votre modèle.' },
      { q: 'Un robot tondeuse est-il dangereux pour les hérissons ?', a: 'Il peut l’être, notamment la nuit quand ils sont actifs. Programmez la tonte en journée ; certains robots à caméra annoncent en plus reconnaître les hérissons.' },
      { q: 'Faut-il ramasser l’herbe ?', a: 'Non : un robot tond souvent et peu, l’herbe coupée très fine reste au sol (mulching).' }
    ]
  },
  piscine: {
    h1: 'Robot de piscine : 10 modèles comparés selon votre bassin',
    metaTitle: 'Robot piscine : comparatif de 10 modèles selon le bassin',
    description: 'Tubulaire, hors-sol ou enterrée : dix robots de piscine comparés par taille de bassin, zones nettoyées et alimentation, avec leurs limites.',
    lead: 'Type de bassin, zones à nettoyer, câble ou batterie : dix robots comparés pour trouver celui qui correspond à votre piscine.',
    updatedAt: '2026-12-21',
    picks: [
      { label: 'Piscine tubulaire Intex', slug: 'intex-zx300', why: 'Robot hydraulique annoncé par Intex pour ses tubulaires (sauf autostables), branché sur la filtration.' },
      { label: 'Petit bassin', slug: 'zodiac-tornax-gt3220', why: 'Filaire léger (5,5 kg) pour bassins jusqu’à 9 × 4 m, enterrés ou hors-sol rigides.' },
      { label: 'Bassin familial', slug: 'zodiac-cnx-20', why: 'Fond, parois et ligne d’eau jusqu’à 10 × 5 m, grand filtre cyclonique de 4 L.' },
      { label: 'Sans fil, sans appli', slug: 'dolphin-liberty-300', why: 'Batterie 150 min, recharge par induction, enterrée et hors-sol jusqu’à 10 m.' },
      { label: 'Grand bassin, confort', slug: 'beatbot-aquasense-2', why: 'Remonte seul en surface pour être récupéré, jusqu’à 300 m².' }
    ],
    selectionNote: 'Caractéristiques relevées sur les pages fabricants ou fiches Amazon.fr entre le 27 novembre et le 21 décembre 2026. Robots non testés par l’éditeur.',
    compare: [{ key: 'nettoie', label: 'Nettoie' }, { key: 'alim', label: 'Alimentation' }, { key: 'duree', label: 'Cycle / autonomie' }, { key: 'bassin', label: 'Bassin max' }],
    body: [
      { p: 'Commencez par vérifier la **compatibilité avec votre bassin** (enterré, hors-sol rigide ou souple) et sa **taille**. Ensuite seulement, choisissez entre filaire et batterie.' },
      { ul: ['Parois verticales : fond + parois au minimum.', 'Ligne d’eau qui jaunit : modèle qui la nettoie.', 'Grand bassin : filaire long cycle ou sans-fil à grande autonomie.', 'Beaucoup de feuilles : grand panier, et un skimmer en complément.'] },
      { p: 'Méthode complète dans le [guide d’achat](/guides/quel-robot-piscine-choisir) et comparaison détaillée dans [sans fil ou filaire](/guides/robot-piscine-filaire-ou-sans-fil).' }
    ],
    faq: [
      { q: 'Un robot de piscine remplace-t-il la filtration ?', a: 'Non. Il ramasse les débris au fond et sur les parois, mais la pompe et le filtre de la piscine restent indispensables pour filtrer et traiter l’eau.' },
      { q: 'Combien de fois par semaine le lancer ?', a: 'Cela dépend de l’environnement et de la fréquentation. Beaucoup de modèles proposent une planification tous les deux à sept jours.' },
      { q: 'Peut-on se baigner pendant le nettoyage ?', a: 'Les notices le déconseillent généralement. Lancez le cycle quand personne n’est dans l’eau.' },
      { q: 'Un robot pour piscine enterrée va-t-il dans un hors-sol ?', a: 'Pas forcément. Vérifiez la compatibilité indiquée par le fabricant, en particulier pour les bassins à parois souples.' }
    ]
  }
}

// FAQ des fiches produits : réponses construites à partir des données de la fiche, sans ajout.
export function productFaq(p) {
  const t = p.table
  const the = withArticle(p.name)
  const The = the[0].toUpperCase() + the.slice(1)
  const by = p.sourceUrl.startsWith('https://www.amazon.fr/') ? 'la fiche Amazon' : 'le fabricant'
  const tested = { q: `${The} a-t-il été testé par Le Robot Idéal ?`, a: 'Non. Cette fiche est documentaire : elle s’appuie sur les caractéristiques publiées par le fabricant ou le marchand, avec leur source et leur date de vérification. Les écarts entre sources sont signalés.' }
  if (p.category === 'tondeuse') {
    const wire = t.guidage.startsWith('Fil')
    // guidanceNote : formulation propre au modèle, sourcée, à la place de la règle générique RTK.
    const sky = p.guidanceNote ? ` ${p.guidanceNote}` : /RTK/.test(t.guidage) ? ' Il a besoin d’une bonne vue du ciel' + (/NRTK|NetRTK/.test(t.guidage) ? ' et d’une couverture mobile correcte au jardin.' : '.') : ''
    return [
      { q: `Quelle surface peut tondre ${the} ?`, a: `Le fabricant annonce jusqu’à ${t.surface}. Prévoyez 20 à 30 % de marge si le terrain a beaucoup de recoins ou si l’herbe pousse vite au printemps.` },
      { q: `${The} a-t-il besoin d’un fil périmétrique ?`, a: wire ? `Oui. Il se guide avec un fil périphérique à poser ou enterrer autour de la pelouse (${t.guidage.toLowerCase()}).` : `Non. Il se repère sans fil, par ${t.guidage}.${sky}` },
      { q: `Quelle pente ${the} peut-il gravir ?`, a: `${t.pente} selon le fabricant. Mesurez la pente la plus raide de votre terrain, pas la pente moyenne.` },
      tested
    ]
  }
  return [
    { q: `Quelles zones ${the} nettoie-t-il ?`, a: `${t.nettoie}.` },
    { q: `${The} est-il filaire ou sur batterie ?`, a: `${t.alim}. Cycle ou autonomie : ${t.duree}.` },
    { q: `Pour quelle taille de piscine ?`, a: t.bassin ? `Jusqu’à ${t.bassin} selon ${by}. Vérifiez aussi la compatibilité avec votre type de bassin (enterré, hors-sol rigide ou souple).` : 'La taille de bassin maximale n’est pas confirmée par une source primaire. Interrogez le vendeur avant d’acheter pour un grand bassin.' },
    tested
  ]
}

export const guideBySlug = slug => guides.find(g => g.slug === slug)
export const guidesByCategory = key => guides.filter(g => g.category === key)
