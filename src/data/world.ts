export type Doctrine = "nationaliste" | "internationaliste" | "culturel";

export type IndicatorKey =
  | "cohesion"
  | "economie"
  | "diplomatie"
  | "climat"
  | "institutions";

export interface Agent {
  id: string;
  role: string;
  name: string;
  doctrine: Doctrine;
  style: string;
  mandate: string;
}

export interface Consequence {
  delay: "immédiat" | "12 mois" | "5 ans";
  text: string;
  deltas: Partial<Record<IndicatorKey, number>>;
}

export interface Decision {
  id: string;
  title: string;
  rationale: string;
  consequences: Consequence[];
}

export interface Crisis {
  id: string;
  title: string;
  severity: "critique" | "élevée" | "structurelle";
  summary: string;
  stakes: string;
  decisions: Decision[];
}

export interface Country {
  id: string;
  name: string;
  region: string;
  capital: string;
  counterThesis: string;
  realPattern: string;
  agentDoctrine: Doctrine;
  president: Agent;
  cabinet: Agent[];
  crises: Crisis[];
  baseline: Record<IndicatorKey, number>;
}

export const INDICATOR_LABELS: Record<IndicatorKey, string> = {
  cohesion: "Cohésion sociale",
  economie: "Économie réelle",
  diplomatie: "Capacité diplomatique",
  climat: "Résilience climatique",
  institutions: "Confiance institutionnelle",
};

export const DOCTRINE_LABELS: Record<Doctrine, string> = {
  nationaliste: "Nationaliste",
  internationaliste: "Internationaliste",
  culturel: "Culturel",
};

