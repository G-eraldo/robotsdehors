// Catalogue Le Robot Idéal. ASIN contrôlés un par un sur amazon.fr le 27 novembre 2026 (titre = modèle exact).
// Caractéristiques : page du fabricant quand elle était lisible, sinon fiche Amazon.fr. Les valeurs Amazon
// manifestement fausses ne sont pas reprises. Donnée absente = non publiée. Aucun prix, aucune note.
// Fiches documentaires : aucun de ces robots n'a été testé par l'éditeur.
// Écarté : Husqvarna Aspire R4 (B0D9BRY75Y), fiche Amazon qui mélange variante filaire et sans fil.
const checkedAt = '2026-11-27'
const amazonSource = asin => ({ sourceUrl: `https://www.amazon.fr/dp/${asin}`, sourceLabel: 'fiche produit Amazon.fr' })

const raw = [
  // ——— Robots tondeuses ———
  {
    slug: 'worx-landroid-plus-wr165e', category: 'tondeuse', brand: 'Worx', model: 'Landroid Plus WR165E (M500 Plus)', name: 'Worx Landroid Plus WR165E', asin: 'B0913J9BTB',
    type: 'Fil périmétrique',
    bestFor: 'Pour un petit jardin jusqu’à 500 m², avec appli Wi-Fi et capteur de pluie.',
    keySpecs: [['Surface max', '500 m²'], ['Pente max', '35 %'], ['Largeur de coupe', '18 cm'], ['Appli', 'Oui (Wi-Fi)']],
    table: { guidage: 'Fil', surface: '500 m²', pente: '35 %', hauteur: null },
    specs: [['Guidage', 'Fil périphérique (130 m et 180 cavaliers fournis)'], ['Surface maximale', '500 m² (usage idéal annoncé 500 à 600 m²)'], ['Pente maximale', '35 %'], ['Largeur de coupe', '18 cm'], ['Batterie', 'PowerShare 20 V 2 Ah'], ['Capteur de pluie', 'Oui'], ['Appli', 'Oui, via Wi-Fi']],
    strengths: ['Format adapté aux petits terrains', 'Batterie compatible avec l’outillage PowerShare de la marque', 'Appli et capteur de pluie'],
    limits: ['Fil à poser soi-même : compter une demi-journée ou plus', 'Hauteur de coupe non confirmée par une source officielle', 'Page fabricant indisponible au moment de la vérification'],
    checkedAt: '2026-12-03',
    verdict: [
      { p: 'Notre avis : un bon robot pour une pelouse simple de moins de 500 m², à condition d’accepter un peu de bricolage. Le fil ne dépend ni du GPS ni de la couverture réseau, mais il demande une demi-journée de pose, puis des réparations de temps en temps : un coup de bêche ou une taupe, et le robot s’arrête sur l’erreur « fil coupé ». Worx fournit des raccords, et son support conseille de chercher la coupure avec un détecteur de boucle ou un simple poste radio AM.' },
      { p: 'L’autre plainte qui revient chez les propriétaires de Landroid, c’est le Wi-Fi. L’appli affiche parfois le robot hors ligne alors qu’il capte, et Worx reconnaît qu’une station trop loin de la box rend la liaison instable. Si votre box est à l’autre bout de la maison, prévoyez un répéteur extérieur avant de commander.' },
      { p: 'Au-delà de 35 % de pente, ou si vous refusez de poser un fil, regardez plutôt le [Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd). Pour un rectangle de gazon derrière la maison, le WR165E suffit. Voir aussi [avec ou sans fil](/guides/robot-tondeuse-avec-ou-sans-fil).' }
    ]
  },
  {
    slug: 'bosch-indego-m-plus-700', category: 'tondeuse', brand: 'Bosch', model: 'Indego M+ 700 (06008B0303)', name: 'Bosch Indego M+ 700', asin: 'B08VJKC5RC',
    type: 'Fil périmétrique + cartographie',
    bestFor: 'Pour un jardin moyen jusqu’à 700 m² : tonte en lignes parallèles grâce à la cartographie LogiCut.',
    keySpecs: [['Surface max', '700 m²'], ['Pente max', '27 %'], ['Hauteur de coupe', '30 à 50 mm'], ['Autonomie', '75 min']],
    table: { guidage: 'Fil + cartographie', surface: '700 m²', pente: '27 %', hauteur: '30–50 mm' },
    specs: [['Guidage', 'Fil périphérique et cartographie LogiCut (175 m de fil, 240 cavaliers)'], ['Surface maximale', '700 m²'], ['Pente maximale', '27 %'], ['Largeur de coupe', '19 cm'], ['Hauteur de coupe', '30, 40 ou 50 mm'], ['Autonomie', '75 min'], ['Puissance acoustique garantie', '63 dB'], ['Appli', 'Oui ; compatible Alexa, Google Assistant, IFTTT']],
    strengths: ['Tonte méthodique en lignes plutôt qu’aléatoire', 'Bonne intégration aux assistants vocaux', 'Fabricant établi'],
    limits: ['Pente maximale plus modeste (27 %)', 'Seulement trois hauteurs de coupe', 'Fil à installer'],
    verdict: [{ p: 'Pour un terrain plutôt plat de taille moyenne, avec une tonte plus régulière qu’un robot aléatoire.' }],
    sourceUrl: 'https://www.bosch-presse.de/pressportal/de/en/autonomous-lawn-care-for-medium-and-large-gardens-bosch-robotic-lawnmowers-indego-m-700-and-indego-m-700-207232.html', sourceLabel: 'communiqué Bosch'
  },
  {
    slug: 'gardena-sileno-life-1000', category: 'tondeuse', brand: 'Gardena', model: 'SILENO life 1000 m² (15102-26)', name: 'Gardena SILENO life 1000', asin: 'B07MXQMML9',
    type: 'Fil périmétrique',
    bestFor: 'Pour un jardin jusqu’à 1 000 m² avec des pentes jusqu’à 35 %, piloté au clavier.',
    keySpecs: [['Surface max', '1 000 m²'], ['Pente max', '35 %'], ['Largeur de coupe', '22 cm'], ['Hauteur de coupe', '20 à 50 mm']],
    table: { guidage: 'Fil', surface: '1 000 m²', pente: '35 %', hauteur: '20–50 mm' },
    specs: [['Guidage', 'Fil périphérique (200 m et 300 cavaliers fournis)'], ['Surface maximale', '1 000 m²'], ['Pente maximale', '35 %'], ['Largeur de coupe', '22 cm'], ['Hauteur de coupe', '20 à 50 mm'], ['Commande', 'Clavier (version non « smart »)']],
    strengths: ['Grande surface pour un robot filaire', 'Hauteur de coupe basse possible (20 mm)', 'Pente de 35 %'],
    limits: ['Version sans appli Wi-Fi (la version smart a une autre référence)', 'Modèle ancien, risque de fin de série', 'Fil à installer'],
    verdict: [{ p: 'Un robot filaire simple pour les grands jardins, sans dépendance à une appli. Vérifiez la disponibilité : c’est une gamme en fin de cycle chez certains revendeurs.' }]
  },
  {
    // ASIN remplacé le 07/12/2026 : B0GDZ3W3PZ affichait « Actuellement indisponible ». B0GM8DMHLT = même lot i205 AWD + Garage S,
    // en stock, vendu par Navimow EU Official Store (amazon.fr relu le 07/12/2026).
    slug: 'segway-navimow-i205-awd', category: 'tondeuse', brand: 'Segway', model: 'Navimow i205 AWD (avec Garage S)', name: 'Segway Navimow i205 AWD', asin: 'B0GM8DMHLT', guide: 'mammotion-ou-segway-navimow',
    type: 'Sans fil : RTK réseau + caméra',
    bestFor: 'Pour un jardin jusqu’à 500 m² en pente, sans fil à poser et, là où le RTK réseau est disponible, sans antenne à installer, avec trois roues motrices.',
    keySpecs: [['Surface recommandée', '500 m²'], ['Pente max', '45 %'], ['Hauteur de coupe', '20 à 60 mm'], ['Antenne RTK', 'Fournie, facultative (RTK réseau)']],
    table: { guidage: 'NRTK + caméra', surface: '500 m²', pente: '45 %', hauteur: '20–60 mm' },
    // Chiffres de la notice i2 AWD en français, rév. 260109-A (§ 2.3, 3.3, 3.4, 4.4, 6.3), relue le 07/12/2026 :
    // https://navimow-support.zendesk.com/hc/en-us/article_attachments/55040459175193
    specs: [['Guidage', 'EFLS : RTK réseau (NRTK) + caméra 140°, sans fil'], ['Surface de tonte recommandée', '500 m², 125 m²/h (notice)'], ['Pente maximale', '45 % (24°) dans la zone, sur herbe sèche de 5 cm ; 45 % à la limite de la zone (notice)'], ['Transmission', '3 roues motrices'], ['Largeur de coupe', '18 cm'], ['Hauteur de coupe', '20 à 60 mm, réglage manuel'], ['Autonomie', '60 min'], ['Bruit (notice)', 'Puissance LWA 59 dB(A), pression LpA 51 dB(A), incertitude 3 dB(A)'], ['Antenne RTK', 'Antenne GNSS fournie, à installer seulement si le RTK réseau n’est pas disponible dans votre zone'], ['Antivol', 'Suivi GPS, alarmes sonores et notifications de levage et de sortie de zone (rayon réglable), code PIN ; exige un service 4G actif'], ['Connectivité', 'Connect+ (4G) offert 1 an, puis payant selon Navimow'], ['Étanchéité', 'IP66'], ['Garantie', '3 ans'], ['Inclus', 'Garage S']],
    envelope: { surface: 500, slope: 45, edge: 45 }, // m², % dans la zone, % en bordure : schéma surface/pente des guides
    strengths: ['Aucun fil à poser ; l’antenne fournie ne sert que sans RTK réseau', 'Trois roues motrices, 45 % en zone comme en bordure', 'Alarmes antivol sonores et code PIN (avec 4G active)'],
    limits: ['Service 4G payant après la première année, et nécessaire à l’antivol', 'Petite surface pour un robot de ce type', 'Hauteur de coupe à régler à la main'],
    verdict: [{ p: 'Le plus simple à mettre en route de la sélection : pas de fil, et l’antenne fournie ne sert que si le RTK réseau n’est pas disponible chez vous. Le positionnement réseau suppose une bonne couverture mobile au jardin.' }, { p: 'Vous hésitez avec un Mammotion ? Voir [Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow).' }],
    checkedAt: '2026-12-07',
    sourceUrl: 'https://fr.navimow.com/products/navimow-i2-awd-robot-lawn-mower', sourceLabel: 'site Navimow France'
  },
  {
    slug: 'ecovacs-goat-o600-rtk', category: 'tondeuse', brand: 'Ecovacs', model: 'GOAT O600 RTK', name: 'Ecovacs GOAT O600 RTK', asin: 'B0G5WQ1N37',
    type: 'Sans fil : RTK + vision',
    bestFor: 'Pour un jardin jusqu’à 600 m² avec obstacles : la caméra reconnaît plus de 200 types d’objets, dont les hérissons.',
    keySpecs: [['Surface max', '600 m²'], ['Pente max', '45 %'], ['Hauteur de coupe', '30 à 80 mm'], ['Bruit', '58 dB']],
    table: { guidage: 'RTK + vision', surface: '600 m²', pente: '45 %', hauteur: '30–80 mm' },
    specs: [['Guidage', 'RTK TrueMapping 2.0 + positionnement visuel'], ['Surface maximale', '600 m²'], ['Pente maximale', '45 %'], ['Hauteur de coupe', '30 à 80 mm'], ['Largeur de coupe', 'Non confirmée (valeur Amazon incohérente)'], ['Bruit', '58 dB'], ['Détection', 'Caméra IA, plus de 200 types d’obstacles'], ['Mise en route', 'Annoncée en 15 minutes']],
    strengths: ['Détection d’obstacles avancée', 'Plage de hauteur de coupe très large', 'Sans fil périmétrique'],
    limits: ['Station RTK listée dans le colis par Ecovacs UK, pas par la page française', 'Largeur de coupe non confirmée', 'Assemblage requis'],
    verdict: [{ p: 'Intéressant pour un jardin encombré (jeux, mobilier, animaux). D’après la fiche Ecovacs UK, la station de référence RTK est dans le colis, avec son câble de 10 m et ses piquets ; la page française ne détaille pas le contenu, vérifiez la fiche Amazon avant achat. Installez la station à l’écart des arbres et des murs.' }],
    sourceUrl: 'https://www.ecovacs.com/fr/goat-robotic-lawn-mower/goat-o600-rtk', sourceLabel: 'site Ecovacs France'
  },
  {
    // ASIN remplacé le 07/12/2026 : B0GL27NDQB (variante « avec support de nettoyage ») affichait « Actuellement indisponible ».
    // B0GJ5T8DRC = « MAMMOTION LUBA Mini 2 AWD 1000 Robot Tondeuse », en stock, vendu par Mammotion Technik (amazon.fr relu le 07/12/2026).
    slug: 'mammotion-luba-mini-2-awd-1000', category: 'tondeuse', brand: 'Mammotion', model: 'LUBA mini 2 AWD 1000', name: 'Mammotion LUBA mini 2 AWD', asin: 'B0GJ5T8DRC', guide: 'mammotion-ou-segway-navimow',
    type: 'Sans fil : RTK réseau + vision',
    bestFor: 'Pour un terrain jusqu’à 1 000 m² très pentu, sans antenne à installer, avec module 4G intégré.',
    keySpecs: [['Surface max', '1 000 m²'], ['Pente annoncée', '80 % (40 % en bordure)'], ['Hauteur de coupe', '20 à 65 mm'], ['Autonomie', '150 min']],
    table: { guidage: 'NetRTK + vision', surface: '1 000 m²', pente: '80 % (40 % en bordure)', hauteur: '20–65 mm' },
    specs: [['Guidage', 'NetRTK + vision IA à trois caméras, sans antenne'], ['Surface de tonte recommandée', '1 000 m² (notice)'], ['Pente maximale annoncée', '80 % (38,6°) dans la zone de tonte, 40 % (21,8°) en bordure (notice Mammotion EN, version 1.0 de 01/2026)'], ['Transmission', 'Roues motrices intégrales'], ['Largeur de coupe', '20 cm + disque de bordure 12 cm, coupe à 5,5 cm des murs selon Mammotion'], ['Hauteur de coupe', '20 à 65 mm, réglable dans l’appli'], ['Autonomie', '150 min'], ['Bruit (notice)', 'Puissance LWA 64 dB, pression LpA 56 dB, incertitude 3 dB ; la page du fabricant affiche 58 dB sans préciser la mesure'], ['Antivol (notice)', 'Suivi GPS, notification dans l’appli si le robot s’éloigne de plus de 50 m de sa zone, capteurs de levage et d’inclinaison ; ni alarme sonore ni code PIN décrits'], ['Connectivité', '4G intégrée, 3 ans de service inclus selon Mammotion'], ['Étanchéité', 'IPX6'], ['Garantie', '3 ans']],
    envelope: { surface: 1000, slope: 80, edge: 40 },
    strengths: ['Capacité de pente la plus élevée de la sélection', 'Disque de bordure pour finir les contours', 'Grande autonomie'],
    limits: ['Abonnement 4G requis après les trois ans offerts, tarif non publié sur la fiche du modèle', 'Antivol limité à une alerte de l’appli (robot déplacé à plus de 50 m) et au suivi GPS ; la notice ne mentionne pas d’alarme sonore', 'Robot plus complexe, beaucoup de réglages dans l’appli'],
    verdict: [{ p: 'Le choix des terrains difficiles.' }, { p: 'Vous hésitez avec un Navimow ? Voir [Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow).' }],
    // Notice officielle EN v1.0 (couverture et journal des révisions : 01/2026), § 3.2, 3.4, 5.4 et 9.1 ; page Mammotion du modèle ; relues le 07/12/2026.
    // https://assets.eu.ctfassets.net/n0e6ajgmrw5w/2G8eWw8DimhQHdFGvcTZEE/73310abf9eaddde9e9a44d4dc46efbde/LUBA_mini_2_AWD_1000_User_Manual_v1.0_EN_202601-2.pdf
    checkedAt: '2026-12-07',
    // Lien partenaire Impact (programme Mammotion Europe 25162), généré le 07/12/2026 par l’éditeur ;
    // destination configurée : https://fr.mammotion.com/products/robot-tondeuse-luba-mini-2-awd-1000. Vide = aucun bouton ni mention Impact.
    partner: { name: 'Mammotion', url: 'https://mammotiontech.pxf.io/L07dqo' },
    // Photo d’illustration retenue par l’éditeur (07/12/2026) : visuel Impact Mammotion Europe « Lifestyle Image3_Evergreen_2528x1696 »,
    // ID 3788363, décrit par Impact comme « Lifestyle Image of LUBA 3 AWD » : ce n’est pas la variante 1000, ne pas l’y attribuer :
    // photo d’ambiance, légende et alt nomment le modèle montré.
    // Original JPEG 2528×1696 (749 557 octets) redimensionné en WebP 1200×805.
    image: { src: '/images/mammotion-robot-tondeuse-illustration.webp', alt: 'Robot tondeuse Mammotion LUBA 3 AWD sur une pelouse devant une maison contemporaine', caption: 'Photo d’illustration : Mammotion LUBA 3 AWD', credit: 'Mammotion' },
    guidanceNote: 'Mammotion annonce que ce positionnement n’est pas affecté par les zones couvertes, comme les arbres ou les auvents ; Le Robot Idéal ne l’a pas testé. La notice demande une station de charge dégagée : ni arbre ni bâtiment à moins de 1,5 m à gauche, à droite et devant elle. L’association à l’application se fait par la carte SIM 4G intégrée ou par Wi-Fi.',
    sourceUrl: 'https://eu.mammotion.com/products/luba-mini-2-awd-1000-robot-lawn-mower', sourceLabel: 'site Mammotion Europe'
  },
  {
    slug: 'dreame-a1-pro', category: 'tondeuse', brand: 'Dreame', model: 'A1 Pro (MLLA7210)', name: 'Dreame A1 Pro', asin: 'B0DR35G7P3',
    type: 'Sans fil : LiDAR 3D',
    bestFor: 'Pour un grand terrain jusqu’à 2 000 m² sous les arbres : guidage LiDAR, sans fil, sans RTK ni signal satellite.',
    keySpecs: [['Surface max', '2 000 m²'], ['Pente max', '45 %'], ['Hauteur de coupe', '30 à 70 mm'], ['Guidage', 'LiDAR 3D']],
    table: { guidage: 'LiDAR 3D', surface: '2 000 m²', pente: '45 %', hauteur: '30–70 mm' },
    specs: [['Guidage', 'LiDAR 3D 360° OmniSense, ni fil ni RTK'], ['Surface maximale', '2 000 m² (mode efficacité, 1 000 m² par 24 h en standard)'], ['Pente maximale', '45 %'], ['Largeur de coupe', '22 cm'], ['Hauteur de coupe', '30 à 70 mm'], ['Batterie', '5 Ah, recharge 65 min'], ['Étanchéité', 'IPX6'], ['Antivol', 'Alerte sonore et notification en cas de levage'], ['Option', 'Module cellulaire vendu à part']],
    strengths: ['Ne dépend ni du GPS ni du réseau : à l’aise sous les arbres', 'Grande surface', 'Recharge rapide'],
    limits: ['Le module cellulaire est en option', 'Autonomie non publiée', 'Robot volumineux pour un petit jardin'],
    verdict: [{ p: 'Le LiDAR contourne la principale faiblesse des robots RTK : les zones couvertes par les arbres ou entourées de murs. Le plus polyvalent de la sélection pour les grands terrains.' }],
    sourceUrl: 'https://fr.dreametech.com/products/robot-tondeuse-dreame-a1-pro', sourceLabel: 'site Dreame France'
  },

  // ——— Robots de piscine ———
  {
    slug: 'intex-zx300', category: 'piscine', brand: 'Intex', model: 'ZX300 (28005EX)', name: 'Intex ZX300', asin: 'B08DJ8JDMB',
    sourceUrl: 'https://www.intex.fr/robot-piscine/4173-28005ex-robot-de-piscine-zx300-6941057420714.html', sourceLabel: 'fiche produit Intex France', checkedAt: '2026-12-15',
    type: 'Hydraulique, fond + parois',
    bestFor: 'Pour une piscine tubulaire Intex : branché sur la filtration du bassin, sans moteur ni câble électrique dans l’eau.',
    keySpecs: [['Bassin max', '6,10 m (rond) ou 7,32 × 3,66 m'], ['Nettoie', 'Fond + parois'], ['Alimentation', 'Filtration du bassin'], ['Débit requis', '6 à 13 m³/h']],
    table: { nettoie: 'Fond, parois', alim: 'Hydraulique (filtration)', duree: 'Tant que la filtration tourne', bassin: '6,10 m rond, 7,32 × 3,66 m' },
    specs: [['Alimentation', 'Hydraulique : se branche sur la buse de refoulement (38 mm, adaptateur 32 mm inclus)'], ['Débit de filtration requis', '6 à 13 m³/h'], ['Bassin', 'Jusqu’à 6,10 m de diamètre (rond), 7,32 × 3,66 m (rectangulaire)'], ['Nettoie', 'Fond et parois, jusqu’à la ligne d’eau'], ['Collecteur', '1,8 L, particules dès 0,15 mm'], ['Brosses', '2 brosses rotatives et 2 brosses PVC, 4 roues'], ['Type de piscine', 'Tubulaires Intex (sauf autostables)']],
    strengths: ['Conçu par le fabricant des piscines tubulaires Intex', 'Aucun moteur électrique dans le bassin', 'Monte aux parois'],
    limits: ['Ne convient pas aux piscines autostables (autoportantes)', 'Dépend du débit de la filtration : 6 m³/h minimum', 'Tubulaires Intex uniquement selon le fabricant'],
    verdict: [{ p: 'Le choix logique pour une tubulaire Intex : c’est le fabricant du bassin qui annonce la compatibilité. Vérifiez le débit de votre groupe de filtration, au moins 6 m³/h. Pour une piscine autostable, Intex l’exclut.' }]
  },
  {
    slug: 'intex-zx500r', category: 'piscine', brand: 'Intex', model: 'ZX500R (28624)', name: 'Intex ZX500R', asin: 'B0DVH5TQ2S',
    sourceUrl: 'https://www.intex.fr/robot-piscine/4994-28624-robot-de-piscine-electrique-zx500r-6941057429106.html', sourceLabel: 'fiche produit Intex France', checkedAt: '2026-12-15',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour un hors-sol sans câble ni branchement sur la filtration : batterie, deux modes de trajet pour bassins ronds ou non.',
    keySpecs: [['Surface par cycle', '176 m²'], ['Autonomie', '2 h (recharge 3 h)'], ['Profondeur max', '2 m'], ['Filtration', '180 µm, panier 3 L']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '2 h (recharge 3 h)', bassin: '176 m²' },
    specs: [['Alimentation', 'Batterie rechargeable, 2 h d’autonomie, recharge 3 h'], ['Surface', 'Jusqu’à 176 m² par cycle, profondeur jusqu’à 2 m'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Filtration', '180 µm, panier de 3 L'], ['Trajets', '2 modes : piscines rondes et non rondes, boussole électronique'], ['Filtration du bassin', 'Utilisable avec un débit jusqu’à 11 m³/h'], ['Autres', 'IPX8, arrêt hors de l’eau, crochet de récupération inclus'], ['Type de piscine', 'Hors sol et enterrée']],
    strengths: ['Aucun câble ni branchement sur la filtration', 'Mode de trajet pour les bassins ronds', 'Nettoie aussi la ligne d’eau'],
    limits: ['Intex ne cite pas les piscines tubulaires ni autostables nommément', 'Autonomie de 2 h', 'Stock faible sur Amazon au 15/12/2026'],
    verdict: [{ p: 'L’option sans fil d’Intex, annoncée pour toutes les piscines hors sol. La fiche ne cite pas nommément les tubulaires ni les autostables : pour un bassin souple, faites confirmer la compatibilité par le vendeur.' }]
  },
  {
    slug: 'zodiac-tornax-gt3220', category: 'piscine', brand: 'Zodiac', model: 'TornaX GT 3220 (WR000189)', name: 'Zodiac TornaX GT 3220', asin: 'B089KNWSZL',
    type: 'Filaire, fond + parois',
    bestFor: 'Pour un petit bassin jusqu’à 9 × 4 m, enterré ou hors-sol à parois rigides : simple et léger.',
    keySpecs: [['Bassin max', '9 × 4 m'], ['Nettoie', 'Fond + parois'], ['Câble', '16,5 m'], ['Poids', '5,5 kg']],
    table: { nettoie: 'Fond, parois', alim: 'Filaire', duree: '150 min (câble 16,5 m)', bassin: '9 × 4 m' },
    specs: [['Alimentation', 'Filaire 230 V, câble 16,5 m'], ['Bassin', 'Jusqu’à 36 m², 9 × 4 m'], ['Nettoie', 'Fond et parois'], ['Cycle', '150 min'], ['Filtration', '100 µm (filtres 60 et 200 µm en option)'], ['Poids', '5,5 kg'], ['Type de piscine', 'Enterrée et hors-sol à parois rigides'], ['Appli', 'Non']],
    strengths: ['Léger, facile à sortir de l’eau', 'Filtres optionnels selon la saison', 'Compatible hors-sol rigide'],
    limits: ['Ne nettoie pas la ligne d’eau', 'Petits bassins uniquement', 'Pas de baignade pendant le cycle'],
    verdict: [{ p: 'Une entrée en matière fiable pour les petits bassins. Le titre Amazon parle de « robot de fond », mais la fiche et le catalogue Zodiac indiquent fond et parois.' }]
  },
  {
    slug: 'zodiac-cnx-20', category: 'piscine', brand: 'Zodiac', model: 'CNX 20', name: 'Zodiac CNX 20', asin: 'B08QMJZCPX',
    type: 'Filaire, fond + parois + ligne d’eau',
    bestFor: 'Pour une piscine familiale jusqu’à 10 × 5 m : nettoyage complet avec un grand filtre cyclonique de 4 L.',
    keySpecs: [['Bassin max', '10 × 5 m'], ['Nettoie', 'Fond, parois, ligne'], ['Câble', '15 m'], ['Filtre', '4 L, 100 µm']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Filaire', duree: '90 / 150 min (câble 15 m)', bassin: '10 × 5 m' },
    specs: [['Alimentation', 'Filaire, câble 15 m'], ['Bassin', 'Jusqu’à 10 × 5 m (50 m²)'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Cycles', '90 min (fond seul) ou 150 min (complet)'], ['Filtration', 'Filtre cyclonique 4 L, 100 µm'], ['Appli', 'Non']],
    strengths: ['Nettoyage complet jusqu’à la ligne d’eau', 'Grand filtre, moins de vidages', 'Deux cycles au choix'],
    limits: ['Poids du robot seul non confirmé', 'Câble à démêler de temps en temps', 'Fiche officielle non consultée'],
    verdict: [{ p: 'Le robot filaire « tout-en-un » pour le bassin familial classique.' }]
  },
  {
    slug: 'dolphin-nautilus-cc-pro', category: 'piscine', brand: 'Dolphin (Maytronics)', model: 'Nautilus CC Pro (99996207-EU)', name: 'Dolphin Nautilus CC Pro', asin: 'B0BP8G6T4Z',
    type: 'Filaire, fond + parois + ligne d’eau',
    bestFor: 'Pour une grande piscine enterrée jusqu’à 15 m, avec pilotage depuis l’appli.',
    keySpecs: [['Bassin max', '15 m'], ['Nettoie', 'Fond, parois, ligne'], ['Câble', '17 m'], ['Cycle', '120 min']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Filaire', duree: '120 min (câble 17 m)', bassin: '15 m' },
    specs: [['Alimentation', 'Filaire, câble 17 m (fiche Maytronics EU)'], ['Bassin', 'Jusqu’à 15 m de long'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Cycle', '120 min'], ['Filtration', 'Kits fins et ultra-fins (microns non publiés)'], ['Poids', '7,88 kg'], ['Type de piscine', 'Enterrée selon Maytronics Europe (Amazon le présente comme hors-sol)'], ['Appli', 'Oui, Wi-Fi']],
    strengths: ['Grands bassins jusqu’à 15 m', 'Appli pour programmer et piloter', 'Marque spécialisée'],
    limits: ['Désaccord entre Amazon (hors-sol) et le fabricant (enterrée) : vérifiez votre type de bassin', 'Finesse de filtration non chiffrée', 'Filaire'],
    verdict: [{ p: 'Pour les grandes piscines enterrées. Si votre bassin est hors-sol, interrogez le vendeur avant achat : la fiche européenne du fabricant ne le prévoit pas.' }],
    sourceUrl: 'https://www.maytronics.com/global/robotic-pool-cleaners/dolphin-pool-cleaners/best-performance/dolphin-nautilus-cc-pro/99996207-EU.html', sourceLabel: 'site Maytronics'
  },
  {
    slug: 'dolphin-liberty-300', category: 'piscine', brand: 'Dolphin (Maytronics)', model: 'Liberty 300 (99998130-EU)', name: 'Dolphin Liberty 300', asin: 'B0BZSRXWGB',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour une piscine jusqu’à 10 m, enterrée ou hors-sol, sans câble à gérer et sans appli.',
    keySpecs: [['Bassin max', '10 m'], ['Autonomie', '150 min'], ['Recharge', 'Induction'], ['Poids', '8,1 kg']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '150 min', bassin: '10 m' },
    specs: [['Alimentation', 'Batterie 126 Wh, recharge par induction (connecteur magnétique)'], ['Autonomie', '150 min'], ['Bassin', 'Jusqu’à 10 m'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Mode Éco', '3 cycles de fond par charge'], ['Filtration', 'Kits combiné et ultra-fin fournis (microns non publiés)'], ['Poids', '8,1 kg'], ['Type de piscine', 'Enterrée et hors-sol'], ['Appli', 'Non']],
    strengths: ['Aucun câble dans le bassin', 'Recharge sans contact électrique exposé', 'Compatible hors-sol'],
    limits: ['Il faut le sortir de l’eau pour le recharger', 'Pas d’appli', 'Finesse de filtration non chiffrée'],
    verdict: [{ p: 'Le sans-fil d’une marque spécialisée, sans fioriture. Pensez au poids du robot plein d’eau au moment de le sortir.' }],
    sourceUrl: 'https://www.maytronics.com/global/dolphin-liberty-300/99998130-EU.html', sourceLabel: 'site Maytronics'
  },
  {
    slug: 'wybot-c1', category: 'piscine', brand: 'Wybot', model: 'C1 (OS7010C)', name: 'Wybot C1', asin: 'B0CR44HK52',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour une piscine jusqu’à 150 m² : sans fil, retour automatique au bord en fin de batterie, planification.',
    keySpecs: [['Bassin max', '150 m²'], ['Autonomie', '150 min'], ['Filtration', '180 µm'], ['Poids', '8,5 kg']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '150 min', bassin: '150 m²' },
    specs: [['Alimentation', 'Batterie, recharge en 3 h'], ['Autonomie', '150 min'], ['Bassin', 'Jusqu’à 150 m²'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Filtration', '180 µm (manuel Wybot)'], ['Poids', '8,5 kg'], ['Planification', 'Tous les 2, 3 ou 7 jours'], ['Retour', 'Revient vers le bord batterie faible'], ['Appli', 'Oui']],
    strengths: ['Retour automatique au bord', 'Planification intégrée', 'Grande surface annoncée'],
    limits: ['Filtration moins fine (180 µm) que d’autres modèles', 'Type de piscine non précisé', 'Un modèle plus récent existe sous une autre référence'],
    verdict: [{ p: 'Un sans-fil bien équipé pour les bassins moyens à grands. Vérifiez la référence exacte au moment de l’achat : un C1 plus récent circule sous un autre ASIN.' }]
  },
  {
    slug: 'aiper-scuba-s1', category: 'piscine', brand: 'Aiper', model: 'Scuba S1 (2026)', name: 'Aiper Scuba S1', asin: 'B0CPSQBFNG',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour un nettoyage complet sans fil, avec filtration ultra-fine et un mode Éco qui prolonge l’autonomie.',
    keySpecs: [['Autonomie', '180 min (270 en Éco)'], ['Filtration', '180 µm + 3 µm'], ['Filtre', '3,5 L'], ['Poids', '7,5 kg']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '180 min (Éco 270)', bassin: null },
    specs: [['Alimentation', 'Batterie 112 Wh'], ['Autonomie', 'Jusqu’à 180 min (Auto/Fond/Parois), 240 à 270 min en Éco'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Filtration', '180 µm + filtre ultra-fin 3 µm'], ['Panier', '3,5 L'], ['Poids', '7,5 kg'], ['Appli', 'Oui'], ['Taille de bassin', 'Non confirmée par une source primaire']],
    strengths: ['Filtration ultra-fine', 'Autonomie étendue en mode Éco', 'Léger pour un sans-fil'],
    limits: ['Taille de bassin maximale non confirmée', 'Plusieurs millésimes et couleurs sous des ASIN différents', 'Page fabricant indisponible'],
    verdict: [{ p: 'Un sans-fil complet et léger. Assurez-vous d’acheter le millésime 2026 indiqué sur la page.' }]
  },
  {
    slug: 'beatbot-aquasense-2', category: 'piscine', brand: 'Beatbot', model: 'AquaSense 2', name: 'Beatbot AquaSense 2', asin: 'B0DNMCFQ7K',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour une grande piscine jusqu’à 300 m² : remonte seul en surface pour être récupéré, recharge sans fil.',
    keySpecs: [['Bassin max', '300 m²'], ['Autonomie', '150 à 240 min'], ['Remontée', 'Automatique'], ['Poids', '10,5 kg']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '150 min (240 fond seul)', bassin: '300 m²' },
    specs: [['Alimentation', 'Batterie 10 000 mAh, recharge sans fil 3,5 à 4 h'], ['Autonomie', '240 min (fond seul) ; 150 min annoncées en mode complet'], ['Bassin', 'Jusqu’à 300 m²'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Sortie de l’eau', 'Remontée automatique SmartDrain, rappel depuis l’appli'], ['Filtration', '150 µm (fiche Beatbot US)'], ['Panier', '2 L'], ['Poids', '10,47 kg']],
    strengths: ['Remonte seul : plus besoin de crochet pour le sortir', 'Très grande surface', 'Recharge sans fil'],
    limits: ['Le plus lourd de la sélection', 'Panier de 2 L, plus petit que d’autres', 'Type de piscine non précisé'],
    verdict: [{ p: 'Le confort d’usage avant tout : la remontée automatique règle le principal défaut des robots sans fil, les sortir de l’eau.' }],
    sourceUrl: 'https://fr.beatbot.com/products/aquasense-2', sourceLabel: 'site Beatbot France'
  },
  {
    slug: 'aiper-ecosurfer-s2', category: 'piscine', brand: 'Aiper', model: 'EcoSurfer S2 (SKS2-FR)', name: 'Aiper EcoSurfer S2', asin: 'B0GFWKSQVZ',
    type: 'Skimmer solaire de surface',
    bestFor: 'En complément d’un robot de fond : il ramasse feuilles et insectes à la surface, rechargé par le soleil.',
    keySpecs: [['Nettoie', 'Surface'], ['Recharge', 'Solaire + secteur'], ['Filtration', '150 µm'], ['Chlore', 'Compartiment 3"']],
    table: { nettoie: 'Surface', alim: 'Solaire + batterie', duree: 'Continu au soleil', bassin: null },
    specs: [['Alimentation', 'Batterie, recharge solaire et secteur'], ['Autonomie', 'En continu au soleil ; jusqu’à 35 h annoncées avec recharge secteur'], ['Nettoie', 'Surface uniquement'], ['Filtration', '150 µm'], ['Diffuseur', 'Compartiment pour pastilles de chlore 3 pouces'], ['Appli', 'Oui']],
    strengths: ['Capte les débris avant qu’ils ne coulent', 'Fonctionne en continu au soleil', 'Peu d’entretien'],
    limits: ['Ne nettoie ni le fond ni les parois', 'Compatibilité hors-sol non confirmée sur la fiche française', 'Poids non communiqué'],
    verdict: [{ p: 'Pas un robot de fond, mais un excellent complément sous les arbres : moins de feuilles au fond, moins de travail pour le robot principal.' }]
  }
]

export const products = raw.map(p => ({ ...amazonSource(p.asin), ...p, checkedAt: p.checkedAt ?? checkedAt }))

export const productBySlug = slug => products.find(p => p.slug === slug)
export const productsByCategory = key => products.filter(p => p.category === key)
// Marques dont un lien partenaire (hors Amazon) est réellement renseigné : pilote les mentions d’affiliation.
export const partnerNames = [...new Set(products.filter(p => p.partner?.url).map(p => p.partner.name))]
