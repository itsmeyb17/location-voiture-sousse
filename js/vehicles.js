/* ==========================================================================
   Location de Voiture à Sousse — vehicles.js
   SOURCE UNIQUE DES DONNÉES DU CATALOGUE.
   Pour modifier un véhicule, ajouter une fiche technique ou une photo,
   il suffit d'éditer ce fichier (voir README, section « Catalogue »).

   Règles :
   - Seules les informations réellement communiquées sont affichées.
   - `sheet: null` → la fiche technique détaillée est « communiquée sur demande ».
   - Dans les textes, « ~ » est remplacé par une espace insécable (4~040~mm).
   ========================================================================== */
(() => {
  'use strict';

  const IMG = 'assets/images/vehicles/';
  const photo = (slug, alt) => ({ src: `${IMG}${slug}.webp`, thumb: `${IMG}${slug}-thumb.webp`, alt });
  const rows = (title, data) => ({ title, rows: data });
  const list = (title, items) => ({ title, items });

  const VEHICLES = [
    /* ---------- 01 · Kia Picanto ---------- */
    {
      id: 'picanto',
      brand: 'Kia',
      title: 'KIA PICANTO',
      short: 'Kia Picanto',
      ghost: 'PICANTO',
      trim: '1.2 L Smart BVA',
      label: 'Kia Picanto 1.2 L Smart BVA',
      year: '2026',
      images: [photo('kia-picanto', 'Kia Picanto 1.2 L Smart BVA grise, vue de trois quarts avant')],
      availability: 'Disponible',
      gearbox: 'Automatique',
      engine: '1.2 L · 84 ch',
      seats: '5',
      desc: 'Citadine 5 portes et 5 places à boîte automatique, moteur essence 1.2 L de 84 ch. Compacte et pratique pour tous vos déplacements. Garantie 5 ans.',
      sheetNote: 'Équipements détaillés (sécurité, confort, multimédia) : communiqués sur demande.',
      sheet: [
        rows('Caractéristiques générales', [
          ['Disponibilité', 'Disponible'], ['Carrosserie', 'Citadine'], ['Garantie', '5 ans'], ['Places', '5'], ['Portes', '5']
        ]),
        rows('Moteur', [
          ['Cylindres', '4'], ['Carburant', 'Essence'], ['Puissance fiscale', '4 CV'], ['Puissance moteur', '84 ch'],
          ['Couple', '115 Nm à 4~200 tr/min'], ['Cylindrée', '1~197 cm³']
        ]),
        rows('Transmission', [['Boîte de vitesses', 'Automatique'], ['Rapports', '5'], ['Transmission', 'Traction avant']]),
        rows('Dimensions', [['Longueur', '3~595 mm'], ['Largeur', '1~595 mm'], ['Hauteur', '1~485 mm'], ['Volume du coffre', '255 L']]),
        rows('Performances', [['0 à 100 km/h', '12 s'], ['Vitesse maximale', '173 km/h']]),
        rows('Consommation', [['Urbaine', '6,0 L/100 km'], ['Extra-urbaine', '4,1 L/100 km'], ['Mixte', '4,8 L/100 km']])
      ]
    },

    /* ---------- 02 · Hyundai i20 ---------- */
    {
      id: 'i20',
      brand: 'Hyundai',
      title: 'HYUNDAI i20',
      short: 'Hyundai i20',
      ghost: 'i20',
      trim: '1.2 L High Grade',
      label: 'Hyundai i20 1.2 L High Grade',
      year: '2026',
      images: [photo('hyundai-i20', 'Hyundai i20 1.2 L High Grade grise, vue de trois quarts avant')],
      availability: 'Sur arrivage',
      gearbox: 'Manuelle',
      engine: '1.2 L · 76 ch',
      seats: '5',
      desc: 'Citadine 5 portes et 5 places, moteur essence 1.2 L de 76 ch et boîte manuelle 5 rapports. Écran tactile 8 pouces, Android Auto, Apple CarPlay et caméra de recul. Garantie 5 ans.',
      sheet: [
        rows('Caractéristiques générales', [
          ['Disponibilité', 'Sur arrivage'], ['Carrosserie', 'Citadine'], ['Garantie', '5 ans'], ['Places', '5'], ['Portes', '5']
        ]),
        rows('Moteur', [
          ['Cylindres', '4'], ['Carburant', 'Essence'], ['Puissance fiscale', '4 CV'], ['Puissance moteur', '76 ch'],
          ['Couple', '122 Nm à 4~000 tr/min'], ['Cylindrée', '1~197 cm³']
        ]),
        rows('Transmission', [['Boîte de vitesses', 'Manuelle'], ['Rapports', '5'], ['Transmission', 'Traction avant']]),
        rows('Dimensions', [['Longueur', '4~040 mm'], ['Largeur', '1~775 mm'], ['Hauteur', '1~450 mm'], ['Volume du coffre', '352 L']]),
        rows('Performances', [['0 à 100 km/h', '13,1 s'], ['Vitesse maximale', '170 km/h']]),
        rows('Consommation', [['Urbaine', '6 L/100 km'], ['Extra-urbaine', '4,1 L/100 km'], ['Mixte', '4,8 L/100 km']]),
        list('Sécurité', [
          'ABS', 'Airbags frontaux et latéraux', 'Alarme antivol', 'Feux automatiques', 'Antidémarrage électronique', 'ESP'
        ]),
        list('Aides à la conduite', [
          'Radars de recul', 'Caméra de recul', 'Direction assistée électrique', 'Régulateur de vitesse'
        ]),
        list('Extérieur', [
          'Calandre noire', 'Pare-chocs couleur carrosserie', 'Poignées de portes couleur carrosserie',
          'Rétroviseurs couleur carrosserie', 'Jantes alliage 17 pouces', 'Peinture métallisée', 'Phares LED'
        ]),
        list('Audio et connectivité', [
          '4 haut-parleurs', 'Commandes audio au volant', '2 ports USB-C', 'Android Auto', 'Apple CarPlay',
          'Bluetooth', 'Commandes vocales', 'Écran tactile 8 pouces'
        ]),
        list('Intérieur', [
          'Accoudoir avant', '3 appuie-têtes arrière', 'Rangements (pochettes)', 'Éclairage d’ambiance', 'Pommeau de vitesse en cuir',
          'Sièges en tissu', 'Sièges conducteur et passager réglables en hauteur', 'Vitres arrière et lunette arrière teintées',
          'Volant multifonction en cuir', 'Volant réglable en hauteur et en profondeur'
        ]),
        list('Équipements fonctionnels', [
          'Prise 12 V', 'Bouton de démarrage mains libres', 'Accès sans clé', 'Climatisation automatique',
          'Verrouillage centralisé à distance', 'Rétroviseur intérieur anti-éblouissement',
          'Rétroviseurs extérieurs à réglage électrique', 'Clignotants intégrés aux rétroviseurs',
          'Instrumentation numérique 10,25 pouces', 'Vitres électriques avant et arrière'
        ])
      ]
    },

    /* ---------- 03 · Renault Clio ---------- */
    {
      id: 'clio',
      brand: 'Renault',
      title: 'RENAULT CLIO',
      short: 'Renault Clio',
      ghost: 'CLIO',
      trim: '1.0 L TCe 100 BVM',
      label: 'Renault Clio 1.0 L TCe 100 BVM',
      images: [photo('renault-clio', 'Renault Clio 1.0 L TCe 100 BVM noire, vue de trois quarts avant')],
      availability: 'Disponible',
      gearbox: 'Manuelle',
      engine: '1.0 L TCe · 100 ch',
      seats: '5',
      desc: 'Citadine 5 portes et 5 places, moteur essence 1.0 L TCe de 100 ch et boîte manuelle 5 rapports. Coffre de 391 L, Android Auto et Apple CarPlay. Garantie 3 ans ou 100~000 km.',
      sheet: [
        rows('Caractéristiques générales', [
          ['Disponibilité', 'Disponible'], ['Carrosserie', 'Citadine'], ['Garantie', '3 ans ou 100~000 km'], ['Places', '5'], ['Portes', '5']
        ]),
        rows('Moteur', [
          ['Cylindres', '3'], ['Carburant', 'Essence'], ['Puissance fiscale', '6 CV'], ['Puissance moteur', '100 ch'],
          ['Couple', '160 Nm à 2~000 tr/min'], ['Cylindrée', '1~000 cm³']
        ]),
        rows('Transmission', [['Boîte de vitesses', 'Manuelle'], ['Rapports', '5'], ['Transmission', 'Traction avant']]),
        rows('Dimensions', [
          ['Longueur', '4~053 mm'], ['Largeur', '1~798 mm'], ['Hauteur', '1~439 mm'],
          ['Volume du coffre', '391 L'], ['Coffre maximal', '1~069 L']
        ]),
        rows('Performances', [['0 à 100 km/h', '11,8 s'], ['Vitesse maximale', '160 km/h']]),
        rows('Consommation', [['Urbaine', '7,7 L/100 km'], ['Extra-urbaine', '4,6 L/100 km'], ['Mixte', '5,7 L/100 km']]),
        list('Sécurité', [
          'ABS', 'Airbags frontaux et latéraux', 'Feux automatiques', 'Antidémarrage électronique', 'ESP',
          'Contrôle de la pression des pneus', 'ISOFIX'
        ]),
        list('Aides à la conduite', ['Radars de recul', 'Direction assistée', 'Régulateur de vitesse']),
        list('Extérieur', [
          'Calandre chromée', 'Poignées de portes couleur carrosserie', 'Feux de jour LED à l’avant',
          'Jantes alliage 16 pouces', 'Phares full LED', 'Sorties d’échappement chromées'
        ]),
        list('Audio et connectivité', [
          'Commandes au volant', '2 ports USB', 'Android Auto', 'Apple CarPlay', 'AUX', 'Bluetooth', 'Écran tactile 7 pouces'
        ]),
        list('Intérieur', [
          '3 appuie-têtes arrière', 'Sièges en tissu', 'Tapis de sol', 'Vitres arrière et lunette arrière teintées',
          'Volant multifonction', 'Volant réglable en hauteur et en profondeur'
        ]),
        list('Équipements fonctionnels', [
          'Prise 12 V', 'Ouverture du coffre à distance', 'Climatisation manuelle', 'Détecteur de pluie',
          'Verrouillage centralisé à distance', 'Modes de conduite Normal et Eco', 'Ordinateur de bord',
          'Rétroviseurs extérieurs électriques', 'Instrumentation numérique 7 pouces', 'Vitres électriques avant et arrière'
        ])
      ]
    },

    /* ---------- 04 · Hyundai Bayon ---------- */
    {
      id: 'bayon',
      brand: 'Hyundai',
      title: 'HYUNDAI BAYON',
      short: 'Hyundai Bayon',
      ghost: 'BAYON',
      trim: '1.2 L Top Grade',
      label: 'Hyundai Bayon 1.2 L Top Grade',
      images: [photo('hyundai-bayon', 'Hyundai Bayon 1.2 L Top Grade bleu à toit noir, vue de trois quarts avant')],
      engine: '1.2 L',
      versionName: 'Top Grade',
      desc: 'Hyundai Bayon en version Top Grade, moteur 1.2 L. La fiche technique détaillée est communiquée sur demande.',
      sheet: null
    },

    /* ---------- 05 · Volkswagen T-Cross ---------- */
    {
      id: 't-cross',
      brand: 'Volkswagen',
      title: 'VOLKSWAGEN T-CROSS',
      short: 'VW T-Cross',
      ghost: 'T-CROSS',
      trim: '1.0 L TSI Confortline',
      label: 'Volkswagen T-Cross 1.0 L TSI Confortline',
      images: [photo('volkswagen-t-cross', 'Volkswagen T-Cross 1.0 L TSI Confortline blanc, vue de trois quarts avant')],
      engine: '1.0 L TSI',
      versionName: 'Confortline',
      desc: 'Volkswagen T-Cross en version Confortline, moteur 1.0 L TSI. La fiche technique détaillée est communiquée sur demande.',
      sheet: null
    },

    /* ---------- 06 · Hyundai i30 Fastback (2 photos → galerie) ---------- */
    {
      id: 'i30',
      brand: 'Hyundai',
      title: 'HYUNDAI i30 FASTBACK',
      short: 'Hyundai i30',
      ghost: 'i30',
      trim: '1.0 T Intuitive BVA',
      label: 'Hyundai i30 Fastback 1.0 T Intuitive BVA',
      images: [
        photo('hyundai-i30-fastback', 'Hyundai i30 Fastback 1.0 T Intuitive BVA gris clair, vue de trois quarts avant'),
        photo('hyundai-i30-fastback-2', 'Hyundai i30 Fastback 1.0 T Intuitive BVA noire, vue de trois quarts avant')
      ],
      engine: '1.0 T',
      versionName: 'Intuitive BVA',
      desc: 'Hyundai i30 Fastback en version Intuitive BVA, moteur 1.0 T. La fiche technique détaillée est communiquée sur demande.',
      sheet: null
    },

    /* ---------- 07 · Citroën C3 ---------- */
    {
      id: 'c3',
      brand: 'Citroën',
      title: 'CITROËN C3',
      short: 'Citroën C3',
      ghost: 'C3',
      trim: 'Populaire 1.2 L You',
      label: 'Citroën C3 Populaire 1.2 L You',
      images: [photo('citroen-c3', 'Citroën C3 Populaire 1.2 L You bleu clair, vue de trois quarts avant')],
      engine: '1.2 L',
      versionName: 'Populaire · You',
      desc: 'Citroën C3 Populaire en version You, moteur 1.2 L. La fiche technique détaillée est communiquée sur demande.',
      sheet: null
    },

    /* ---------- 08 · Dacia Logan ---------- */
    {
      id: 'logan',
      brand: 'Dacia',
      title: 'DACIA LOGAN',
      short: 'Dacia Logan',
      ghost: 'LOGAN',
      trim: '1.0 L TCE Écran tactile',
      label: 'Dacia Logan 1.0 L TCE Écran tactile',
      images: [photo('dacia-logan', 'Dacia Logan 1.0 L TCE noire, vue de trois quarts avant')],
      engine: '1.0 L TCE',
      versionName: 'Écran tactile',
      desc: 'Dacia Logan, moteur 1.0 L TCE avec écran tactile. La fiche technique détaillée est communiquée sur demande.',
      sheet: null
    }
  ];

  // « ~ » → espace insécable (appliqué récursivement à toutes les chaînes)
  const nb = (x) => {
    if (typeof x === 'string') return x.replace(/~/g, '\u00a0');
    if (Array.isArray(x)) return x.map(nb);
    if (x && typeof x === 'object') { Object.keys(x).forEach((k) => { x[k] = nb(x[k]); }); }
    return x;
  };

  window.VEHICLES = nb(VEHICLES);
})();