export const countries: Country[] = [
  {
    id: "france",
    name: "France",
    region: "Europe occidentale",
    capital: "Paris",
    realPattern:
      "Polarisation partisane, réforme par à-coups, tension permanente centre / périphérie.",
    counterThesis:
      "Un exécutif qui ralentit pour décider mieux : coalitions durables, territoires d’abord, Europe comme levier plutôt que comme alibi.",
    agentDoctrine: "culturel",
    baseline: {
      cohesion: 48,
      economie: 62,
      diplomatie: 71,
      climat: 55,
      institutions: 44,
    },
    president: {
      id: "fr-pres",
      role: "Présidente",
      name: "Héloïse Marchand",
      doctrine: "culturel",
      style: "Médiation territoriale, récit commun, patience stratégique",
      mandate:
        "Réparer le contrat républicain en partant des bassins de vie, pas des plateaux télé.",
    },
    cabinet: [
      {
        id: "fr-eco",
        role: "Économie productive",
        name: "Noam Belkacem",
        doctrine: "nationaliste",
        style: "Réindustrialisation ciblée",
        mandate: "Souveraineté industrielle sans isolement.",
      },
      {
        id: "fr-aff",
        role: "Affaires extérieures",
        name: "Inès Durand-Okeke",
        doctrine: "internationaliste",
        style: "Multilatéralisme utile",
        mandate: "Alliances mesurables, pas symboliques.",
      },
      {
        id: "fr-soc",
        role: "Cohésion",
        name: "Pauline Ruiz",
        doctrine: "culturel",
        style: "Écoute longue",
        mandate: "Réduire la fracture urbaine / rurale.",
      },
    ],
    crises: [
      {
        id: "fr-reforme",
        title: "Réforme sociale sous tension",
        severity: "critique",
        summary:
          "Une réforme des retraites et du travail est jugée nécessaire, mais la rue et le Parlement sont déjà en rupture.",
        stakes:
          "Éviter l’usure démocratique tout en sécurisant le financement du modèle social.",
        decisions: [
          {
            id: "fr-d1",
            title: "Convention citoyenne contraignante",
            rationale:
              "Héloïse Marchand ancre la réforme dans une délibération nationale avant tout vote.",
            consequences: [
              {
                delay: "immédiat",
                text: "La rue se calme ; les partis accusent le ralentissement.",
                deltas: { cohesion: 8, institutions: 6, economie: -2 },
              },
              {
                delay: "12 mois",
                text: "Un compromis crédible émerge ; la confiance institutionnelle remonte.",
                deltas: { institutions: 10, cohesion: 5, economie: 3 },
              },
              {
                delay: "5 ans",
                text: "Le modèle social est stabilisé sans fracture générationnelle majeure.",
                deltas: { cohesion: 7, institutions: 8, economie: 4 },
              },
            ],
          },
          {
            id: "fr-d2",
            title: "Pacte industriel territorial",
            rationale:
              "Noam Belkacem lie réforme sociale et emploi productif dans les bassins fragiles.",
            consequences: [
              {
                delay: "immédiat",
                text: "Les syndicats ouvriers s’ouvrent ; les marchés restent prudents.",
                deltas: { cohesion: 5, economie: 2, diplomatie: -1 },
              },
              {
                delay: "12 mois",
                text: "Emplois industriels relocalisés ; déficit temporaire plus élevé.",
                deltas: { economie: 8, cohesion: 6, institutions: 3 },
              },
              {
                delay: "5 ans",
                text: "La périphérie retrouve une trajectoire ; la dépendance externe baisse.",
                deltas: { economie: 9, cohesion: 8, climat: 2 },
              },
            ],
          },
          {
            id: "fr-d3",
            title: "Passage en force technocratique",
            rationale:
              "Décision rapide par ordonnances — l’option que le monde parallèle refuse par défaut.",
            consequences: [
              {
                delay: "immédiat",
                text: "Réforme adoptée ; manifestations massives et abstention en hausse.",
                deltas: { economie: 4, cohesion: -12, institutions: -10 },
              },
              {
                delay: "12 mois",
                text: "Gains budgétaires visibles, mais légitimité érodée.",
                deltas: { economie: 5, cohesion: -8, institutions: -7 },
              },
              {
                delay: "5 ans",
                text: "Cycle de crises politiques répétées ; réformes suivantes bloquées.",
                deltas: { institutions: -9, cohesion: -6, diplomatie: -3 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "usa",
    name: "États-Unis",
    region: "Amérique du Nord",
    capital: "Washington",
    realPattern:
      "Bipolarisation extrême, capture réglementaire, politique étrangère en yoyo.",
    counterThesis:
      "Un exécutif qui traite l’unité interne comme condition préalable à toute puissance externe.",
    agentDoctrine: "internationaliste",
    baseline: {
      cohesion: 36,
      economie: 78,
      diplomatie: 68,
      climat: 42,
      institutions: 40,
    },
    president: {
      id: "us-pres",
      role: "Présidente",
      name: "Amara Quinn",
      doctrine: "internationaliste",
      style: "Coalition fédérale, alliances stables, anti-spectacle",
      mandate:
        "Reconstruire la confiance civique et une diplomatie prévisible.",
    },
    cabinet: [
      {
        id: "us-sec",
        role: "Sécurité intérieure",
        name: "Jonah Price",
        doctrine: "nationaliste",
        style: "Résilience locale",
        mandate: "Infrastructures critiques avant postures.",
      },
      {
        id: "us-state",
        role: "État",
        name: "Sofia Reyes",
        doctrine: "internationaliste",
        style: "Diplomatie de long terme",
        mandate: "Alliances non transactionnelles.",
      },
      {
        id: "us-climate",
        role: "Transition",
        name: "Eli Navarro",
        doctrine: "culturel",
        style: "Justice climatique régionale",
        mandate: "Transition sans abandonner les régions extractives.",
      },
    ],
    crises: [
      {
        id: "us-grid",
        title: "Effondrement partiel du réseau électrique",
        severity: "critique",
        summary:
          "Vagues de chaleur et cyberattaques saturent le réseau dans trois États. La polarisation bloque toute réponse fédérale.",
        stakes:
          "Prouver qu’un État peut encore protéger le quotidien sans guerre culturelle.",
        decisions: [
          {
            id: "us-d1",
            title: "Pacte fédéral d’urgence bipartisan",
            rationale:
              "Amara Quinn conditionne l’aide fédérale à un comité bipartisan permanent sur les infrastructures.",
            consequences: [
              {
                delay: "immédiat",
                text: "Restauration accélérée ; les extrêmes crient à la trahison.",
                deltas: { institutions: 7, cohesion: 4, economie: 3 },
              },
              {
                delay: "12 mois",
                text: "Normes de résilience adoptées ; polarisation médiatique baisse légèrement.",
                deltas: { climat: 8, institutions: 6, cohesion: 5 },
              },
              {
                delay: "5 ans",
                text: "Le réseau devient un bien commun fédéral reconnu.",
                deltas: { climat: 10, institutions: 9, economie: 6 },
              },
            ],
          },
          {
            id: "us-d2",
            title: "Alliance climatique transatlantique",
            rationale:
              "Sofia Reyes lie reconstruction interne et standard international commun.",
            consequences: [
              {
                delay: "immédiat",
                text: "Alliés rassurés ; opposition nationaliste se mobilise.",
                deltas: { diplomatie: 9, cohesion: -3, climat: 4 },
              },
              {
                delay: "12 mois",
                text: "Investissements verts massifs ; emploi dans les États concernés.",
                deltas: { climat: 9, economie: 7, diplomatie: 5 },
              },
              {
                delay: "5 ans",
                text: "Les États-Unis redeviennent un pivot climatique crédible.",
                deltas: { diplomatie: 8, climat: 11, institutions: 4 },
              },
            ],
          },
          {
            id: "us-d3",
            title: "Privatisation d’urgence des réseaux",
            rationale:
              "Réponse marché-first — trajectoire que le monde parallèle documente comme piège.",
            consequences: [
              {
                delay: "immédiat",
                text: "Restauration inégale ; factures explosent pour les plus pauvres.",
                deltas: { economie: 2, cohesion: -9, institutions: -5 },
              },
              {
                delay: "12 mois",
                text: "Profits concentrés ; blackouts récurrents hors zones riches.",
                deltas: { cohesion: -8, climat: -4, institutions: -6 },
              },
              {
                delay: "5 ans",
                text: "Infrastructures duales : deux Amériques électriques.",
                deltas: { cohesion: -12, institutions: -8, economie: -3 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "bresil",
    name: "Brésil",
    region: "Amérique du Sud",
    capital: "Brasília",
    realPattern:
      "Oscillation entre extraction amazonienne et protection symbolique, inégalités urbaines persistantes.",
    counterThesis:
      "L’Amazonie comme infrastructure nationale vivante : protection = développement, pas opposition.",
    agentDoctrine: "culturel",
    baseline: {
      cohesion: 45,
      economie: 58,
      diplomatie: 55,
      climat: 38,
      institutions: 42,
    },
    president: {
      id: "br-pres",
      role: "Président",
      name: "Thiago Almeida",
      doctrine: "culturel",
      style: "Alliance indigène–urbain, économie du vivant",
      mandate:
        "Faire de la forêt un actif stratégique partagé, pas un enjeu de camp.",
    },
    cabinet: [
      {
        id: "br-ama",
        role: "Amazonie",
        name: "Yara Munduruku",
        doctrine: "culturel",
        style: "Gouvernance autochtone",
        mandate: "Droits fonciers et surveillance communautaire.",
      },
      {
        id: "br-eco",
        role: "Industrie verte",
        name: "Camila Rocha",
        doctrine: "internationaliste",
        style: "Bioéconomie exportatrice",
        mandate: "Valeur ajoutée sans déforestation.",
      },
      {
        id: "br-sec",
        role: "Sécurité territoriale",
        name: "Rafael Souza",
        doctrine: "nationaliste",
        style: "Contrôle des frontières forestières",
        mandate: "Financer l’État là où l’illégal prospère.",
      },
    ],
    crises: [
      {
        id: "br-feu",
        title: "Saison des feux hors normes",
        severity: "critique",
        summary:
          "Incendies record, pression agro-industrielle, et marché mondial qui demande à la fois soja et vertu climatique.",
        stakes:
          "Démontrer qu’un modèle de prospérité amazonienne existe hors du défrichement.",
        decisions: [
          {
            id: "br-d1",
            title: "Moratoire ciblé + rente forestière",
            rationale:
              "Yara Munduruku et Camila Rocha paient la conservation mieux que l’extraction illégale.",
            consequences: [
              {
                delay: "immédiat",
                text: "Feux contenus dans les zones prioritaires ; lobby agro en colère.",
                deltas: { climat: 10, cohesion: 2, economie: -3 },
              },
              {
                delay: "12 mois",
                text: "Communautés forestières stabilisées ; export bioéconomie en hausse.",
                deltas: { climat: 8, economie: 5, institutions: 6 },
              },
              {
                delay: "5 ans",
                text: "Le Brésil devient référence mondiale de bioéconomie forestière.",
                deltas: { climat: 12, diplomatie: 10, economie: 7 },
              },
            ],
          },
          {
            id: "br-d2",
            title: "Force de souveraineté amazonienne",
            rationale:
              "Rafael Souza déploie l’État contre les réseaux illégaux avant toute négociation commerciale.",
            consequences: [
              {
                delay: "immédiat",
                text: "Saisies massives ; tensions locales fortes.",
                deltas: { institutions: 5, cohesion: -4, climat: 6 },
              },
              {
                delay: "12 mois",
                text: "Illégal en recul ; confiance dans l’État périphérique.",
                deltas: { institutions: 8, climat: 7, cohesion: 3 },
              },
              {
                delay: "5 ans",
                text: "Frontière forestière stabilisée ; coût sécuritaire élevé mais durable.",
                deltas: { climat: 9, institutions: 7, economie: 2 },
              },
            ],
          },
          {
            id: "br-d3",
            title: "Ouverture extractive temporaire",
            rationale:
              "Relancer la croissance courte — scénario de contraste du monde parallèle.",
            consequences: [
              {
                delay: "immédiat",
                text: "PIB agricole en hausse ; image internationale en chute.",
                deltas: { economie: 8, climat: -12, diplomatie: -8 },
              },
              {
                delay: "12 mois",
                text: "Sanctions commerciales et sécheresses urbaines.",
                deltas: { economie: -4, climat: -9, cohesion: -5 },
              },
              {
                delay: "5 ans",
                text: "Points de bascule écologiques et perte de levier diplomatique.",
                deltas: { climat: -14, diplomatie: -10, economie: -6 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "japon",
    name: "Japon",
    region: "Asie de l’Est",
    capital: "Tokyo",
    realPattern:
      "Démographie vieillissante, prudence budgétaire, innovation industrielle forte mais société figée.",
    counterThesis:
      "Transformer le vieillissement en architecture sociale — pas en dette politique reportée.",
    agentDoctrine: "nationaliste",
    baseline: {
      cohesion: 64,
      economie: 70,
      diplomatie: 60,
      climat: 58,
      institutions: 72,
    },
    president: {
      id: "jp-pres",
      role: "Première ministre",
      name: "Aiko Tanaka",
      doctrine: "nationaliste",
      style: "Souveraineté sociale douce, modernisation sans rupture",
      mandate:
        "Préserver la cohésion japonaise en ouvrant précisément ce qui doit l’être.",
    },
    cabinet: [
      {
        id: "jp-demo",
        role: "Démographie",
        name: "Kenji Sato",
        doctrine: "culturel",
        style: "Famille et soin comme infrastructure",
        mandate: "Rendre le soin viable et digne.",
      },
      {
        id: "jp-tech",
        role: "Industrie",
        name: "Mina Okada",
        doctrine: "nationaliste",
        style: "Chaînes de valeur souveraines",
        mandate: "Semi-conducteurs et robotique du care.",
      },
      {
        id: "jp-ext",
        role: "Pacifique",
        name: "Hiro Watanabe",
        doctrine: "internationaliste",
        style: "Sécurité collective asiatique",
        mandate: "Dissuasion partagée sans militarisation sociale.",
      },
    ],
    crises: [
      {
        id: "jp-soin",
        title: "Effondrement silencieux du système de soin",
        severity: "structurelle",
        summary:
          "Pénurie d’aidants, zones rurales abandonnées, natalité au plus bas. La croissance ne consolide plus le contrat social.",
        stakes:
          "Inventer un modèle de prospérité pour une société plus âgée — sans la nier.",
        decisions: [
          {
            id: "jp-d1",
            title: "Service national du care",
            rationale:
              "Kenji Sato crée un service civil du soin, rémunéré, mixte citoyenneté / immigration ciblée.",
            consequences: [
              {
                delay: "immédiat",
                text: "Résistance culturelle ; familles soulagées dans les préfectures critiques.",
                deltas: { cohesion: 3, institutions: 4, economie: -2 },
              },
              {
                delay: "12 mois",
                text: "Listes d’attente en baisse ; natalité locale stabilisée.",
                deltas: { cohesion: 8, economie: 3, institutions: 5 },
              },
              {
                delay: "5 ans",
                text: "Le Japon exporte un modèle de société longévive.",
                deltas: { diplomatie: 7, cohesion: 9, economie: 5 },
              },
            ],
          },
          {
            id: "jp-d2",
            title: "Robotique du quotidien à grande échelle",
            rationale:
              "Mina Okada industrialise l’assistance à domicile tout en formant des métiers humains de coordination.",
            consequences: [
              {
                delay: "immédiat",
                text: "Investissement massif ; emplois techniques créés.",
                deltas: { economie: 6, cohesion: 1, climat: -1 },
              },
              {
                delay: "12 mois",
                text: "Autonomie des aînés en hausse hors grandes villes.",
                deltas: { cohesion: 6, economie: 7, institutions: 3 },
              },
              {
                delay: "5 ans",
                text: "Avantage industriel mondial sur le care tech.",
                deltas: { economie: 10, diplomatie: 6, cohesion: 4 },
              },
            ],
          },
          {
            id: "jp-d3",
            title: "Austérité démographique",
            rationale:
              "Réduire les prestations pour « tenir » le budget — trajectoire de contraste.",
            consequences: [
              {
                delay: "immédiat",
                text: "Comptes améliorés ; isolement en hausse.",
                deltas: { economie: 3, cohesion: -8, institutions: -4 },
              },
              {
                delay: "12 mois",
                text: "Exode rural accéléré ; natalité encore plus basse.",
                deltas: { cohesion: -10, economie: -3, institutions: -5 },
              },
              {
                delay: "5 ans",
                text: "Contraction structurelle et perte de soft power.",
                deltas: { economie: -8, cohesion: -9, diplomatie: -5 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "nigeria",
    name: "Nigeria",
    region: "Afrique de l’Ouest",
    capital: "Abuja",
    realPattern:
      "Rente pétrolière, fédéralisme tendu, jeunesse massive sous-employée, insécurité régionale.",
    counterThesis:
      "La jeunesse comme surplus stratégique : électricité, agro-industrie et fédéralisme utile avant le pétrole.",
    agentDoctrine: "internationaliste",
    baseline: {
      cohesion: 40,
      economie: 48,
      diplomatie: 52,
      climat: 35,
      institutions: 33,
    },
    president: {
      id: "ng-pres",
      role: "Président",
      name: "Chinedu Okoro",
      doctrine: "internationaliste",
      style: "Fédéralisme pragmatique, partenariats Sud-Sud",
      mandate:
        "Sortir de la rente par l’énergie fiable et le marché continental.",
    },
    cabinet: [
      {
        id: "ng-energy",
        role: "Énergie",
        name: "Amina Bello",
        doctrine: "nationaliste",
        style: "Mix solaire + gaz de transition",
        mandate: "Électricité continue avant slogans verts.",
      },
      {
        id: "ng-trade",
        role: "Commerce continental",
        name: "Kwame Adeyemi",
        doctrine: "internationaliste",
        style: "ZLECAf opérationnelle",
        mandate: "Chaînes de valeur ouest-africaines.",
      },
      {
        id: "ng-sec",
        role: "Sécurité humaine",
        name: "Fatima Yusuf",
        doctrine: "culturel",
        style: "Médiation communautaire",
        mandate: "Sécurité par services, pas seulement par force.",
      },
    ],
    crises: [
      {
        id: "ng-grid",
        title: "Effondrement du réseau et révolte urbaine",
        severity: "critique",
        summary:
          "Blackouts prolongés à Lagos et Kano. Les jeunes quittent l’économie formelle ; la confiance fédérale s’effrite.",
        stakes:
          "Prouver que l’État peut délivrer le quotidien — condition de toute légitimité.",
        decisions: [
          {
            id: "ng-d1",
            title: "Plan Électricité 1000 jours",
            rationale:
              "Amina Bello priorise mini-réseaux solaires + gaz de transition sous contrôle fédéral transparent.",
            consequences: [
              {
                delay: "immédiat",
                text: "Chantiers visibles ; scepticisme sur la corruption.",
                deltas: { institutions: 3, economie: 2, cohesion: 2 },
              },
              {
                delay: "12 mois",
                text: "Heures d’électricité doubles dans les métropoles pilotes.",
                deltas: { economie: 9, cohesion: 7, institutions: 6 },
              },
              {
                delay: "5 ans",
                text: "Base industrielle naissante et baisse de l’émigration forcée.",
                deltas: { economie: 12, cohesion: 8, diplomatie: 5 },
              },
            ],
          },
          {
            id: "ng-d2",
            title: "Corridor agro-industriel ZLECAf",
            rationale:
              "Kwame Adeyemi transforme l’instabilité en projet continental d’emplois agricoles transformés.",
            consequences: [
              {
                delay: "immédiat",
                text: "Alliés régionaux mobilisés ; logistique encore faible.",
                deltas: { diplomatie: 7, economie: 3, cohesion: 2 },
              },
              {
                delay: "12 mois",
                text: "Emplois ruraux et urbains reliés ; inflation alimentaire en baisse.",
                deltas: { economie: 8, cohesion: 6, climat: 3 },
              },
              {
                delay: "5 ans",
                text: "Le Nigeria ancre l’intégration ouest-africaine réelle.",
                deltas: { diplomatie: 10, economie: 9, institutions: 5 },
              },
            ],
          },
          {
            id: "ng-d3",
            title: "Subventions carburant sans réforme",
            rationale:
              "Acheter la paix sociale immédiatement — piège classique documenté par Alterum.",
            consequences: [
              {
                delay: "immédiat",
                text: "Calme relatif ; déficit explosif.",
                deltas: { cohesion: 4, economie: -6, institutions: -2 },
              },
              {
                delay: "12 mois",
                text: "Pénuries et marché noir ; confiance érodée.",
                deltas: { cohesion: -5, economie: -8, institutions: -7 },
              },
              {
                delay: "5 ans",
                text: "Dépendance renforcée et capacité étatique affaiblie.",
                deltas: { institutions: -10, economie: -9, cohesion: -6 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "inde",
    name: "Inde",
    region: "Asie du Sud",
    capital: "New Delhi",
    realPattern:
      "Croissance rapide, pluralité religieuse sous tension, urbanisation massive, diplomatie multi-alignée.",
    counterThesis:
      "Puissance par pluralité assumée : la diversité comme infrastructure, non comme faille.",
    agentDoctrine: "culturel",
    baseline: {
      cohesion: 50,
      economie: 66,
      diplomatie: 64,
      climat: 40,
      institutions: 55,
    },
    president: {
      id: "in-pres",
      role: "Première ministre",
      name: "Ananya Krishnan",
      doctrine: "culturel",
      style: "Fédéralisme culturel, modernité non uniformisante",
      mandate:
        "Accélérer le développement sans écraser les pluralités locales.",
    },
    cabinet: [
      {
        id: "in-water",
        role: "Eau & cities",
        name: "Rohan Mehta",
        doctrine: "nationaliste",
        style: "Infrastructures vitales",
        mandate: "Eau urbaine avant prestige.",
      },
      {
        id: "in-dip",
        role: "Non-alignement utile",
        name: "Leila Banerjee",
        doctrine: "internationaliste",
        style: "Multi-alignement lucide",
        mandate: "Autonomie stratégique sans isolement.",
      },
      {
        id: "in-soc",
        role: "Pluralité",
        name: "Imran Shah",
        doctrine: "culturel",
        style: "Médiation intercommunautaire",
        mandate: "Sécurité de la différence au quotidien.",
      },
    ],
    crises: [
      {
        id: "in-eau",
        title: "Méga-sécheresse urbaine",
        severity: "élevée",
        summary:
          "Delhi, Chennai et Bengaluru rationnent l’eau. Conflits locaux et pression migratoire interne s’intensifient.",
        stakes:
          "Montrer qu’une puissance émergente peut protéger le vivant urbain.",
        decisions: [
          {
            id: "in-d1",
            title: "Pacte fédéral de l’eau",
            rationale:
              "Rohan Mehta impose partage inter-États, recyclage obligatoire et tarification juste.",
            consequences: [
              {
                delay: "immédiat",
                text: "Tensions fédérales ; rationnement plus équitable.",
                deltas: { cohesion: 2, institutions: 5, climat: 4 },
              },
              {
                delay: "12 mois",
                text: "Pertes de réseau en baisse ; conflits locaux contenus.",
                deltas: { climat: 8, cohesion: 6, institutions: 6 },
              },
              {
                delay: "5 ans",
                text: "Modèle de gestion urbaine exportable dans le Sud global.",
                deltas: { diplomatie: 7, climat: 9, economie: 4 },
              },
            ],
          },
          {
            id: "in-d2",
            title: "Diplomatie climatique du Sud",
            rationale:
              "Leila Banerjee transforme la crise en coalition des pays vulnérables pour financement et tech.",
            consequences: [
              {
                delay: "immédiat",
                text: "Visibilité internationale ; résultats locaux encore faibles.",
                deltas: { diplomatie: 8, climat: 2, economie: 1 },
              },
              {
                delay: "12 mois",
                text: "Financements et transferts tech obtenus.",
                deltas: { climat: 7, diplomatie: 6, economie: 5 },
              },
              {
                delay: "5 ans",
                text: "L’Inde ancre un leadership climatique du Sud crédible.",
                deltas: { diplomatie: 11, climat: 8, institutions: 4 },
              },
            ],
          },
          {
            id: "in-d3",
            title: "Grands barrages express",
            rationale:
              "Solution monumentale rapide — scénario de contraste aux dégâts sociaux élevés.",
            consequences: [
              {
                delay: "immédiat",
                text: "Annonce spectaculaire ; déplacements de population.",
                deltas: { economie: 3, cohesion: -7, climat: 1 },
              },
              {
                delay: "12 mois",
                text: "Contentieux fonciers ; gains hydriques partiels.",
                deltas: { cohesion: -8, institutions: -5, climat: 3 },
              },
              {
                delay: "5 ans",
                text: "Infrastructures contestées et confiance locale brisée.",
                deltas: { cohesion: -6, institutions: -7, economie: 2 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "allemagne",
    name: "Allemagne",
    region: "Europe centrale",
    capital: "Berlin",
    realPattern:
      "Modèle exportateur sous choc énergétique, coalition lente, anxiété industrielle.",
    counterThesis:
      "Décider plus vite sans trahir le consensus : industrie verte comme nouvelle stabilité.",
    agentDoctrine: "internationaliste",
    baseline: {
      cohesion: 60,
      economie: 68,
      diplomatie: 74,
      climat: 62,
      institutions: 70,
    },
    president: {
      id: "de-pres",
      role: "Chancelière",
      name: "Lena Vogt",
      doctrine: "internationaliste",
      style: "Consensus accéléré, Europe industrielle",
      mandate:
        "Convertir la prudence allemande en vitesse stratégique européenne.",
    },
    cabinet: [
      {
        id: "de-ind",
        role: "Industrie",
        name: "Markus Engel",
        doctrine: "nationaliste",
        style: "Mittelstand souverain",
        mandate: "Chaînes critiques en Europe.",
      },
      {
        id: "de-eu",
        role: "Europe",
        name: "Sofie Krüger",
        doctrine: "internationaliste",
        style: "Intégration utile",
        mandate: "Politique industrielle commune réelle.",
      },
      {
        id: "de-soc",
        role: "Transition juste",
        name: "Jonas Hartmann",
        doctrine: "culturel",
        style: "Dialogue social",
        mandate: "Aucun bassin industriel laissé hors récit.",
      },
    ],
    crises: [
      {
        id: "de-indus",
        title: "Désindustrialisation accélérée",
        severity: "élevée",
        summary:
          "Coûts énergétiques et concurrence asiatique menacent le cœur manufacturier. La coalition hésite entre protection et ouverture.",
        stakes:
          "Sauver le modèle social-productif sans fermer l’Europe.",
        decisions: [
          {
            id: "de-d1",
            title: "Accélérateur industriel européen",
            rationale:
              "Sofie Krüger et Markus Engel fusionnent aides nationales et marchés publics européens verts.",
            consequences: [
              {
                delay: "immédiat",
                text: "Bruxelles alignée ; critiques de dumping interne.",
                deltas: { diplomatie: 6, economie: 3, institutions: 2 },
              },
              {
                delay: "12 mois",
                text: "Usines stratégiques stabilisées ; emploi préservé.",
                deltas: { economie: 8, cohesion: 5, climat: 4 },
              },
              {
                delay: "5 ans",
                text: "L’Europe gagne une autonomie industrielle partielle.",
                deltas: { diplomatie: 8, economie: 9, climat: 6 },
              },
            ],
          },
          {
            id: "de-d2",
            title: "Pacte des bassins",
            rationale:
              "Jonas Hartmann conditionne chaque euro d’aide à la reconversion négociée des territoires.",
            consequences: [
              {
                delay: "immédiat",
                text: "Paix sociale ; rythme plus lent.",
                deltas: { cohesion: 7, economie: 1, institutions: 4 },
              },
              {
                delay: "12 mois",
                text: "Reconversions amorcées sans choc électoral.",
                deltas: { cohesion: 8, economie: 4, climat: 5 },
              },
              {
                delay: "5 ans",
                text: "Transition acceptée comme projet commun.",
                deltas: { cohesion: 9, institutions: 7, climat: 7 },
              },
            ],
          },
          {
            id: "de-d3",
            title: "Protectionnisme national seul",
            rationale:
              "Fermer pour protéger — contraste qui isole et renchérit.",
            consequences: [
              {
                delay: "immédiat",
                text: "Usines soulagées ; partenaires européens froissés.",
                deltas: { economie: 4, diplomatie: -8, cohesion: 2 },
              },
              {
                delay: "12 mois",
                text: "Représailles commerciales ; coûts d’entrée en hausse.",
                deltas: { economie: -3, diplomatie: -7, institutions: -2 },
              },
              {
                delay: "5 ans",
                text: "Perte de levier européen et marché intérieur fragmenté.",
                deltas: { diplomatie: -10, economie: -5, cohesion: -3 },
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: "ukraine",
    name: "Ukraine",
    region: "Europe orientale",
    capital: "Kyiv",
    realPattern:
      "Résilience de guerre, reconstruction sous contrainte, tension entre urgence militaire et avenir civil.",
    counterThesis:
      "Gouverner la reconstruction comme un État européen en devenir — transparence et dignité d’abord.",
    agentDoctrine: "internationaliste",
    baseline: {
      cohesion: 58,
      economie: 28,
      diplomatie: 70,
      climat: 34,
      institutions: 48,
    },
    president: {
      id: "ua-pres",
      role: "Présidente",
      name: "Olena Bondarenko",
      doctrine: "internationaliste",
      style: "Souveraineté européenne, anti-corruption radicale",
      mandate:
        "Transformer le soutien international en institutions ukrainiennes durables.",
    },
    cabinet: [
      {
        id: "ua-recon",
        role: "Reconstruction",
        name: "Dmytro Koval",
        doctrine: "nationaliste",
        style: "Rebuild local first",
        mandate: "Chaînes de reconstruction ukrainiennes.",
      },
      {
        id: "ua-eu",
        role: "Intégration",
        name: "Sofia Melnyk",
        doctrine: "internationaliste",
        style: "Accès UE par preuves",
        mandate: "Réformes mesurables, pas narratifs.",
      },
      {
        id: "ua-mem",
        role: "Mémoire & justice",
        name: "Iryna Shevchenko",
        doctrine: "culturel",
        style: "Justice transitionnelle",
        mandate: "Mémoire sans vengeance institutionnelle.",
      },
    ],
    crises: [
      {
        id: "ua-recon",
        title: "Reconstruction sous feu diplomatique",
        severity: "critique",
        summary:
          "Fonds internationaux disponibles mais conditionnés. Risque de capture, fatigue des alliés, et besoin de résultats visibles pour la population.",
        stakes:
          "Prouver qu’un État en guerre peut bâtir des institutions plus propres que la paix d’avant.",
        decisions: [
          {
            id: "ua-d1",
            title: "Registre public total des fonds",
            rationale:
              "Olena Bondarenko rend chaque euro traçable en temps réel — confiance comme arme stratégique.",
            consequences: [
              {
                delay: "immédiat",
                text: "Alliés rassurés ; élites locales sous pression.",
                deltas: { institutions: 9, diplomatie: 6, cohesion: 3 },
              },
              {
                delay: "12 mois",
                text: "Financements additionnels débloqués ; corruption visible sanctionnée.",
                deltas: { institutions: 10, economie: 6, diplomatie: 5 },
              },
              {
                delay: "5 ans",
                text: "L’Ukraine devient cas d’école de reconstruction transparente.",
                deltas: { institutions: 12, diplomatie: 9, economie: 8 },
              },
            ],
          },
          {
            id: "ua-d2",
            title: "Reconstruction par clusters locaux",
            rationale:
              "Dmytro Koval priorise logements, écoles, énergie via entreprises ukrainiennes auditées.",
            consequences: [
              {
                delay: "immédiat",
                text: "Emplois locaux ; rythme inégal selon les oblasts.",
                deltas: { cohesion: 6, economie: 4, institutions: 2 },
              },
              {
                delay: "12 mois",
                text: "Retour partiel des déplacés ; tissu productif relancé.",
                deltas: { cohesion: 8, economie: 7, diplomatie: 3 },
              },
              {
                delay: "5 ans",
                text: "Base économique intérieure assez forte pour négocier d’égal à égal.",
                deltas: { economie: 10, cohesion: 7, institutions: 6 },
              },
            ],
          },
          {
            id: "ua-d3",
            title: "Externaliser toute la reconstruction",
            rationale:
              "Vitesse maximale via contrats étrangers — contraste qui affaiblit la souveraineté.",
            consequences: [
              {
                delay: "immédiat",
                text: "Chantiers rapides ; ressenti de dépossession.",
                deltas: { economie: 5, cohesion: -5, institutions: -3 },
              },
              {
                delay: "12 mois",
                text: "Savoir-faire local contourné ; dépendance accrue.",
                deltas: { economie: 2, cohesion: -6, diplomatie: -2 },
              },
              {
                delay: "5 ans",
                text: "État reconstruit mais peu propriétaire de son destin économique.",
                deltas: { institutions: -4, cohesion: -5, economie: 1 },
              },
            ],
          },
        ],
      },
    ],
  },
];

export function getCountry(id: string): Country | undefined {
  return countries.find((c) => c.id === id);
}

export function clampIndicator(value: number): number {
  return Math.max(0, Math.min(100, Math.round(value)));
}
