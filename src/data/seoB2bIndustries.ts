/**
 * Trinity Studio — Industries B2B cibles pour le silo « Solutions d’application web ».
 *
 * Liste curatée des secteurs où les projets d’application web high-ticket (intranet,
 * CRM, portail B2B, BI, application métier, logistique, RH, SaaS, IA) ont le
 * plus de valeur. Alimente :
 *   /solutions/[solution]/[industrie]
 *   /solutions/[solution]/[industrie]-[ville]
 *
 * `tier` contrôle l'éligibilité au croisement industrie × ville :
 *   'A' = industries à fort potentiel (toutes métropoles ciblées)
 *   'B' = industries secondaires (métropoles principales uniquement)
 *
 * ── Différenciation (juin 2026) ──────────────────────────────────────────────
 * Chaque industrie porte désormais de la VRAIE data sectorielle (réglementations
 * réelles, outils concrètement remplacés, cibles d'intégration, KPIs métier,
 * déclencheurs de projet, sensibilité des données). Objectif : que la page
 * `solution × industrie × ville` diffère par sa SUBSTANCE (un CRM logistique
 * parle de TMS/WMS/OTIF, un CRM santé de HDS/Doctolib/MSSanté), pas seulement
 * par un nom interpolé — condition sine qua non pour scaler sans déclencher les
 * systèmes anti-spam « scaled content » de Google.
 */

export interface B2bIndustry {
  /** URL slug (kebab-case) */
  slug: string;
  /** Nom court */
  name: string;
  /** Nom long / descriptif */
  nameLong: string;
  /** Tier pour filtrage industrie × ville */
  tier: 'A' | 'B';
  /** 3 enjeux métier spécifiques (alimentent l'intro et la FAQ) */
  painPoints: string[];
  /** Exemples de structures concernées */
  examples: string;
  /** Cadre réglementaire / normes réelles du secteur (RGPD, HDS, Qualiopi…) */
  compliance: string[];
  /** Outils / systèmes que ces structures utilisent et remplacent concrètement */
  legacyTools: string[];
  /** Cibles d'intégration récurrentes (ERP, outils métier, API) */
  integrations: string[];
  /** Indicateurs métier qui comptent réellement (alimentent ROI / résultats) */
  kpis: string[];
  /** Déclencheurs typiques d'un projet d’application web sur-mesure dans ce secteur */
  triggers: string[];
  /** Nature des données sensibles manipulées (1 phrase, pour la section conformité) */
  dataSensitivity: string;
}

