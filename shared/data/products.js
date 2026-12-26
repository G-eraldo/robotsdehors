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
    keySpecs: [['Surface max', '500 m²'], ['Pente max', '35 %'], ['Largeur de coupe', '18 cm'], ['Hauteur de coupe', '30 à 60 mm']],
    table: { guidage: 'Fil', surface: '500 m²', pente: '35 %', hauteur: '30–60 mm' },
    specs: [['Guidage', 'Fil périphérique (150 m et 210 piquets selon Worx, 130 m et 180 cavaliers selon la fiche Amazon)'], ['Surface maximale', '500 m²'], ['Pente maximale', '35 %'], ['Largeur de coupe', '18 cm'], ['Hauteur de coupe', '30 à 60 mm'], ['Niveau sonore', '67 dB, sans précision sur la mesure'], ['Poids', '9,5 kg avec batterie'], ['Batterie', 'PowerShare 20 V 2 Ah'], ['Capteur de pluie', 'Oui'], ['Appli', 'Oui, via Wi-Fi']],
    strengths: ['Format adapté aux petits terrains', 'Batterie compatible avec l’outillage PowerShare de la marque', 'Appli et capteur de pluie'],
    limits: ['Fil à poser soi-même : compter une demi-journée ou plus', 'Longueur de fil fournie différente chez Worx et sur Amazon : vérifiez le contenu du colis', 'Surface limitée à 500 m²'],
    checkedAt: '2026-12-21',
    sourceUrl: 'https://eu.worx.com/fr-fr/robot-tondeuse-landroid-s-robot-tondeuse-pour-pelouses-jusqua-500-m2-wr165e/', sourceLabel: 'site Worx France',
    verdict: [
      { p: 'Notre avis : un bon robot pour une pelouse simple de moins de 500 m², à condition d’accepter un peu de bricolage. Le fil ne dépend ni du GPS ni de la couverture réseau, mais il demande une demi-journée de pose, puis des réparations de temps en temps : un coup de bêche ou une taupe, et le robot s’arrête sur l’erreur « fil coupé ». Worx fournit des raccords, et son support conseille de chercher la coupure avec un détecteur de boucle ou un simple poste radio AM.' },
      { p: 'L’autre plainte qui revient chez les propriétaires de Landroid, c’est le Wi-Fi. L’appli affiche parfois le robot hors ligne alors qu’il capte, et Worx reconnaît qu’une station trop loin de la box rend la liaison instable. Si votre box est à l’autre bout de la maison, prévoyez un répéteur extérieur avant de commander.' },
      { p: 'Au-delà de 35 % de pente, ou si vous refusez de poser un fil, regardez plutôt le [Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd). Pour un rectangle de gazon derrière la maison, le WR165E suffit. Voir aussi [avec ou sans fil](/guides/robot-tondeuse-avec-ou-sans-fil). Avant l’hiver, Worx demande de retirer la batterie : les étapes sont dans [notre guide d’hivernage](/guides/hivernage-robot-tondeuse).' }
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
    verdict: [
      { p: 'Notre avis, sur documents : un robot à fil pour un terrain presque plat, entre 500 et 700 m². Son intérêt est la cartographie LogiCut : il tond en lignes parallèles au lieu de changer de direction au hasard.' },
      { p: 'La pente décide. Bosch annonce 27 %, la limite la plus basse de notre sélection. Mesurez l’endroit le plus raide avant d’acheter : au-delà, le [Gardena SILENO life 1000](/robots-tondeuses/gardena-sileno-life-1000), lui aussi à fil, est annoncé à 35 % hors bordure.' },
      { p: 'Prévoyez la pose : 175 m de fil et 240 cavaliers sont fournis. La hauteur de coupe se limite à trois positions, 30, 40 ou 50 mm.' }
    ],
    sourceUrl: 'https://www.bosch-presse.de/pressportal/de/en/autonomous-lawn-care-for-medium-and-large-gardens-bosch-robotic-lawnmowers-indego-m-700-and-indego-m-700-207232.html', sourceLabel: 'communiqué Bosch'
  },
  {
    slug: 'gardena-sileno-life-1000', category: 'tondeuse', brand: 'Gardena', model: 'SILENO life 1000 m² (15102-26)', name: 'Gardena SILENO life 1000', asin: 'B07MXQMML9',
    type: 'Fil périmétrique',
    bestFor: 'Pour un jardin jusqu’à 1 000 m² avec des pentes jusqu’à 35 % hors bordure, piloté au clavier.',
    keySpecs: [['Surface max', '1 000 m²'], ['Pente max', '35 % (10 % le long du fil)'], ['Largeur de coupe', '22 cm'], ['Hauteur de coupe', '20 à 50 mm']],
    table: { guidage: 'Fil', surface: '1 000 m²', pente: '35 % (10 % en bordure)', hauteur: '20–50 mm' },
    specs: [['Guidage', 'Fil périphérique (200 m et 300 cavaliers selon la fiche Amazon)'], ['Surface maximale', '1 000 m²'], ['Pente maximale', '35 % dans la zone, 10 % le long du fil (notice)'], ['Largeur de coupe', '22 cm'], ['Hauteur de coupe', '20 à 50 mm'], ['Autonomie', '65 min de tonte en moyenne, recharge 60 min (notice)'], ['Bruit (notice)', 'Puissance garantie 58 dB(A), pression 45 dB(A)'], ['Passage minimal', '60 cm entre deux fils (notice)'], ['Poids', '8,3 kg (notice)'], ['Commande', 'Clavier (version non « smart »)']],
    strengths: ['Grande surface pour un robot filaire', 'Hauteur de coupe basse possible (20 mm)', 'Discret sur le papier : 58 dB(A) garantis'],
    limits: ['Version sans appli Wi-Fi (la version smart a une autre référence)', 'Classé « Legacy Model » par Gardena : vérifiez la disponibilité', 'Pente limitée à 10 % le long du fil, à poser soi-même'],
    verdict: [
      { p: 'Notre avis, sur documents : le choix filaire pour une grande pelouse sans talus. Il est annoncé pour 1 000 m², là où le [Bosch Indego M+ 700](/robots-tondeuses/bosch-indego-m-plus-700) s’arrête à 700 m², et sa coupe descend à 20 mm.' },
      { p: 'Méfiez-vous des 35 % de pente : ils valent au milieu de la pelouse. Le long du fil, la notice s’arrête à 10 % ; au-delà, elle demande de poser le fil à 20 cm du bord. Dans un passage étroit, prévoyez au moins 60 cm entre les deux fils.' },
      { p: 'Gardena classe ce robot parmi ses anciens modèles : vérifiez la référence et le stock avant de commander. Son parcours est aléatoire, alors que le Bosch tond en lignes. Pour le ranger en fin de saison, suivez [notre guide d’hivernage](/guides/hivernage-robot-tondeuse).' }
    ],
    // Notice officielle EN « SILENO city / smart SILENO city / SILENO life / smart SILENO life » du 20/08/2021, § 3.4.3 et 8.1, lue le 21/12/2026.
    checkedAt: '2026-12-21',
    sourceUrl: 'https://content.tdr.dss.husqvarnagroup.net/pub000082233/doc000150014', sourceLabel: 'notice Gardena SILENO life (en anglais)'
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
    seoDescription: 'Segway Navimow i205 AWD : 500 m² recommandés, 45 % de pente, aucun fil à poser. Antenne, 4G payante après un an, antivol : ce qu’il faut savoir.',
    envelope: { surface: 500, slope: 45, edge: 45 }, // m², % dans la zone, % en bordure : schéma surface/pente des guides
    strengths: ['Aucun fil à poser ; l’antenne fournie ne sert que sans RTK réseau', 'Trois roues motrices, 45 % en zone comme en bordure', 'Alarmes antivol sonores et code PIN (avec 4G active)'],
    limits: ['Service 4G payant après la première année, et nécessaire à l’antivol', 'Petite surface pour un robot de ce type', 'Hauteur de coupe à régler à la main'],
    verdict: [
      { p: 'Notre avis, sur documents : le plus simple à mettre en route de la sélection. Il n’y a pas de fil, et l’antenne fournie ne sert que si le RTK réseau n’est pas disponible chez vous. Son point fort est la bordure : 45 % de pente annoncés en zone comme en limite de tonte.' },
      { p: 'Vérifiez deux choses avant de commander. La couverture mobile au fond du jardin, car le positionnement réseau en dépend. Et le budget après la première année : le service 4G devient payant, et l’antivol ne fonctionne pas sans lui.' },
      { p: 'Les 500 m² recommandés laissent peu de réserve. Avec la marge de 20 à 30 % que nous conseillons, il convient plutôt à une pelouse de 400 m². Vous hésitez avec un modèle plus grand ? Voir [Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow).' }
    ],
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
    verdict: [
      { p: 'Notre avis, sur documents : le robot à regarder pour un jardin encombré de jeux, de mobilier ou d’animaux. Ecovacs annonce plus de 200 types d’obstacles reconnus par la caméra. Sa coupe monte à 80 mm, la plus haute de la sélection.' },
      { p: 'D’après la fiche Ecovacs UK, la station de référence RTK est dans le colis, avec son câble de 10 m et ses piquets. La page française ne détaille pas le contenu : vérifiez la fiche Amazon avant achat. Installez la station à l’écart des arbres et des murs.' },
      { p: 'Si votre pelouse est surtout sous les arbres, regardez plutôt le [Dreame A2 1200](/robots-tondeuses/dreame-a2-1200), qui se repère sans satellite. Si vous ne voulez installer aucune antenne, comparez avec le [Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd).' }
    ],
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
    verdict: [
      { p: 'Notre avis, sur documents : c’est le modèle à regarder quand la pente élimine les autres. La notice annonce 80 % dans la zone de tonte, contre 45 % au mieux pour le reste de notre sélection. Attention, elle s’arrête à 40 % en bordure : si votre pelouse se termine sur un talus plus raide, il faudra reculer la limite de tonte.' },
      { p: 'Il n’y a ni fil ni antenne à poser, car la position est corrigée par le réseau mobile. Vérifiez donc la 4G au fond du jardin avant de commander. Le service est inclus trois ans, puis payant, à un tarif que la fiche Mammotion ne publie pas.' },
      { p: 'Pour une pelouse plate de moins de 500 m², il est surdimensionné : le [Worx Landroid Plus](/robots-tondeuses/worx-landroid-plus-wr165e) suffit si vous acceptez de poser un fil.' },
      { p: 'Vous hésitez avec un Navimow ? Voir [Mammotion ou Segway Navimow](/guides/mammotion-ou-segway-navimow).' }
    ],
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
    guidanceNote: 'Mammotion annonce que ce positionnement n’est pas affecté par les zones couvertes, comme les arbres ou les auvents ; Le Robot Idéal ne l’a pas testé. La notice demande une station de charge dégagée : ni arbre ni bâtiment à moins de 1,5 m à gauche, à droite et devant elle. L’association à l’application se fait par la carte SIM 4G intégrée ou par Wi-Fi.',
    sourceUrl: 'https://eu.mammotion.com/products/luba-mini-2-awd-1000-robot-lawn-mower', sourceLabel: 'site Mammotion Europe'
  },
  {
    // Remplace l’A1 Pro (B0DR35G7P3, indisponible sur Amazon.fr) le 26/12/2026.
    slug: 'dreame-a2-1200', category: 'tondeuse', brand: 'Dreame', model: 'A2 1200 (MXXA8203)', name: 'Dreame A2 1200', asin: 'B0GH7HVQV4',
    type: 'Sans fil : LiDAR 3D + caméra',
    bestFor: 'Pour un terrain jusqu’à 1 200 m² sous les arbres : guidage LiDAR et caméra, sans fil ni station RTK.',
    keySpecs: [['Surface max', '1 200 m²'], ['Pente max', '50 %'], ['Hauteur de coupe', '30 à 70 mm'], ['Guidage', 'LiDAR 3D + caméra']],
    table: { guidage: 'LiDAR 3D + caméra', surface: '1 200 m²', pente: '50 %', hauteur: '30–70 mm' },
    specs: [['Guidage', 'OmniSense 2.0 : LiDAR 3D 360° + caméra IA, ni fil ni station RTK'], ['Surface de tonte', '1 200 m² (800 m² par 24 h en standard, 1 600 m² en mode efficacité)'], ['Pente maximale', '50 % (26,5°)'], ['Transmission', '2 roues motrices, moteurs de moyeu'], ['Largeur de coupe', '22 cm'], ['Hauteur de coupe', '30 à 70 mm, réglable dans l’appli'], ['Bordures', 'Disque à moins de 5 cm du bord selon Dreame'], ['Bruit', 'Moins de 55 dB en mode standard, mesure interne Dreame'], ['Batterie', '4 Ah'], ['Poids', '16,3 kg'], ['Étanchéité', 'IPX6'], ['Antivol', 'Signal sonore et alerte dans l’appli en cas de levage'], ['Connectivité', 'Module 4G, 1 an d’utilisation offert']],
    strengths: ['Se repère sans satellite : adapté aux jardins arborés', '50 % de pente annoncés', 'Module 4G intégré, 1 an offert'],
    limits: ['Deux roues motrices seulement', 'Autonomie et pente en bordure non publiées', 'Conditions de la 4G après la première année non précisées sur la fiche', 'Deux terrains séparés : il faut acheter une seconde station de recharge'],
    checkedAt: '2026-12-26',
    verdict: [
      { p: 'Notre avis, sur documents : le choix à regarder en premier pour un jardin arboré jusqu’à 1 200 m². Son LiDAR contourne la principale faiblesse des robots RTK : les zones couvertes par les arbres ou entourées de murs.' },
      { p: 'Lisez bien la surface annoncée. En mode standard, Dreame donne 800 m² par 24 heures ; il faut le mode efficacité pour monter à 1 600 m². L’autonomie par charge n’est pas publiée.' },
      { p: 'Il annonce 50 % de pente avec deux roues motrices. Au-delà, regardez le [Mammotion LUBA mini 2 AWD](/robots-tondeuses/mammotion-luba-mini-2-awd-1000). Pour moins de 500 m², ce robot est surdimensionné : le [Segway Navimow i205 AWD](/robots-tondeuses/segway-navimow-i205-awd) est plus adapté.' }
    ],
    sourceUrl: 'https://fr.dreametech.com/products/dreame-robot-tondeuse-a2-1200', sourceLabel: 'site Dreame France'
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
    verdict: [
      { p: 'Notre avis, sur documents : le choix logique pour une piscine tubulaire Intex, car c’est le fabricant du bassin qui annonce la compatibilité. Pour une piscine autostable, Intex l’exclut.' },
      { p: 'Tout dépend de votre pompe. Le robot n’a pas de moteur : il avance avec l’eau de la filtration et demande 6 à 13 m³/h. Cherchez le débit dans la notice de votre pompe avant de commander. En dessous de 6 m³/h, ce n’est pas le bon modèle.' },
      { p: 'Il nettoie le fond et les parois, avec un collecteur de 1,8 L à vider. Si vous préférez ne rien brancher sur la filtration, l’[Intex ZX500R](/robots-piscine/intex-zx500r) fonctionne sur batterie. Les autres cas sont dans [robot de piscine hors-sol](/guides/robot-piscine-hors-sol).' }
    ]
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
    verdict: [
      { p: 'Notre avis, sur documents : l’option sans fil d’Intex, annoncée pour toutes les piscines hors sol et enterrées. Elle convient si votre pompe est trop faible pour un robot hydraulique, ou si vous voulez aussi nettoyer la ligne d’eau.' },
      { p: 'Le point à éclaircir est la paroi. La fiche ne cite pas nommément les tubulaires ni les autostables : pour un bassin souple, faites confirmer la compatibilité par le vendeur. La profondeur maximale est de 2 m.' },
      { p: 'Comptez 2 heures de nettoyage pour 3 heures de recharge. Le panier de 3 L et le crochet de récupération sont inclus. Pour une tubulaire Intex avec une filtration d’au moins 6 m³/h, l’[Intex ZX300](/robots-piscine/intex-zx300) reste le modèle dont la compatibilité est la plus claire.' }
    ]
  },
  {
    slug: 'zodiac-tornax-gt3220', category: 'piscine', brand: 'Zodiac', model: 'TornaX GT 3220 (WR000189)', name: 'Zodiac TornaX GT 3220', asin: 'B089KNWSZL',
    type: 'Filaire, fond + parois',
    bestFor: 'Pour un petit bassin jusqu’à 9 × 4 m, enterré ou hors-sol à parois rigides : simple et léger.',
    keySpecs: [['Bassin max', '9 × 4 m'], ['Nettoie', 'Fond + parois'], ['Câble', '16,5 m'], ['Poids', '5,5 kg']],
    table: { nettoie: 'Fond, parois', alim: 'Filaire', duree: '150 min (câble 16,5 m)', bassin: '9 × 4 m' },
    specs: [['Alimentation', 'Filaire 230 V, câble 16,5 m'], ['Bassin', 'Jusqu’à 36 m², 9 × 4 m'], ['Nettoie', 'Fond et parois'], ['Cycle', '150 min'], ['Filtration', '100 µm (filtres 60 et 200 µm en option)'], ['Poids', '5,5 kg'], ['Type de piscine', 'Enterrée et hors-sol à parois rigides'], ['Appli', 'Non']],
    strengths: ['Léger, facile à sortir de l’eau', 'Filtres optionnels selon la saison', 'Compatible hors-sol rigide'],
    limits: ['Ne nettoie pas la ligne d’eau', 'Petits bassins uniquement', 'Pas de baignade pendant le cycle', 'Fiche officielle Zodiac non consultée'],
    verdict: [
      { p: 'Notre avis, sur documents : un robot simple pour un petit bassin, enterré ou hors-sol à parois rigides. Avec 5,5 kg, c’est le plus léger de ceux dont nous avons le poids, un vrai avantage s’il faut le soulever par-dessus une paroi.' },
      { p: 'Le titre Amazon parle de « robot de fond », mais la fiche Amazon indique fond et parois (page Zodiac non consultée). La ligne d’eau reste à brosser à la main. Si elle jaunit vite chez vous, ce n’est pas le bon choix.' },
      { p: 'Respectez la limite de 9 × 4 m. Pour un bassin jusqu’à 10 × 5 m, ou pour la ligne d’eau, passez au [Zodiac CNX 20](/robots-piscine/zodiac-cnx-20). Le filtre fourni est à 100 µm ; des filtres de 60 et 200 µm existent en option.' }
    ]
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
    verdict: [
      { p: 'Notre avis, sur documents : le filaire à regarder pour un bassin familial jusqu’à 10 × 5 m. Il nettoie le fond, les parois et la ligne d’eau, et vous choisissez entre 90 minutes pour le fond seul et 150 minutes pour le cycle complet.' },
      { p: 'Son filtre de 4 L est le plus grand volume publié parmi les robots de fond de la sélection. C’est utile sous des arbres, car vous le videz moins souvent. Sa finesse de 100 µm arrête aussi des particules plus petites que les 180 µm de plusieurs robots sans fil.' },
      { p: 'Mesurez la distance entre la prise et le coin le plus éloigné : le câble fait 15 m. Il n’y a pas d’appli. Pour un petit bassin, le [Zodiac TornaX GT 3220](/robots-piscine/zodiac-tornax-gt3220) est plus léger ; pour choisir entre câble et batterie, voir [sans fil ou filaire](/guides/robot-piscine-filaire-ou-sans-fil).' }
    ]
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
    verdict: [
      { p: 'Notre avis, sur documents : le filaire pour une grande piscine enterrée, jusqu’à 15 m de long. Il nettoie le fond, les parois et la ligne d’eau en 120 minutes et se programme depuis l’appli.' },
      { p: 'Ne l’achetez pas pour un hors-sol sans vérifier. Amazon le présente comme compatible, mais la fiche européenne de Maytronics ne prévoit que les piscines enterrées. En cas de doute, interrogez le vendeur avant de commander.' },
      { p: 'Le câble fait 17 m : mesurez la distance depuis la prise avant de commander. Pour un bassin jusqu’à 10 × 5 m, le [Zodiac CNX 20](/robots-piscine/zodiac-cnx-20) couvre les mêmes zones. Pour un hors-sol, Maytronics annonce le [Dolphin Liberty 300](/robots-piscine/dolphin-liberty-300).' }
    ],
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
    verdict: [
      { p: 'Notre avis, sur documents : un sans-fil sans réglage compliqué, pour un bassin jusqu’à 10 m. Maytronics l’annonce pour les piscines enterrées et hors-sol, sans préciser le type de paroi. Pour une paroi souple, demandez une confirmation.' },
      { p: 'Pensez à la sortie de l’eau. Il pèse 8,1 kg à vide, davantage plein d’eau, et il faut le sortir pour le recharger. La recharge se fait par induction, sans contact électrique exposé.' },
      { p: 'L’autonomie est de 150 minutes, ou trois cycles de fond par charge en mode Éco. Il n’y a pas d’appli : si vous voulez programmer les nettoyages, regardez le [Wybot C1](/robots-piscine/wybot-c1). Si soulever le robot vous gêne, le [Beatbot AquaSense 2](/robots-piscine/beatbot-aquasense-2) remonte seul en surface.' }
    ],
    sourceUrl: 'https://www.maytronics.com/global/dolphin-liberty-300/99998130-EU.html', sourceLabel: 'site Maytronics'
  },
  {
    slug: 'wybot-c1', category: 'piscine', brand: 'Wybot', model: 'C1 (OS7010C)', name: 'Wybot C1', asin: 'B0CR44HK52',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour une piscine de 120 à 150 m² : sans fil, retour automatique au bord en fin de batterie, planification.',
    keySpecs: [['Bassin max', '120 à 150 m²'], ['Autonomie', '120 à 150 min'], ['Filtration', '180 µm'], ['Poids', '8 kg']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '120 à 150 min', bassin: '120 à 150 m²' },
    specs: [['Alimentation', 'Batterie, recharge en 3 h'], ['Autonomie', '120 à 150 min'], ['Bassin', '120 à 150 m²'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Filtration', '180 µm (manuel Wybot)'], ['Poids', '8 kg'], ['Planification', 'Cycles de 30 à 120 minutes'], ['Retour', 'Revient vers le bord batterie faible'], ['Type de piscine', 'Wybot ne précise pas le type de bassin pour la référence OS7010C. Sa fiche FR de septembre 2025 parle de piscines hors sol ou semi-enterrées, sans citer la référence'], ['Appli', 'Oui']],
    strengths: ['Retour automatique au bord', 'Planification intégrée', 'Grande surface annoncée'],
    limits: ['Filtration moins fine (180 µm) que d’autres modèles', 'Type de piscine non précisé pour cette référence', 'Un modèle plus récent existe sous une autre référence'],
    verdict: [
      { p: 'Notre avis, sur documents : un sans-fil bien équipé pour un bassin de 120 à 150 m². Il propose des cycles de 30 à 120 minutes et revient vers le bord quand la batterie faiblit.' },
      { p: 'Vérifiez la référence exacte au moment de l’achat. Wybot ne précise pas le type de bassin pour la référence OS7010C. Sa fiche FR de septembre 2025 parle de piscines hors sol ou semi-enterrées, sans citer la référence.' },
      { p: 'Sa filtration de 180 µm retient les feuilles et le sable, moins bien la poussière fine. Pour cela, l’[Aiper Scuba S1](/robots-piscine/aiper-scuba-s1) ajoute un filtre de 3 µm. Comptez 8 kg à sortir de l’eau et 3 heures de recharge.' }
    ],
    checkedAt: '2026-12-23',
    sourceUrl: 'https://piscine-center.net/pdf/telechargement/73333/notice-wybot-c1-compressed.pdf', sourceLabel: 'notice Wybot C1 (OS7010C), tableau « DEVICE SPECIFICATION », p. 14'
  },
  {
    slug: 'aiper-scuba-s1', category: 'piscine', brand: 'Aiper', model: 'Scuba S1', name: 'Aiper Scuba S1', asin: 'B0CPSQBFNG',
    type: 'Sans fil, fond + parois + ligne d’eau',
    bestFor: 'Pour un nettoyage complet sans fil, avec filtration ultra-fine et un mode Éco qui prolonge l’autonomie.',
    keySpecs: [['Autonomie', '180 min'], ['Filtration', '180 µm + 3 µm'], ['Bassin max', '150 m², 15 m de long'], ['Poids', '7,5 kg (fiche Amazon)']],
    table: { nettoie: 'Fond, parois, ligne', alim: 'Batterie', duree: '180 min', bassin: '150 m², 15 m de long' },
    specs: [['Alimentation', 'Batterie 112 Wh (fiche Amazon), recharge 3 à 4 h'], ['Autonomie', 'Jusqu’à 180 min (Auto/Fond/Parois), 240 à 270 min en Éco (fiche Amazon)'], ['Nettoie', 'Fond, parois et ligne d’eau'], ['Filtration', '180 µm + filtre ultra-fin 3 µm'], ['Panier', '3,5 L'], ['Poids', '7,5 kg (fiche Amazon)'], ['Appli', 'Oui'], ['Bassin', 'Jusqu’à 150 m² et 15 m de long'], ['Type de piscine', 'Enterrée, type « idéal » selon Aiper'], ['Revêtements', 'Béton, fibre de verre, vinyle, carrelage']],
    strengths: ['Filtration ultra-fine', 'Autonomie étendue en mode Éco', 'Léger pour un sans-fil'],
    limits: ['Conçu d’abord pour les piscines enterrées', 'Plusieurs millésimes et couleurs sous des références différentes', 'La page française d’Aiper décrit le Scuba S1 (2025). Nous n’avons trouvé aucune page Aiper pour un millésime 2026. Le poids, la batterie et l’autonomie en mode Éco viennent de la fiche Amazon'],
    verdict: [
      { p: 'Notre avis, sur documents : le sans-fil à regarder si votre problème est la poussière fine. Il ajoute un filtre de 3 µm à son panier de 180 µm. C’est aussi le plus léger des sans-fil dont nous avons le poids, avec 7,5 kg.' },
      { p: 'Aiper annonce des bassins jusqu’à 150 m² et 15 m de long, et cite la piscine enterrée comme usage idéal. Pour un hors-sol, demandez une confirmation au vendeur. Un filtre très fin se bouche plus vite : prévoyez de le rincer souvent.' },
      { p: 'La page française d’Aiper décrit le Scuba S1 (2025). Nous n’avons trouvé aucune page Aiper pour un millésime 2026. Le poids, la batterie et l’autonomie en mode Éco viennent de la fiche Amazon. Pour un hors-sol annoncé clairement par le fabricant, voir le [Dolphin Liberty 300](/robots-piscine/dolphin-liberty-300).' }
    ],
    checkedAt: '2026-12-21',
    sourceUrl: 'https://aiper.com/fr/aiper-scuba-series/aiper-scuba-s1', sourceLabel: 'site Aiper'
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
    verdict: [
      { p: 'Notre avis, sur documents : le confort d’usage avant tout. Il remonte seul en surface à la fin du cycle, ce qui règle le principal défaut des robots sans fil : aller les chercher au fond. Il est annoncé jusqu’à 300 m².' },
      { p: 'Il faut tout de même le sortir de l’eau pour vider le panier et le recharger, et c’est le plus lourd de la sélection : 10,47 kg. Son panier de 2 L est petit pour un bassin sous les arbres.' },
      { p: 'Ne retenez pas les 240 minutes d’autonomie : elles valent pour le fond seul, contre 150 minutes en mode complet. Beatbot ne précise pas le type de piscine. Pour un bassin de moins de 10 m, le [Dolphin Liberty 300](/robots-piscine/dolphin-liberty-300) est plus léger et annoncé pour l’enterré et le hors-sol.' }
    ],
    sourceUrl: 'https://fr.beatbot.com/products/aquasense-2', sourceLabel: 'site Beatbot France'
  },
  {
    slug: 'aiper-ecosurfer-s2', category: 'piscine', brand: 'Aiper', model: 'EcoSurfer S2 (SKS2-FR)', name: 'Aiper EcoSurfer S2', asin: 'B0GFWKSQVZ',
    type: 'Skimmer solaire de surface',
    bestFor: 'En complément d’un robot de fond : il ramasse feuilles et insectes à la surface, rechargé par le soleil.',
    keySpecs: [['Nettoie', 'Surface'], ['Recharge', 'Solaire + secteur'], ['Filtration', '150 µm'], ['Chlore', 'Compartiment 3"']],
    table: { nettoie: 'Surface', alim: 'Solaire + batterie', duree: 'Continu au soleil', bassin: null },
    specs: [['Alimentation', 'Batterie, recharge solaire et secteur'], ['Autonomie', 'En continu au soleil ; jusqu’à 35 h annoncées avec recharge secteur'], ['Nettoie', 'Surface uniquement'], ['Recharge secteur', '4 à 6 h'], ['Filtration', '150 µm'], ['Panier', '4 L'], ['Diffuseur', 'Compartiment pour pastilles de chlore 3 pouces'], ['Appli', 'Oui']],
    strengths: ['Capte les débris avant qu’ils ne coulent', 'Fonctionne en continu au soleil', 'Peu d’entretien'],
    limits: ['Ne nettoie ni le fond ni les parois', 'Compatibilité hors-sol non confirmée sur la fiche française', 'Poids non communiqué'],
    verdict: [
      { p: 'Notre avis, sur documents : pas un robot de fond, mais un bon complément sous les arbres. Il ramasse feuilles et insectes avant qu’ils ne coulent, ce qui laisse moins de travail au robot principal. Seul, il ne suffit pas.' },
      { p: 'Son panier de 4 L se vide par le dessus. Il se recharge au soleil, et Aiper annonce jusqu’à 35 heures après une recharge sur secteur. Si votre bassin est à l’ombre une bonne partie de la journée, prévoyez cette recharge de 4 à 6 heures.' },
      { p: 'La compatibilité hors-sol n’est pas confirmée sur la fiche française. Pour le fond et les parois, associez-le à un robot de notre [sélection piscine](/robots-piscine), par exemple le [Zodiac CNX 20](/robots-piscine/zodiac-cnx-20) pour un bassin familial.' }
    ],
    checkedAt: '2026-12-21',
    sourceUrl: 'https://aiper.com/fr/aiper-surfer-s2', sourceLabel: 'site Aiper'
  }
]

export const products = raw.map(p => ({ ...amazonSource(p.asin), ...p, checkedAt: p.checkedAt ?? checkedAt }))

export const productBySlug = slug => products.find(p => p.slug === slug)
export const productsByCategory = key => products.filter(p => p.category === key)
// Marques dont un lien partenaire (hors Amazon) est réellement renseigné : pilote les mentions d’affiliation.
export const partnerNames = [...new Set(products.filter(p => p.partner?.url).map(p => p.partner.name))]
// Article devant un nom de modèle : « l’Intex ZX300 », « le Zodiac CNX 20 ».
export const withArticle = name => /^[aeiouy]/i.test(name) ? `l’${name}` : `le ${name}`
