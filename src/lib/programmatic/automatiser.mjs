/**
 * Liste des tâches de la famille /automatiser (miroir de data/automatiser.ts, qui porte le contenu).
 * JavaScript pur pour être importé par enumerate.mjs comme par le code TypeScript.
 */
export const AUTOMATISER_GROUPS = ['Argent et facturation', 'Ventes et relation client', 'Équipes et planning', 'Stocks, achats et logistique', 'Documents et conformité', 'Pilotage et reporting'];
export const AUTOMATISER_LIST = [
  // 0 — Argent et facturation
  { slug: 'relance-factures-impayees', name: 'Relance des factures impayées', group: 0 },
  { slug: 'facturation-recurrente', name: 'Facturation récurrente', group: 0 },
  { slug: 'rapprochement-bancaire', name: 'Rapprochement bancaire', group: 0 },
  { slug: 'notes-de-frais', name: 'Notes de frais', group: 0 },
  { slug: 'validation-des-achats', name: 'Validation des achats', group: 0 },
  { slug: 'suivi-de-tresorerie', name: 'Suivi de trésorerie', group: 0 },
  { slug: 'echeances-fournisseurs', name: 'Échéances de paiement fournisseurs', group: 0 },
  // 1 — Ventes et relation client
  { slug: 'generation-de-devis', name: 'Génération de devis', group: 1 },
  { slug: 'relance-de-devis', name: 'Relance de devis', group: 1 },
  { slug: 'qualification-des-demandes', name: 'Qualification des demandes entrantes', group: 1 },
  { slug: 'onboarding-client', name: 'Onboarding client', group: 1 },
  { slug: 'prise-de-rendez-vous', name: 'Prise de rendez-vous', group: 1 },
  { slug: 'traitement-des-reclamations', name: 'Traitement des réclamations', group: 1 },
  { slug: 'enquetes-satisfaction', name: 'Enquêtes de satisfaction', group: 1 },
  { slug: 'renouvellement-de-contrats', name: 'Renouvellement de contrats', group: 1 },
  { slug: 'suivi-des-opportunites', name: 'Suivi des opportunités commerciales', group: 1 },
  { slug: 'demandes-de-support', name: 'Gestion des demandes de support', group: 1 },
  // 2 — Équipes et planning
  { slug: 'planning-des-equipes', name: 'Planning des équipes', group: 2 },
  { slug: 'demandes-de-conges', name: 'Demandes de congés', group: 2 },
  { slug: 'pointage-et-heures', name: 'Pointage et heures', group: 2 },
  { slug: 'onboarding-salarie', name: 'Arrivée d’un salarié', group: 2 },
  { slug: 'recrutement-suivi-candidats', name: 'Suivi des candidats', group: 2 },
  { slug: 'dispatch-interventions', name: 'Affectation des interventions', group: 2 },
  { slug: 'suivi-des-formations', name: 'Suivi des formations', group: 2 },
  { slug: 'absences-et-remplacements', name: 'Absences et remplacements', group: 2 },
  { slug: 'suivi-des-competences', name: 'Suivi des compétences et habilitations', group: 2 },
  // 3 — Stocks, achats et logistique
  { slug: 'reapprovisionnement-stock', name: 'Réapprovisionnement du stock', group: 3 },
  { slug: 'commandes-fournisseurs', name: 'Commandes fournisseurs', group: 3 },
  { slug: 'suivi-des-livraisons', name: 'Suivi des livraisons', group: 3 },
  { slug: 'preparation-de-commandes', name: 'Préparation de commandes', group: 3 },
  { slug: 'retours-et-garanties', name: 'Retours et garanties', group: 3 },
  { slug: 'maintenance-preventive', name: 'Maintenance préventive', group: 3 },
  { slug: 'inventaire-tournant', name: 'Inventaire tournant', group: 3 },
  { slug: 'prets-de-materiel', name: 'Prêts et sorties de matériel', group: 3 },
  { slug: 'suivi-des-sous-traitants', name: 'Suivi des sous-traitants', group: 3 },
  // 4 — Documents et conformité
  { slug: 'signature-et-contrats', name: 'Contrats et signatures', group: 4 },
  { slug: 'collecte-de-pieces-clients', name: 'Collecte de pièces clients', group: 4 },
  { slug: 'archivage-des-documents', name: 'Archivage des documents', group: 4 },
  { slug: 'registre-rgpd', name: 'Registre RGPD', group: 4 },
  { slug: 'controles-reglementaires', name: 'Contrôles réglementaires', group: 4 },
  { slug: 'certificats-et-habilitations', name: 'Certificats et habilitations', group: 4 },
  { slug: 'audits-et-actions-correctives', name: 'Audits et actions correctives', group: 4 },
  // 5 — Pilotage et reporting
  { slug: 'tableau-de-bord-direction', name: 'Tableau de bord de direction', group: 5 },
  { slug: 'reporting-commercial', name: 'Reporting commercial', group: 5 },
  { slug: 'consolidation-de-fichiers', name: 'Consolidation de fichiers', group: 5 },
  { slug: 'alertes-et-seuils', name: 'Alertes et seuils', group: 5 },
  { slug: 'suivi-de-rentabilite-projets', name: 'Rentabilité par projet', group: 5 },
  { slug: 'facturation-du-temps-passe', name: 'Facturation du temps passé', group: 5 },
  { slug: 'suivi-des-objectifs', name: 'Suivi des objectifs', group: 5 },
];
export const AUTOMATISER_SLUGS = AUTOMATISER_LIST.map((x) => x.slug);