export const B2B_INDUSTRIES: B2bIndustry[] = [
  {
    slug: 'industrie-manufacturing',
    name: 'Industrie & Manufacturing',
    nameLong: "l'industrie et la production manufacturière",
    tier: 'A',
    painPoints: [
      'pilotage de la production et des ordres de fabrication',
      'traçabilité et qualité sur toute la chaîne',
      'connexion entre atelier, ERP et reporting de direction',
    ],
    examples: 'industriels, sous-traitants, équipementiers, façonniers',
    compliance: ['norme qualité ISO 9001', 'traçabilité et procédure de rappel produit', 'conformité CE des machines'],
    legacyTools: ['fichiers Excel de suivi de production', 'GPAO vieillissante', 'ERP généraliste mal paramétré (SAP, Sage)'],
    integrations: ['ERP (SAP, Sage, Cegid)', 'automates et MES atelier', 'CAO / PLM', 'reporting de direction'],
    kpis: ['taux de rendement synthétique (TRS)', 'taux de rebut', 'délai et coût de production'],
    triggers: ['ouverture d\'une nouvelle ligne ou d\'un atelier', 'perte de traçabilité sur un lot', 'reporting de direction illisible et tardif'],
    dataSensitivity: 'nomenclatures, données de production et secrets de fabrication',
  },
  {
    slug: 'logistique-transport',
    name: 'Logistique & Transport',
    nameLong: 'la logistique et le transport',
    tier: 'A',
    painPoints: [
      'visibilité temps réel sur stocks et expéditions',
      'optimisation des tournées et du dernier kilomètre',
      'intégration des transporteurs et marketplaces',
    ],
    examples: 'transporteurs, prestataires logistiques, entrepôts, e-commerçants',
    compliance: ['réglementation transport (LOTI, capacité)', 'traçabilité douanière', 'RGPD données chauffeurs et clients'],
    legacyTools: ['TMS/WMS propriétaires fermés', 'plannings de tournées sur Excel', 'échanges par e-mail et téléphone'],
    integrations: ['WMS / TMS', 'EDI transporteurs et marketplaces', 'télématique embarquée / GPS', 'ERP'],
    kpis: ['taux de service (OTIF)', 'taux de remplissage', 'coût au km et au colis'],
    triggers: ['explosion des volumes e-commerce', 'pic saisonnier ingérable', 'réclamations clients récurrentes sur les délais'],
    dataSensitivity: 'données de localisation, plans de tournées et contrats transporteurs',
  },
  {
    slug: 'distribution-negoce',
    name: 'Distribution & Négoce',
    nameLong: 'la distribution et le négoce B2B',
    tier: 'A',
    painPoints: [
      'commandes B2B et tarifs négociés par client',
      'synchronisation stocks multi-dépôts',
      'décharge du service client via le self-service',
    ],
    examples: 'grossistes, distributeurs, négociants, centrales d\'achat',
    compliance: ['RGPD données clients B2B', 'règles de facturation et avoirs', 'traçabilité produits'],
    legacyTools: ['catalogues PDF et prix envoyés par e-mail', 'prise de commande par téléphone', 'stocks multi-dépôts sur Excel'],
    integrations: ['ERP (Sage, Cegid, Divalto)', 'gestion d\'entrepôt (WMS)', 'transporteurs', 'comptabilité'],
    kpis: ['panier moyen B2B', 'taux de réassort automatique', 'délai de traitement de commande'],
    triggers: ['clients qui réclament un portail de commande', 'erreurs de saisie coûteuses', 'concurrence des places de marché'],
    dataSensitivity: 'tarifs négociés par client et encours commerciaux',
  },
  {
    slug: 'btp-construction',
    name: 'BTP & Construction',
    nameLong: 'le BTP et la construction',
    tier: 'A',
    painPoints: [
      'suivi des chantiers, affaires et rentabilité',
      'coordination des équipes terrain et sous-traitants',
      'gestion des devis, situations et facturation',
    ],
    examples: 'entreprises générales, promoteurs, bureaux d\'études, artisans structurés',
    compliance: ['normes de sécurité chantier', 'facturation en situation de travaux et retenue de garantie', 'assurance décennale'],
    legacyTools: ['suivi d\'affaires sur Excel', 'outils de devis déconnectés du terrain', 'fiches papier sur les chantiers'],
    integrations: ['outils de devis / métré (Batigest…)', 'comptabilité', 'pointage et planning des équipes', 'ERP'],
    kpis: ['marge par chantier', 'écart budget / réalisé', 'taux d\'occupation des équipes'],
    triggers: ['chantiers qui dérapent en marge', 'rupture entre le terrain et le bureau', 'croissance du nombre d\'affaires à piloter'],
    dataSensitivity: 'devis, marges de chantier et données des sous-traitants',
  },
  {
    slug: 'immobilier',
    name: 'Immobilier',
    nameLong: "l'immobilier professionnel",
    tier: 'A',
    painPoints: [
      'gestion des biens, mandats et transactions',
      'cycles de vente longs et suivi prospects',
      'portails clients et reporting investisseurs',
    ],
    examples: 'promoteurs, administrateurs de biens, foncières, réseaux d\'agences',
    compliance: ['loi Hoguet (transaction)', 'RGPD prospects et locataires', 'obligations de gestion locative et de copropriété'],
    legacyTools: ['outils métier fermés à cycle de mise à jour long', 'mandats suivis sur Excel', 'portails d\'annonces cloisonnés'],
    integrations: ['outils de transaction / gérance', 'portails d\'annonces (SeLoger, Leboncoin…)', 'signature électronique', 'comptabilité'],
    kpis: ['taux de transformation mandat → vente', 'délai de vente', 'taux de vacance locative'],
    triggers: ['suivi des prospects qui fuit', 'reporting investisseurs chronophage', 'réseau d\'agences à harmoniser'],
    dataSensitivity: 'mandats, données patrimoniales et pièces personnelles des clients',
  },
  {
    slug: 'sante-cliniques',
    name: 'Santé & Cliniques',
    nameLong: 'le secteur de la santé et les établissements de soins',
    tier: 'A',
    painPoints: [
      'coordination des parcours et des plannings',
      'confidentialité et conformité des données de santé',
      'portails patients et professionnels sécurisés',
    ],
    examples: 'cliniques, groupes médicaux, laboratoires, réseaux de soins',
    compliance: ['hébergement de données de santé certifié HDS', 'RGPD données de santé (catégorie sensible)', 'secret médical'],
    legacyTools: ['SIH / outils hospitaliers rigides', 'Doctolib pour la prise de RDV', 'fax et dossiers papier'],
    integrations: ['SIH et DPI', 'Doctolib et agendas', 'messagerie sécurisée de santé (MSSanté)', 'identité INS / carte Vitale'],
    kpis: ['délai de prise en charge', 'taux d\'occupation des plannings', 'taux de no-show'],
    triggers: ['coordination multi-praticiens défaillante', 'obligation HDS sur un nouveau service', 'parcours patient à digitaliser'],
    dataSensitivity: 'données de santé à caractère personnel imposant un hébergement HDS certifié',
  },
  {
    slug: 'finance-assurance',
    name: 'Finance & Assurance',
    nameLong: 'la finance et l\'assurance',
    tier: 'A',
    painPoints: [
      'process réglementés et pistes d\'audit',
      'portails clients et espaces sécurisés',
      'automatisation de la gestion des dossiers',
    ],
    examples: 'courtiers, cabinets de gestion, assureurs, fintechs',
    compliance: ['RGPD', 'DSP2 / open banking', 'LCB-FT (anti-blanchiment)', 'piste d\'audit fiable', 'cadre ACPR'],
    legacyTools: ['outils de gestion de portefeuille fermés', 'suivi des dossiers sur Excel', 'extranets datés'],
    integrations: ['cores bancaires et assurantiels', 'agrégateurs et open banking', 'signature électronique', 'KYC / vérification d\'identité'],
    kpis: ['délai de traitement de dossier', 'taux de conversion devis → contrat', 'taux de complétude KYC'],
    triggers: ['nouvelle contrainte réglementaire', 'portail client exigé par les assurés', 'audit qui pointe des process manuels'],
    dataSensitivity: 'données financières, pièces d\'identité et contrats à forte exigence d\'audit',
  },
  {
    slug: 'conseil-services',
    name: 'Conseil & Services B2B',
    nameLong: 'le conseil et les services aux entreprises',
    tier: 'A',
    painPoints: [
      'suivi des missions, du temps et de la rentabilité',
      'gestion de la connaissance et des livrables',
      'portails clients et collaboration projet',
    ],
    examples: 'cabinets de conseil, ESN, agences, sociétés de services',
    compliance: ['RGPD', 'confidentialité des livrables clients', 'facturation au temps passé ou au forfait'],
    legacyTools: ['suivi du temps et des missions sur Excel', 'partage de fichiers éclaté', 'CRM générique sous-utilisé'],
    integrations: ['comptabilité et facturation', 'agendas et visioconférence', 'CRM', 'stockage documentaire'],
    kpis: ['taux de staffing / occupation', 'rentabilité par mission', 'délai de facturation'],
    triggers: ['croissance des effectifs à staffer', 'rentabilité des missions opaque', 'connaissance non capitalisée'],
    dataSensitivity: 'livrables confidentiels et données stratégiques des clients',
  },
  {
    slug: 'retail-commerce',
    name: 'Retail & Commerce',
    nameLong: 'le retail et le commerce de détail',
    tier: 'A',
    painPoints: [
      'unification des stocks et des canaux (omnicanal)',
      'pilotage de la performance par point de vente',
      'fidélisation et données clients',
    ],
    examples: 'enseignes, réseaux de magasins, franchises, marques DTC',
    compliance: ['RGPD données clients et fidélité', 'règles de prix et de promotions', 'sécurité des paiements PCI-DSS'],
    legacyTools: ['caisses (POS) cloisonnées', 'stocks par magasin sur Excel', 'programmes de fidélité isolés'],
    integrations: ['caisse / POS', 'e-commerce et marketplaces', 'ERP et stocks', 'CRM / fidélité'],
    kpis: ['chiffre d\'affaires par m² et par magasin', 'taux de rupture', 'valeur vie client (LTV)'],
    triggers: ['stocks non unifiés entre web et magasin', 'fidélité peu exploitée', 'ouverture de nouveaux points de vente'],
    dataSensitivity: 'données clients, historique d\'achat et données de paiement',
  },
  {
    slug: 'energie-environnement',
    name: 'Énergie & Environnement',
    nameLong: "l'énergie et l'environnement",
    tier: 'B',
    painPoints: [
      'suivi des installations et de la maintenance',
      'reporting réglementaire et RSE',
      'gestion des interventions terrain',
    ],
    examples: 'producteurs d\'énergie, installateurs, gestion des déchets, utilities',
    compliance: ['reporting réglementaire et CSRD / RSE', 'normes de sécurité des installations', 'RGPD'],
    legacyTools: ['suivi d\'installations sur Excel', 'GMAO vieillissante', 'relevés papier sur le terrain'],
    integrations: ['GMAO / maintenance', 'capteurs IoT et supervision (SCADA)', 'ERP', 'outils de reporting RSE'],
    kpis: ['taux de disponibilité des installations', 'délai d\'intervention', 'consommation / production suivie'],
    triggers: ['obligation de reporting RSE / CSRD', 'maintenance subie et coûteuse', 'parc d\'installations qui grandit'],
    dataSensitivity: 'données techniques d\'installations et données de consommation',
  },
  {
    slug: 'agroalimentaire',
    name: 'Agroalimentaire',
    nameLong: "l'agroalimentaire",
    tier: 'B',
    painPoints: [
      'traçabilité des lots et sécurité alimentaire',
      'gestion de la production et des DLC',
      'pilotage qualité et conformité',
    ],
    examples: 'transformateurs, coopératives, distributeurs agroalimentaires',
    compliance: ['HACCP et sécurité alimentaire', 'traçabilité (règlement INCO, DLC)', 'normes IFS / BRC'],
    legacyTools: ['traçabilité des lots sur Excel', 'GPAO / ERP généraliste', 'étiquetage manuel'],
    integrations: ['ERP agroalimentaire', 'balances et automates de production', 'gestion qualité (LIMS)', 'logistique du froid'],
    kpis: ['taux de conformité qualité', 'taux de perte et de casse', 'rapidité de rappel produit'],
    triggers: ['audit qualité à passer (IFS / BRC)', 'rappel produit mal maîtrisé', 'traçabilité de lot exigée par la grande distribution'],
    dataSensitivity: 'données de traçabilité des lots et recettes / formulations',
  },
  {
    slug: 'automobile-mobilite',
    name: 'Automobile & Mobilité',
    nameLong: "l'automobile et la mobilité",
    tier: 'B',
    painPoints: [
      'gestion des parcs et de la maintenance',
      'réseaux de concessions et après-vente',
      'suivi des interventions et garanties',
    ],
    examples: 'concessions, équipementiers, loueurs, services de mobilité',
    compliance: ['garanties et rappels constructeur', 'RGPD données clients', 'normes après-vente'],
    legacyTools: ['DMS de concession fermés', 'suivi de parc sur Excel', 'fiches d\'intervention papier'],
    integrations: ['DMS constructeur', 'catalogues de pièces', 'planning atelier', 'CRM'],
    kpis: ['taux d\'occupation de l\'atelier', 'délai d\'immobilisation', 'taux de rétention après-vente'],
    triggers: ['après-vente saturé', 'parc et garanties mal suivis', 'réseau de concessions à harmoniser'],
    dataSensitivity: 'données véhicules, clients et historiques de maintenance',
  },
  {
    slug: 'secteur-public',
    name: 'Secteur Public & Collectivités',
    nameLong: 'le secteur public et les collectivités',
    tier: 'B',
    painPoints: [
      'dématérialisation des démarches et services',
      'accessibilité (RGAA) et souveraineté des données',
      'portails citoyens et agents',
    ],
    examples: 'collectivités, établissements publics, bailleurs sociaux',
    compliance: ['accessibilité RGAA', 'RGPD et souveraineté des données', 'code des marchés publics', 'référentiel de sécurité RGS'],
    legacyTools: ['outils métier imposés et cloisonnés', 'démarches papier ou PDF', 'portails datés'],
    integrations: ['FranceConnect', 'outils métier (état civil, urbanisme…)', 'parapheur électronique', 'GED'],
    kpis: ['taux de démarches dématérialisées', 'délai de traitement', 'satisfaction usager'],
    triggers: ['obligation de dématérialisation', 'mise en conformité RGAA', 'attente citoyenne de services en ligne'],
    dataSensitivity: 'données personnelles des administrés, avec exigence de souveraineté',
  },
  {
    slug: 'education-formation',
    name: 'Éducation & Formation',
    nameLong: "l'éducation et la formation professionnelle",
    tier: 'B',
    painPoints: [
      'gestion des parcours et des inscriptions',
      'plateformes de formation et de suivi',
      'conformité Qualiopi et reporting',
    ],
    examples: 'organismes de formation, écoles, CFA, edtech',
    compliance: ['certification Qualiopi', 'RGPD données apprenants', 'règles de financement (CPF, OPCO)'],
    legacyTools: ['inscriptions et émargement sur Excel', 'LMS génériques rigides', 'dossiers papier'],
    integrations: ['LMS / plateforme de formation', 'EDOF / Mon Compte Formation', 'CRM', 'visio et émargement en ligne'],
    kpis: ['taux de complétion des parcours', 'satisfaction (NPS)', 'taux de financement obtenu'],
    triggers: ['audit Qualiopi à préparer', 'gestion des inscriptions ingérable', 'passage au digital learning'],
    dataSensitivity: 'données personnelles des apprenants et justificatifs de financement',
  },
  {
    slug: 'juridique',
    name: 'Juridique',
    nameLong: 'le secteur juridique',
    tier: 'B',
    painPoints: [
      'gestion des dossiers et de la documentation',
      'confidentialité et pistes d\'audit',
      'portails clients sécurisés',
    ],
    examples: 'cabinets d\'avocats, études notariales, directions juridiques',
    compliance: ['secret professionnel', 'RGPD', 'déontologie (RIN pour les avocats)', 'archivage à valeur probante'],
    legacyTools: ['outils de gestion de cabinet fermés', 'dossiers papier et e-mails', 'suivi sur Excel'],
    integrations: ['RPVA et plateformes judiciaires', 'signature électronique', 'comptabilité / facturation', 'GED'],
    kpis: ['délai de traitement de dossier', 'taux de facturation du temps', 'délai d\'envoi des actes'],
    triggers: ['volume de dossiers en hausse', 'confidentialité à renforcer', 'portail client réclamé'],
    dataSensitivity: 'dossiers confidentiels couverts par le secret professionnel',
  },
  {
    slug: 'rh-recrutement',
    name: 'RH & Recrutement',
    nameLong: 'les RH et le recrutement',
    tier: 'B',
    painPoints: [
      'gestion du vivier et des candidatures',
      'suivi des missions et des intérimaires',
      'portails candidats et entreprises',
    ],
    examples: 'cabinets de recrutement, agences d\'intérim, ESN',
    compliance: ['RGPD candidats (durée de conservation)', 'non-discrimination à l\'embauche', 'réglementation de l\'intérim'],
    legacyTools: ['ATS génériques', 'viviers gérés sur Excel', 'jobboards cloisonnés'],
    integrations: ['ATS et multidiffusion d\'annonces', 'SIRH et paie', 'jobboards et LinkedIn', 'signature électronique'],
    kpis: ['délai de recrutement (time-to-fill)', 'coût par recrutement', 'taux de transformation candidat → placement'],
    triggers: ['vivier ingérable', 'multidiffusion d\'annonces chronophage', 'intérimaires et missions à suivre en masse'],
    dataSensitivity: 'CV et données personnelles de candidats, à conservation encadrée',
  },
  {
    slug: 'editeurs-logiciel',
    name: 'Éditeurs d’applications & Tech',
    nameLong: "les éditeurs d’applications et la tech",
    tier: 'A',
    painPoints: [
      'time-to-market d\'un MVP ou d\'une nouvelle brique',
      'architecture multi-tenant et scalabilité',
      'intégrations et API pour les clients',
    ],
    examples: 'startups, éditeurs SaaS, scale-ups, studios tech',
    compliance: ['RGPD by design', 'sécurité applicative (OWASP)', 'SLA contractuels', 'SOC 2 selon les clients'],
    legacyTools: ['MVP no-code à bout de souffle', 'dette technique d\'un prototype', 'briques internes non scalables'],
    integrations: ['API tierces et webhooks', 'authentification (SSO, OAuth)', 'paiement (Stripe)', 'observabilité et monitoring'],
    kpis: ['time-to-market', 'MRR et churn', 'temps de réponse et disponibilité (uptime)'],
    triggers: ['MVP à industrialiser', 'pic de charge et besoin de scalabilité', 'exigences de clients grands comptes'],
    dataSensitivity: 'données de vos clients finaux (multi-tenant) et propriété intellectuelle du produit',
  },
  {
    slug: 'telecom',
    name: 'Télécom & Réseaux',
    nameLong: 'les télécoms et les réseaux',
    tier: 'B',
    painPoints: [
      'gestion des parcs et des interventions',
      'portails clients et espaces revendeurs',
      'supervision et reporting technique',
    ],
    examples: 'opérateurs, intégrateurs, installateurs réseaux',
    compliance: ['RGPD', 'réglementation ARCEP', 'secret des correspondances'],
    legacyTools: ['outils de gestion de parc fermés', 'interventions suivies sur Excel', 'extranets revendeurs datés'],
    integrations: ['OSS / BSS', 'supervision réseau', 'CRM', 'facturation récurrente'],
    kpis: ['délai d\'activation', 'taux de panne et MTTR', 'churn abonnés'],
    triggers: ['parc clients en croissance', 'interventions terrain mal suivies', 'revendeurs sans espace dédié'],
    dataSensitivity: 'données d\'abonnés et données techniques du réseau',
  },
  {
    slug: 'pharma-biotech',
    name: 'Pharma & Biotech',
    nameLong: 'la pharma et la biotech',
    tier: 'B',
    painPoints: [
      'traçabilité et conformité réglementaire',
      'gestion documentaire qualité',
      'portails partenaires et données sécurisées',
    ],
    examples: 'laboratoires, biotechs, sous-traitants pharmaceutiques',
    compliance: ['Bonnes Pratiques de Fabrication (BPF / GMP)', 'sérialisation', 'intégrité des données (ALCOA+)', 'traçabilité réglementaire'],
    legacyTools: ['gestion documentaire qualité sur papier', 'feuilles Excel validées à grand-peine', 'LIMS rigides'],
    integrations: ['LIMS / ELN', 'ERP pharma', 'système qualité (QMS)', 'sérialisation'],
    kpis: ['délai de libération de lot', 'taux de déviation qualité', 'conformité documentaire'],
    triggers: ['inspection réglementaire à préparer', 'gestion documentaire ingérable', 'partenariat nécessitant un portail sécurisé'],
    dataSensitivity: 'données qualité réglementées (intégrité des données) et résultats de R&D',
  },
  {
    slug: 'hotellerie-tourisme',
    name: 'Hôtellerie & Tourisme',
    nameLong: "l'hôtellerie et le tourisme",
    tier: 'B',
    painPoints: [
      'gestion des réservations et des canaux',
      'coordination multi-établissements',
      'fidélisation et données clients',
    ],
    examples: 'groupes hôteliers, résidences, tour-opérateurs',
    compliance: ['RGPD données clients', 'taxe de séjour', 'normes de sécurité des établissements (ERP)'],
    legacyTools: ['PMS hôteliers fermés', 'channel managers cloisonnés', 'suivi multi-établissements sur Excel'],
    integrations: ['PMS', 'channel manager et OTA (Booking…)', 'moteur de réservation', 'CRM / fidélité et paiement'],
    kpis: ['taux d\'occupation (TO)', 'RevPAR', 'part de réservations directes (désintermédiation)'],
    triggers: ['dépendance coûteuse aux OTA', 'multi-établissements à coordonner', 'expérience client à digitaliser'],
    dataSensitivity: 'données clients, réservations et données de paiement',
  },
  {
    slug: 'associations-federations',
    name: 'Associations & Fédérations',
    nameLong: 'les associations et fédérations',
    tier: 'B',
    painPoints: [
      'gestion des adhérents et des cotisations',
      'animation du réseau et communication',
      'portails membres et événements',
    ],
    examples: 'fédérations, syndicats professionnels, grandes associations',
    compliance: ['RGPD données adhérents', 'obligations comptables associatives', 'reçus fiscaux pour les dons'],
    legacyTools: ['adhérents gérés sur Excel', 'outils associatifs limités', 'mailings dispersés'],
    integrations: ['paiement et cotisations en ligne', 'comptabilité', 'e-mailing', 'billetterie et événements'],
    kpis: ['taux de renouvellement des adhésions', 'taux d\'engagement', 'recettes de cotisations'],
    triggers: ['adhérents qui se perdent', 'animation du réseau difficile', 'événements à gérer en ligne'],
    dataSensitivity: 'données personnelles des adhérents et donateurs',
  },
  {
    slug: 'media-edition',
    name: 'Médias & Édition',
    nameLong: 'les médias et l\'édition',
    tier: 'B',
    painPoints: [
      'gestion des contenus et des abonnements',
      'portails abonnés et monétisation',
      'pilotage de l\'audience et des données',
    ],
    examples: 'éditeurs, groupes média, plateformes de contenu',
    compliance: ['RGPD et consentement publicitaire', 'droit d\'auteur', 'gestion des abonnements (droit de résiliation)'],
    legacyTools: ['CMS propriétaires rigides', 'gestion d\'abonnés cloisonnée', 'paywalls basiques'],
    integrations: ['CMS et DAM', 'paiement récurrent et abonnements', 'CRM et e-mailing', 'régie publicitaire'],
    kpis: ['taux de conversion en abonné', 'churn d\'abonnés', 'revenu par lecteur (ARPU)'],
    triggers: ['monétisation à diversifier', 'paywall et abonnements à industrialiser', 'données d\'audience sous-exploitées'],
    dataSensitivity: 'données d\'abonnés, de paiement et d\'audience',
  },
];

export const B2B_INDUSTRIES_BY_SLUG: Record<string, B2bIndustry> =
  B2B_INDUSTRIES.reduce(
    (acc, i) => ({ ...acc, [i.slug]: i }),
    {} as Record<string, B2bIndustry>,
  );
