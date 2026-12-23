/**
 * Checklists supplémentaires (lot 3). Fusionnées dans CHECKLISTS par checklists.ts.
 */
import type { ChecklistData } from './checklists';

const g = (title: string, ...items: string[]) => ({ title, items });
const f = (q: string, a: string) => ({ q, a });
const lk = (label: string, href: string) => ({ label, href });
const EST = lk('Estimer mon budget en 2 minutes', '/offres/estimateur');

export const CHECKLISTS_3: Record<string, ChecklistData> = {
  'suivi-de-chantier-et-interventions': {
    description: 'Checklist de cadrage d’un outil de suivi de chantier ou d’interventions : planning, saisie terrain, photos, matériel, preuves et facturation.',
    answer: 'Pour cadrer un outil de suivi de chantier ou d’interventions, décrivez le circuit de la demande à la facturation, limitez la saisie de terrain à l’essentiel, prévoyez le fonctionnement sans réseau, les photos et signatures, et le lien avec le planning et la facturation.',
    intro: 'La réussite dépend de la saisie sur le terrain. Cette liste aide à la rendre rapide et utile.',
    groups: [
      g('Circuit', 'Les étapes de la demande à la facturation sont décrites', 'Les types d’intervention sont listés avec leur durée type', 'Les documents à produire (rapport, bon) sont identifiés', 'Les cas d’urgence ont un circuit court'),
      g('Terrain', 'Les écrans tiennent en quelques gestes', 'Le fonctionnement sans réseau est tranché', 'Photos, signatures et codes sont prévus', 'Les appareils et leurs versions sont connus'),
      g('Planning et matériel', 'Les règles d’affectation (compétences, zones) sont écrites', 'Le matériel et les pièces utilisés sont rattachés à l’intervention', 'Les changements de planning préviennent les équipes', 'Les habilitations sont contrôlées'),
      g('Facturation et suivi', 'Les heures et pièces alimentent la facturation', 'Les preuves d’intervention sont conservées', 'Des indicateurs sont choisis (délai, retours, heures)', 'Une équipe pilote est identifiée'),
    ],
    callout: { tone: 'tip', title: 'Observer avant de concevoir', text: 'Passez une demi-journée avec un technicien : la saisie réelle diffère toujours de celle que l’on imagine au bureau.' },
    faq: [f('Faut-il une application native ?', 'Rarement : une application web installable couvre la plupart des usages de terrain.'), f('Comment éviter la ressaisie du soir ?', 'En saisissant sur place et en alimentant directement la facturation.')],
    links: [lk('Comment suivre un chantier en temps réel', '/questions/comment-suivre-un-chantier-en-temps-reel'), lk('Application mobile de terrain : checklist', '/checklists/cadrage-d-une-application-mobile-de-terrain'), lk('Application chantier BTP', '/solutions/application-chantier-btp'), EST],
    keywords: ['checklist suivi de chantier', 'cadrage application interventions', 'outil de suivi terrain', 'cahier des charges chantier'],
  },
  'gestion-des-stocks-et-approvisionnements': {
    description: 'Checklist de cadrage d’un outil de gestion de stock et d’approvisionnement : références, mouvements, seuils, fournisseurs, inventaires et alertes.',
    answer: 'Pour cadrer un outil de stock, listez les références et leurs règles de gestion, choisissez comment enregistrer les mouvements, fixez seuils et points de commande par référence, décrivez le circuit fournisseur et prévoyez l’inventaire tournant et les alertes.',
    intro: 'Un stock fiable repose sur des mouvements enregistrés à la source. Parcourez ces points avec les magasiniers et les acheteurs.',
    groups: [
      g('Références', 'Les références et leurs unités sont listées', 'Les familles et emplacements sont décrits', 'Les lots, dates ou numéros de série à suivre sont identifiés', 'Les doublons de références sont traités avant la reprise'),
      g('Mouvements', 'Entrées, sorties et transferts sont décrits', 'Le mode de saisie (scan, écran) est choisi', 'Les ajustements d’inventaire sont tracés', 'Les droits de saisie sont définis'),
      g('Réapprovisionnement', 'Seuils et points de commande sont calculés par référence', 'Les délais fournisseurs sont enregistrés', 'Le circuit de validation des commandes est écrit', 'Les alertes de rupture et de dormance sont prévues'),
      g('Pilotage', 'La rotation et la couverture sont suivies', 'Les inventaires tournants sont planifiés', 'Le lien avec la comptabilité ou la facturation est décidé', 'Une zone ou une famille pilote est choisie'),
    ],
    callout: { tone: 'tip', title: 'Commencer par une famille', text: 'Démarrez avec une famille de produits : les règles s’ajustent avant d’être généralisées.' },
    faq: [f('Faut-il un lecteur de codes-barres ?', 'Un smartphone suffit pour de nombreux usages, un lecteur dédié se justifie pour les volumes élevés.'), f('Comment fiabiliser le stock de départ ?', 'Par un inventaire complet avant la bascule, puis des inventaires tournants.')],
    links: [lk('Combien coûte un outil de gestion de stock', '/questions/combien-coute-un-outil-de-gestion-de-stock'), lk('Calculateur de stock de sécurité', '/calculateur-stock-de-securite'), lk('Rotation du stock : définition', '/glossaire/rotation-du-stock'), EST],
    keywords: ['checklist gestion de stock', 'cadrage outil de stock', 'cahier des charges stock', 'préparer un outil de stock'],
  },
  'facturation-et-relances-clients': {
    description: 'Checklist de cadrage d’un outil de facturation et de relance des clients : règles de prix, échéances, relances, pénalités, rapprochement et reporting.',
    answer: 'Pour cadrer un outil de facturation et de relance, décrivez vos règles de prix et d’échéance, le circuit de validation, la séquence de relances, le calcul des pénalités, le rapprochement des encaissements et les indicateurs de suivi des retards.',
    intro: 'Un bon outil de facturation évite les ressaisies et raccourcit les délais d’encaissement. Cette liste couvre l’essentiel.',
    groups: [
      g('Règles de facturation', 'Les types de facturation (unique, récurrente, acompte) sont listés', 'Les règles de prix, remises et TVA sont écrites', 'Les mentions obligatoires sont prévues', 'Le calendrier de la facture électronique est vérifié'),
      g('Circuit', 'La source de la facture (commande, intervention) est identifiée', 'La validation avant envoi est définie', 'Les avoirs et corrections ont un circuit', 'Le lien avec la comptabilité est décidé'),
      g('Relances', 'La séquence de relances (délais, canaux, ton) est écrite', 'Les clients à traiter à part sont identifiés', 'Le calcul des pénalités est paramétré', 'L’escalade vers une personne est définie'),
      g('Suivi', 'Le rapprochement des encaissements est prévu', 'Le délai moyen de paiement est suivi', 'Les litiges sont tracés', 'Un tableau de bord de trésorerie est choisi'),
    ],
    callout: { tone: 'warn', title: 'Conformité', text: 'Les règles de facturation et de pénalités sont encadrées : faites-les valider par votre expert-comptable.' },
    faq: [f('Peut-on relancer automatiquement ?', 'Oui, selon une séquence que vous définissez, avec une personne qui reprend la main si le client ne répond pas.'), f('Faut-il remplacer l’outil actuel ?', 'Pas forcément : un connecteur ou une couche de relance peut suffire.')],
    links: [lk('Calculateur de pénalités de retard', '/calculateur-penalites-retard-paiement'), lk('Automatiser les relances de factures', '/automatiser/relance-factures-impayees'), lk('Checklist : préparer la facture électronique', '/checklists/preparer-la-facture-electronique'), EST],
    keywords: ['checklist facturation et relances', 'cadrage outil de facturation', 'relance factures impayées', 'préparer un outil de facturation'],
  },
  'planning-et-affectation-des-equipes': {
    description: 'Checklist de cadrage d’un outil de planning et d’affectation d’équipes : règles, compétences, absences, notifications, heures et paie.',
    answer: 'Pour cadrer un outil de planning, formalisez les règles d’affectation (compétences, repos, durées), listez les cas d’absence et de remplacement, décidez des notifications, du lien avec la paie et des droits de modification, puis testez sur une équipe pilote.',
    intro: 'Un planning réussi applique des règles claires. Écrivez-les avant de chiffrer.',
    groups: [
      g('Règles', 'Compétences et habilitations requises par poste sont listées', 'Les temps de repos et durées maximales sont écrits', 'Les contraintes de lieux ou de clients sont décrites', 'Les priorités entre règles sont arbitrées'),
      g('Absences', 'Les types d’absence sont listés', 'La recherche de remplaçants est décrite', 'Les délais de prévenance sont fixés', 'Les cas d’urgence sont traités'),
      g('Communication', 'Les changements préviennent les personnes concernées', 'Les équipes consultent leur planning sur mobile', 'La confirmation de lecture est décidée', 'Les droits de modification sont définis'),
      g('Heures et paie', 'Le pointage ou la déclaration des heures est choisi', 'Le lien avec la paie est décrit', 'Les heures supplémentaires sont suivies', 'Une équipe pilote est identifiée'),
    ],
    callout: { tone: 'tip', title: 'Formaliser les exceptions', text: 'Les exceptions, pas les règles générales, font la valeur d’un outil de planning : listez-les.' },
    faq: [f('L’outil propose-t-il un planning automatique ?', 'Il peut proposer des affectations selon vos règles, modifiables par le responsable.'), f('Combien coûte un outil de planning ?', 'Voir la fourchette du modèle publié : de 5 000 à 20 000 € pour un premier lot.')],
    links: [lk('Combien coûte une application de planning', '/questions/combien-coute-une-application-de-planning'), lk('Planning sur tableur ou application', '/comparer/planning-sur-tableur-ou-application'), lk('Automatiser les absences et remplacements', '/automatiser/absences-et-remplacements'), EST],
    keywords: ['checklist planning équipes', 'cadrage application de planning', 'cahier des charges planning', 'préparer un outil de planification'],
  },
  'reporting-et-pilotage-de-direction': {
    description: 'Checklist de cadrage d’un reporting de direction : questions de pilotage, sources, définitions, fréquence, alertes et accès.',
    answer: 'Pour cadrer un reporting de direction, partez des décisions à éclairer, retenez peu d’indicateurs, définissez-les par écrit avec leur source et leur responsable, fixez la fréquence, les seuils d’alerte et les droits d’accès, puis validez les premiers chiffres avec les services.',
    intro: 'Le reporting échoue quand les chiffres sont contestés. Faites valider les définitions avant de construire.',
    groups: [
      g('Décisions', 'Les décisions à éclairer sont listées', 'Les destinataires du reporting sont identifiés', 'La fréquence de consultation est connue', 'Les questions de départ sont limitées'),
      g('Données', 'Les sources de chaque indicateur sont identifiées', 'Les définitions et formules sont écrites', 'Un responsable valide chaque indicateur', 'Les écarts entre sources sont expliqués'),
      g('Restitution', 'La vue principale compte cinq à dix indicateurs', 'Les seuils d’alerte sont fixés', 'Les comparaisons (période, objectif) sont définies', 'Les vues détaillées sont accessibles à la demande'),
      g('Exploitation', 'Les droits d’accès par profil sont décrits', 'La mise à jour est automatique', 'Un propriétaire du tableau est nommé', 'Une revue des indicateurs est planifiée'),
    ],
    callout: { tone: 'tip', title: 'Valider les chiffres à la main une fois', text: 'Recalculez à la main un indicateur sur une période : c’est la meilleure façon de gagner la confiance.' },
    faq: [f('Combien d’indicateurs ?', 'Cinq à dix sur la vue principale.'), f('Qui doit valider ?', 'Les responsables des services concernés et la direction pour les indicateurs communs.')],
    links: [lk('Checklist : indicateurs d’un tableau de bord', '/checklists/indicateurs-d-un-tableau-de-bord'), lk('Combien coûte un tableau de bord', '/questions/combien-coute-un-tableau-de-bord-sur-mesure'), lk('Mettre en place un reporting fiable', '/questions/comment-mettre-en-place-un-reporting-fiable'), EST],
    keywords: ['checklist reporting direction', 'cadrage tableau de bord de direction', 'indicateurs de pilotage', 'préparer un reporting'],
  },
  'gestion-des-contrats-et-echeances': {
    description: 'Checklist de cadrage d’un suivi de contrats et d’échéances : registre, dates clés, préavis, obligations, signature et archivage.',
    answer: 'Pour cadrer un suivi de contrats, listez les types de contrats et leurs dates clés, définissez les alertes de préavis, rattachez les obligations et les pièces, choisissez le circuit de signature et d’archivage, et désignez un propriétaire par contrat.',
    intro: 'Un renouvellement tacite manqué coûte cher. Cette liste aide à construire un registre fiable.',
    groups: [
      g('Registre', 'Les types de contrats sont listés', 'Les informations à enregistrer sont choisies (parties, objet, dates, montants)', 'Un propriétaire est désigné par contrat', 'La reprise des contrats existants est planifiée'),
      g('Échéances', 'Les délais de préavis sont enregistrés', 'Les alertes sont paramétrées', 'Les renouvellements tacites sont repérés', 'Les révisions de prix sont suivies'),
      g('Obligations', 'Les engagements à suivre sont listés', 'Les livrables et pénalités sont rattachés au contrat', 'Les pièces justificatives sont stockées', 'Les avenants sont tracés'),
      g('Circuit', 'Le circuit de validation et de signature est décrit', 'La signature électronique est choisie si nécessaire', 'L’archivage respecte les durées applicables', 'Les droits d’accès sont définis'),
    ],
    callout: { tone: 'warn', title: 'Les préavis', text: 'Le préavis, pas la date de fin, est la date qui compte : enregistrez les deux.' },
    faq: [f('Faut-il reprendre tous les anciens contrats ?', 'Reprenez ceux qui sont en cours, archivez les autres.'), f('Les dates peuvent-elles être extraites automatiquement ?', 'Une extraction assistée est possible, toujours vérifiée par une personne.')],
    links: [lk('Comment suivre les contrats et leurs échéances', '/questions/comment-suivre-les-contrats-et-leurs-echeances'), lk('Automatiser le renouvellement des contrats', '/automatiser/renouvellement-de-contrats'), lk('Signature électronique : définition', '/glossaire/signature-electronique'), EST],
    keywords: ['checklist suivi des contrats', 'gestion des échéances de contrats', 'registre des contrats', 'préavis de résiliation'],
  },
  'mise-en-place-d-un-support-client': {
    description: 'Checklist de mise en place d’un support client outillé : canaux, catégories, délais, base de réponses, escalade et indicateurs.',
    answer: 'Pour structurer un support client, rassemblez les canaux dans une seule file, définissez des catégories et des délais par priorité, constituez une base de réponses, prévoyez l’escalade et suivez délai de réponse, résolution et satisfaction.',
    intro: 'Un support efficace repose sur une file unique et des règles simples. Voici les points à préparer.',
    groups: [
      g('Canaux', 'Les canaux d’entrée (e-mail, téléphone, messagerie) sont listés', 'Chaque demande devient un dossier', 'Les demandes sont rattachées à la fiche client', 'Un accusé de réception est prévu'),
      g('Règles', 'Catégories et priorités sont définies', 'Les délais cibles par priorité sont écrits', 'L’attribution suit des règles', 'L’escalade est décrite'),
      g('Connaissance', 'Les réponses fréquentes sont rédigées', 'Une base de solutions est alimentée', 'Les problèmes récurrents sont repérés', 'Le client peut consulter une aide en ligne'),
      g('Pilotage', 'Délai de première réponse et de résolution sont suivis', 'La satisfaction est mesurée à la clôture', 'Les causes principales sont analysées chaque mois', 'Un responsable du support est désigné'),
    ],
    callout: { tone: 'tip', title: 'Peu de catégories', text: 'Une dizaine de catégories bien choisies valent mieux qu’une liste exhaustive que personne n’utilise.' },
    faq: [f('Les clients doivent-ils changer de canal ?', 'Non : ils continuent à écrire ou appeler, les demandes sont ensuite centralisées.'), f('Quel délai cible fixer ?', 'Il dépend de votre activité : fixez-le avec les équipes et tenez-le avant de le réduire.')],
    links: [lk('Gestion des demandes de support', '/automatiser/demandes-de-support'), lk('Comment suivre les réclamations clients', '/questions/comment-suivre-les-reclamations-clients'), lk('Remplacer une boîte mail partagée', '/remplacer/boite-mail-partagee'), EST],
    keywords: ['checklist support client', 'mettre en place un support', 'outil de ticketing', 'gestion des demandes clients'],
  },
  'securite-des-donnees-clients': {
    description: 'Checklist de protection des données clients dans une application : inventaire, minimisation, accès, chiffrement, durée de conservation et incidents.',
    answer: 'Pour protéger les données clients, inventoriez-les, ne gardez que le nécessaire, limitez les accès par rôle, chiffrez les échanges et les sauvegardes, fixez des durées de conservation, tracez les consultations sensibles et préparez la réaction à un incident.',
    intro: 'La protection des données clients est à la fois une obligation et un argument de confiance. Cette liste couvre les bases techniques et organisationnelles.',
    groups: [
      g('Inventaire', 'Les données personnelles traitées sont listées', 'La finalité de chaque donnée est écrite', 'Les données inutiles sont supprimées', 'Le registre des traitements est à jour'),
      g('Accès', 'Les accès sont donnés par rôle et selon le besoin', 'La double authentification est activée pour les comptes sensibles', 'Les consultations sensibles sont tracées', 'Les accès des prestataires sont limités'),
      g('Protection technique', 'Les échanges sont chiffrés', 'Les sauvegardes sont chiffrées et testées', 'Les environnements de test utilisent des données anonymisées', 'Les mises à jour de sécurité sont planifiées'),
      g('Cycle de vie', 'Les durées de conservation sont définies', 'La suppression ou l’archivage est automatisé', 'Les demandes d’exercice de droits ont un circuit', 'Une procédure d’incident est écrite'),
    ],
    callout: { tone: 'warn', title: 'Avis juridique', text: 'Cette liste est un guide pratique : validez vos obligations avec votre conseil ou votre délégué à la protection des données.' },
    faq: [f('Par où commencer ?', 'Par l’inventaire des données et le retrait de ce qui n’est pas nécessaire.'), f('Faut-il héberger en France ?', 'Pas toujours, mais c’est souvent préférable ; à valider selon vos données et vos clients.')],
    links: [lk('Checklist : RGPD d’une application web', '/checklists/rgpd-application-web'), lk('Anonymisation : définition', '/glossaire/anonymisation'), lk('Registre des traitements : définition', '/glossaire/registre-des-traitements'), EST],
    keywords: ['checklist protection données clients', 'sécuriser les données personnelles', 'rgpd application', 'durée de conservation'],
  },
  'choix-du-prestataire-pour-une-application': {
    description: 'Checklist de choix d’un prestataire pour une application web : références, méthode, propriété du code, maintenance, équipe et conditions de sortie.',
    answer: 'Pour choisir un prestataire, vérifiez ses références comparables, la clarté de sa méthode et de son périmètre, la propriété du code, la maintenance proposée, l’équipe réellement affectée et les conditions de sortie, puis comparez les offres sur ces critères et pas seulement sur le prix.',
    intro: 'Le meilleur prestataire est celui dont la méthode et les engagements sont les plus clairs. Utilisez cette liste en entretien.',
    groups: [
      g('Confiance', 'Des références comparables sont présentées', 'Les personnes qui travailleront sur le projet sont connues', 'Un échange avec un client est possible', 'La compréhension de votre métier est démontrée'),
      g('Méthode', 'Le cadrage est décrit et proposé', 'Les livraisons par lots sont prévues', 'Des démonstrations régulières sont organisées', 'La recette est décrite'),
      g('Contrat', 'Le périmètre et les exclusions sont écrits', 'Le prix est ferme, plafonné ou en régie, et expliqué', 'La propriété du code vous est cédée', 'La réversibilité est prévue'),
      g('Après la livraison', 'La maintenance est chiffrée séparément', 'Les délais d’intervention sont écrits', 'La documentation est livrée', 'Les accès et l’hébergement sont à votre nom'),
    ],
    callout: { tone: 'tip', title: 'Demandez à voir', text: 'Demandez une démonstration d’un projet livré et un exemple de documentation : ils en disent plus qu’une présentation.' },
    faq: [f('Freelance ou agence ?', 'Cela dépend de la taille du projet et du besoin de continuité ; voir le comparatif dédié.'), f('Faut-il lancer un appel d’offres ?', 'Pas nécessairement : trois consultations bien menées suffisent pour la plupart des projets de PME.')],
    links: [lk('Freelance ou agence', '/comparer/freelance-ou-agence'), lk('Checklist : comparer trois devis', '/checklists/comparer-trois-devis-de-developpement'), lk('Quelles questions poser à un prestataire', '/questions/quelles-questions-poser-a-un-prestataire-de-developpement'), EST],
    keywords: ['choisir un prestataire application', 'checklist prestataire développement', 'critères de choix agence', 'sélectionner un développeur'],
  },
  'bascule-vers-une-nouvelle-application': {
    description: 'Checklist de bascule vers une nouvelle application : date, données, fonctionnement en parallèle, formation, support et retour arrière.',
    answer: 'Pour réussir la bascule, fixez une date en dehors des pics d’activité, reprenez et contrôlez les données, faites fonctionner l’ancien outil en lecture seule, formez les utilisateurs juste avant, prévoyez un support renforcé et un plan de retour arrière.',
    intro: 'La bascule est le moment le plus sensible d’un projet. Cette liste réduit les mauvaises surprises.',
    groups: [
      g('Préparation', 'La date de bascule est choisie hors des pics d’activité', 'Les responsables de chaque équipe sont informés', 'Les données ont été contrôlées par échantillon', 'Un environnement de test a servi à la recette'),
      g('Données', 'Les données sont figées à une heure précise', 'La reprise finale est répétée à blanc', 'Les écarts sont listés et traités', 'L’ancien outil passe en lecture seule'),
      g('Utilisateurs', 'La formation a lieu juste avant la bascule', 'Des supports courts sont disponibles', 'Un référent est présent dans chaque équipe', 'Un canal de support renforcé est ouvert'),
      g('Sécurité', 'Un plan de retour arrière est écrit', 'Les sauvegardes sont vérifiées avant la bascule', 'Un point de contrôle est prévu après une semaine', 'L’ancien outil est archivé à une date fixée'),
    ],
    callout: { tone: 'warn', title: 'Répéter à blanc', text: 'Répétez la reprise de données à blanc au moins une fois : les problèmes surviennent à ce moment-là, pas le jour J.' },
    faq: [f('Faut-il faire fonctionner les deux outils en parallèle ?', 'Brièvement, avec l’ancien en lecture seule, pour contrôler les écarts.'), f('Quand revenir en arrière ?', 'Si un écart bloquant touche les clients ou l’argent et ne peut être corrigé rapidement.')],
    links: [lk('Checklist : migration de données', '/checklists/migration-de-donnees'), lk('Migrer sans interrompre l’activité', '/questions/comment-migrer-sans-interrompre-l-activite'), lk('Checklist : conduite du changement', '/checklists/conduite-du-changement-nouvel-outil'), EST],
    keywords: ['checklist bascule nouvelle application', 'passage à un nouvel outil', 'mise en production plan de bascule', 'migration sans interruption'],
  },
};
