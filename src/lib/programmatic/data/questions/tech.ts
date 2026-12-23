import type { QuestionData } from '../questions';

export const Q_TECH: Record<string, QuestionData> = {
  'qui-est-proprietaire-du-code-source': {
    description: 'Qui est propriétaire du code source d’une application web développée sur mesure ? Cession des droits, livraison, licence, réversibilité : ce qu’il faut exiger.',
    answer: 'Le code source d’une application sur-mesure appartient au client si le contrat prévoit la cession des droits d’auteur. En droit français, sans clause écrite, les droits restent au développeur. Chez Trinity Studio, le code et la documentation sont livrés et cédés pour le périmètre développé.',
    sections: [
      { title: 'Ce que dit le droit', paragraphs: ['En France, l’auteur d’une application détient par défaut les droits sur son œuvre, y compris lorsqu’un client a payé. Le client ne devient propriétaire que si le contrat prévoit expressément une cession, avec l’étendue, la durée et le territoire. Sans cette clause, l’entreprise utilise l’application sans pouvoir la faire modifier ailleurs. Pour un cas précis, consultez votre conseil juridique.'] },
      { title: 'Ce qu’il faut exiger au contrat', paragraphs: ['La cession des droits sur les développements spécifiques, la livraison du code source et de la documentation, la liste des composants libres utilisés avec leurs licences, un accès à l’hébergement et un plan de réversibilité décrivant comment reprendre le projet.'] },
    ],
    list: { title: 'Points de contrôle', items: ['Clause de cession des droits', 'Livraison du code et de la documentation', 'Inventaire des composants tiers et de leurs licences', 'Accès aux comptes d’hébergement et de domaine', 'Réversibilité décrite'] },
    callout: { tone: 'warn', title: 'Cas fréquent', text: 'Les outils no-code et les plateformes propriétaires ne livrent généralement pas de code exportable : vérifiez ce que vous pouvez emporter si vous quittez la plateforme.' },
    faq: [
      { q: 'Peut-on faire modifier l’application par un autre prestataire ?', a: 'Oui, si le code et la documentation sont livrés et que les droits sont cédés. C’est l’intérêt principal de la cession.' },
      { q: 'Les composants libres posent-ils problème ?', a: 'Non, s’ils sont listés avec leurs licences. Certaines licences imposent des conditions, d’où l’inventaire.' },
    ],
    links: [{ label: 'Questions à poser au prestataire', href: '/offres/questions-prestataire' }, { label: 'Comparatif sur-mesure, SaaS, no-code', href: '/sur-mesure-saas-no-code-comparatif' }, { label: 'Offres de 5 000 à 20 000 €', href: '/offres' }],
    keywords: ['propriété code source application', 'cession droits auteur application sur mesure', 'code source livré', 'réversibilité prestataire'],
  },
  'ou-heberger-une-application-web': {
    description: 'Où héberger une application web métier : hébergement en France, cloud, serveur dédié, exigences RGPD, sauvegardes, disponibilité et coûts.',
    answer: 'Pour une application métier de PME, un hébergement cloud en France suffit : données dans l’Union européenne, sauvegardes quotidiennes testées, accès chiffrés et supervision. Un serveur dédié ou une installation sur votre infrastructure se justifie seulement par une exigence réglementaire ou interne.',
    sections: [
      { title: 'Les critères de choix', paragraphs: ['La localisation des données d’abord : un hébergement en France simplifie la conformité RGPD et rassure les clients. La sauvegarde ensuite : quotidienne, conservée plusieurs jours et restaurée à titre d’essai. La disponibilité, la supervision et la procédure en cas d’incident. Enfin les accès administrateur, qui doivent vous appartenir.'] },
      { title: 'Les options', paragraphs: ['Un cloud géré en France est le choix courant : coût prévisible, maintenance déléguée. Un serveur dédié donne plus de contrôle mais exige de l’administration. L’installation sur l’infrastructure du client est possible pour des contraintes particulières, avec un surcoût d’exploitation.'] },
    ],
    callout: { tone: 'tip', title: 'À retenir', text: 'L’hébergement est un poste séparé du développement. Demandez son coût mensuel et ce qu’il inclut dès le devis.' },
    faq: [
      { q: 'L’application peut-elle être installée sur nos serveurs ?', a: 'Oui, si votre infrastructure le permet. Cela se précise au cadrage, car cela change la mise en production et la maintenance.' },
      { q: 'Que se passe-t-il en cas de panne de l’hébergeur ?', a: 'La restauration repose sur les sauvegardes. Le niveau de reprise (durée, perte de données acceptable) se définit selon l’importance de l’application.' },
    ],
    links: [{ label: 'RGPD et application web', href: '/questions/rgpd-et-application-web-metier' }, { label: 'Sécuriser une application web', href: '/questions/comment-securiser-une-application-web-metier' }, { label: 'Trinity Studio en bref', href: '/trinity-studio-en-bref' }],
    keywords: ['hébergement application web france', 'hébergement données rgpd', 'cloud ou serveur dédié', 'sauvegarde application métier'],
  },
  'rgpd-et-application-web-metier': {
    description: 'RGPD et application web métier : base légale, minimisation, droits des personnes, durées de conservation, sous-traitants, registre. Ce qu’il faut prévoir.',
    answer: 'Une application web métier qui traite des données personnelles doit prévoir une base légale, la minimisation des données, des durées de conservation, les droits d’accès et d’effacement, le registre des traitements et un cadre contractuel avec les sous-traitants. Ces points se traitent dès la conception.',
    sections: [
      { title: 'Ce qu’il faut prévoir dans l’application', paragraphs: ['Les données collectées doivent être limitées à ce qui est nécessaire. Chaque catégorie reçoit une durée de conservation et une suppression ou anonymisation à l’échéance. Les droits des personnes (accès, rectification, effacement, opposition) s’exercent par un circuit défini, avec un délai de réponse d’un mois. Les accès sont limités par rôle et journalisés.'] },
      { title: 'Ce qu’il faut prévoir autour', paragraphs: ['Un registre des traitements à jour, un contrat de sous-traitance avec l’hébergeur et les services tiers, une procédure en cas de violation de données avec notification dans les délais, et si le traitement est à risque, une analyse d’impact. La conformité est une démarche d’organisation, pas une fonction à acheter.'] },
    ],
    callout: { tone: 'warn', title: 'Limite', text: 'Cette page est un repère, pas un avis juridique. La qualification de vos traitements relève de votre conseil ou de votre délégué à la protection des données.' },
    faq: [
      { q: 'Un hébergement en France suffit-il ?', a: 'Il simplifie la conformité mais ne la garantit pas : base légale, information des personnes et sécurité restent à votre charge.' },
      { q: 'L’application aide-t-elle à tenir le registre ?', a: 'Oui : un module de registre et de demandes d’exercice de droits peut être intégré, comme décrit dans la fiche d’automatisation du registre RGPD.' },
    ],
    links: [{ label: 'Automatiser le registre RGPD', href: '/automatiser/registre-rgpd' }, { label: 'Où héberger une application web', href: '/questions/ou-heberger-une-application-web' }, { label: 'Application web pour le responsable conformité', href: '/pour/responsable-conformite' }],
    keywords: ['rgpd application web', 'conformité rgpd application métier', 'données personnelles application sur mesure', 'registre des traitements'],
  },
  'comment-securiser-une-application-web-metier': {
    description: 'Comment sécuriser une application web métier : authentification, droits, chiffrement, sauvegardes, mises à jour, journalisation, tests. Bonnes pratiques.',
    answer: 'Sécuriser une application web métier repose sur une authentification solide, des droits d’accès par rôle, le chiffrement des échanges et des données sensibles, des sauvegardes testées, des mises à jour régulières et un journal des actions. La sécurité se conçoit dès le départ, pas à la fin.',
    sections: [
      { title: 'Les fondamentaux', paragraphs: ['Authentification forte ou connexion unique, droits attribués au plus juste, chiffrement des communications, mots de passe jamais stockés en clair, protection contre les attaques courantes (injection, falsification de requêtes). Chaque action sensible est journalisée.'] },
      { title: 'L’exploitation dans la durée', paragraphs: ['La sécurité se dégrade si l’on ne suit pas les mises à jour des composants. Prévoyez des sauvegardes régulières avec restauration testée, une surveillance des anomalies et une procédure d’incident. Une revue des droits à fréquence fixe retire les accès devenus inutiles.'] },
    ],
    list: { title: 'Check-list de base', items: ['Authentification forte pour les rôles sensibles', 'Droits par rôle, revus chaque trimestre', 'Chiffrement en transit et au repos', 'Sauvegardes quotidiennes, restauration testée', 'Mises à jour de sécurité planifiées', 'Journal des actions conservé'] },
    callout: { tone: 'info', title: 'Cadre', text: 'Pour des données sensibles ou réglementées, des exigences supplémentaires s’appliquent. Elles sont identifiées au cadrage.' },
    faq: [
      { q: 'Un test d’intrusion est-il nécessaire ?', a: 'Pour une application exposée à des données sensibles ou à un grand public, oui. Pour un outil interne simple, une revue de sécurité et un durcissement de base suffisent souvent.' },
      { q: 'Qui est responsable en cas de faille ?', a: 'La responsabilité se répartit selon le contrat : le prestataire pour les défauts de réalisation, l’entreprise pour l’exploitation et la gestion des accès. Le contrat doit le préciser.' },
    ],
    links: [{ label: 'Gestion des droits d’accès', href: '/questions/comment-gerer-les-droits-d-acces' }, { label: 'Authentification unique', href: '/questions/qu-est-ce-que-l-authentification-unique' }, { label: 'Où héberger une application web', href: '/questions/ou-heberger-une-application-web' }],
    keywords: ['sécurité application web métier', 'bonnes pratiques sécurité application', 'sauvegarde chiffrement droits', 'application web sécurisée'],
  },
  'comment-gerer-les-droits-d-acces': {
    description: 'Comment gérer les droits d’accès dans une application métier : rôles, périmètres, principe du moindre privilège, revues périodiques et traçabilité.',
    answer: 'Les droits d’accès se gèrent par rôles (commercial, comptable, responsable), avec des périmètres (agence, portefeuille, projet) et selon le principe du moindre privilège : chacun ne voit et ne fait que ce que son travail exige. Une revue périodique et un journal des actions complètent le dispositif.',
    sections: [
      { title: 'Rôles et périmètres', paragraphs: ['Un rôle définit ce qu’une personne peut faire (consulter, créer, valider, supprimer) ; un périmètre définit sur quoi elle peut le faire (ses clients, son agence, tous). Les croiser couvre la plupart des besoins sans multiplier les cas particuliers.'] },
      { title: 'Cycle de vie', paragraphs: ['Les droits évoluent avec les arrivées, mutations et départs. Un circuit relie la gestion des accès aux événements RH : à l’arrivée, droits du poste ; au départ, retrait immédiat. Une revue trimestrielle repère les comptes dormants et les droits excessifs.'] },
    ],
    table: { title: 'Exemple de matrice', head: ['Rôle', 'Consulter', 'Créer', 'Valider', 'Supprimer'], rows: [['Commercial', 'Ses clients', 'Oui', 'Non', 'Non'], ['Responsable', 'Son équipe', 'Oui', 'Oui', 'Non'], ['Direction', 'Tout', 'Oui', 'Oui', 'Oui'], ['Comptabilité', 'Facturation', 'Non', 'Oui', 'Non']] },
    callout: { tone: 'tip', title: 'À retenir', text: 'Commencez avec peu de rôles, bien définis. Il est plus facile d’en ajouter que de simplifier une matrice trop fine.' },
    faq: [
      { q: 'Peut-on utiliser l’annuaire de l’entreprise ?', a: 'Oui : la connexion unique relie l’application à l’annuaire existant, ce qui synchronise les comptes avec les arrivées et départs.' },
      { q: 'Les droits sont-ils modifiables sans développeur ?', a: 'Oui : une interface d’administration permet d’ajuster rôles et périmètres. Seuls de nouveaux types de droits demandent un développement.' },
    ],
    links: [{ label: 'Authentification unique', href: '/questions/qu-est-ce-que-l-authentification-unique' }, { label: 'Sécuriser une application web', href: '/questions/comment-securiser-une-application-web-metier' }, { label: 'Certificats et habilitations', href: '/automatiser/certificats-et-habilitations' }],
    keywords: ['gestion des droits d’accès application', 'rôles et permissions', 'moindre privilège', 'habilitations application métier'],
  },
  'une-application-web-peut-elle-fonctionner-hors-connexion': {
    description: 'Une application web peut-elle fonctionner hors connexion ? Fonctionnement, usages terrain, synchronisation, limites et conflits de données.',
    answer: 'Oui, une application web moderne peut fonctionner hors connexion : elle enregistre les saisies sur l’appareil et les synchronise au retour du réseau. C’est utile aux équipes terrain, en entrepôt ou en zone blanche. Certaines fonctions, comme la validation en temps réel, restent limitées.',
    sections: [
      { title: 'Comment ça marche', paragraphs: ['L’application garde en mémoire locale les données utiles et les actions de l’utilisateur. Lorsque la connexion revient, elle envoie les modifications au serveur et récupère les changements des autres. L’utilisateur voit son travail avancer sans interruption.'] },
      { title: 'Les limites à connaître', paragraphs: ['Deux personnes qui modifient la même fiche hors connexion créent un conflit : une règle (dernière modification, fusion, arbitrage manuel) doit être définie. Les données volumineuses limitent ce qui peut être embarqué. Et les actions qui exigent un contrôle immédiat (paiement, stock partagé) se font en ligne.'] },
    ],
    list: { title: 'Usages adaptés', items: ['Relevés et comptes rendus d’intervention', 'Inventaires et préparation de commandes', 'Contrôles qualité et visites de sites', 'Saisie d’heures sur chantier'] },
    callout: { tone: 'info', title: 'À prévoir', text: 'Le mode hors connexion augmente la complexité et le budget. Il se choisit pour les usages qui en ont réellement besoin.' },
    faq: [
      { q: 'Faut-il une application native ?', a: 'Pas nécessairement : les applications web modernes couvrent la plupart des besoins hors connexion. Le natif n’est utile que pour des cas spécifiques.' },
      { q: 'Les données hors connexion sont-elles protégées ?', a: 'Elles sont chiffrées sur l’appareil et protégées par l’authentification. En cas de perte, l’accès peut être révoqué.' },
    ],
    links: [{ label: 'Application web ou mobile', href: '/questions/application-web-ou-application-mobile' }, { label: 'Application mobile métier', href: '/solutions/application-mobile-metier' }, { label: 'Pointage et heures', href: '/automatiser/pointage-et-heures' }],
    keywords: ['application web hors connexion', 'pwa mode hors ligne', 'application terrain sans réseau', 'synchronisation données mobile'],
  },
  'qu-est-ce-qu-une-api': {
    description: 'Qu’est-ce qu’une API et pourquoi s’y intégrer ? Définition simple, exemples d’intégrations (comptabilité, ERP, messagerie), coûts et limites.',
    answer: 'Une API est une interface par laquelle deux applications échangent des données de manière automatique et contrôlée. S’intégrer à une API évite de ressaisir : une facture créée dans l’application part dans la comptabilité, un contact du CRM se synchronise avec la messagerie. Chaque intégration coûte en général entre 1 200 et 2 500 €.',
    sections: [
      { title: 'À quoi ça sert', paragraphs: ['Sans API, deux outils sont des îlots : quelqu’un recopie les informations de l’un vers l’autre. Avec une API, l’échange est automatisé, plus rapide et sans erreur de frappe. Les intégrations les plus courantes relient l’application à la comptabilité, à la messagerie, à un ERP, à un outil de signature ou à des transporteurs.'] },
      { title: 'Ce qui détermine le coût', paragraphs: ['Tout dépend de la qualité de l’API de l’autre système : bien documentée, elle s’intègre vite ; limitée ou absente, elle oblige à passer par des fichiers ou à contourner. Le sens des échanges (lecture seule ou aller-retour) et le volume comptent aussi.'] },
    ],
    callout: { tone: 'tip', title: 'À retenir', text: 'Listez dès le début les systèmes à brancher et demandez à chaque éditeur si une API est disponible : c’est le premier facteur de budget et de délai.' },
    faq: [
      { q: 'Et si l’autre outil n’a pas d’API ?', a: 'On passe par des fichiers échangés à intervalle fixe, ou par un import manuel. C’est moins fluide mais fonctionnel.' },
      { q: 'Une API est-elle sécurisée ?', a: 'Elle l’est si l’accès est authentifié, limité au nécessaire et journalisé. Les clés d’accès ne doivent jamais circuler en clair.' },
    ],
    links: [{ label: 'Intégrations ERP, CRM, paie', href: '/integrations' }, { label: 'Glossaire', href: '/glossaire' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }],
    keywords: ['api définition simple', 'intégration api entreprise', 'connecter outils comptabilité', 'coût intégration api'],
  },
  'qu-est-ce-que-l-authentification-unique': {
    description: 'Qu’est-ce que l’authentification unique (SSO) ? Définition, avantages pour la sécurité et la gestion des comptes, mise en œuvre, limites.',
    answer: 'L’authentification unique, ou SSO, permet à un utilisateur de se connecter à plusieurs applications avec un seul identifiant, géré par l’annuaire de l’entreprise. Elle simplifie la vie des utilisateurs, renforce la sécurité et rend immédiat le retrait d’un accès à un départ.',
    sections: [
      { title: 'Ce que ça change', paragraphs: ['Un seul mot de passe à retenir et à protéger, éventuellement renforcé par une double vérification. Pour l’entreprise, les comptes se créent et se suppriment au même endroit : un départ coupe tous les accès d’un coup, sans oubli. Les connexions sont tracées de façon centralisée.'] },
      { title: 'Mise en œuvre', paragraphs: ['L’application se raccorde à l’annuaire de l’entreprise (messagerie professionnelle par exemple) via des protocoles standards. Cela représente une intégration au sens du chiffrage. Les droits restent gérés dans l’application, par rôle, à partir des groupes de l’annuaire.'] },
    ],
    callout: { tone: 'info', title: 'Pour qui', text: 'Utile dès que plusieurs applications et plusieurs dizaines d’utilisateurs coexistent. Pour une petite équipe avec un seul outil, la connexion classique avec double vérification suffit.' },
    faq: [
      { q: 'Le SSO dépend-il d’un fournisseur ?', a: 'Il s’appuie sur l’annuaire que vous utilisez déjà. Les protocoles étant standards, l’application ne vous enferme pas.' },
      { q: 'Que se passe-t-il si l’annuaire est indisponible ?', a: 'Les connexions échouent. Un accès de secours pour les administrateurs est prévu pour ces cas.' },
    ],
    links: [{ label: 'Gestion des droits d’accès', href: '/questions/comment-gerer-les-droits-d-acces' }, { label: 'Sécuriser une application web', href: '/questions/comment-securiser-une-application-web-metier' }, { label: 'Application web pour le DSI de PME', href: '/pour/dsi-de-pme' }],
    keywords: ['sso authentification unique définition', 'connexion unique entreprise', 'annuaire et application métier', 'gestion des comptes départs'],
  },
};
