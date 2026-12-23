import type { QuestionData } from '../questions';

const EST = { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' };

export const Q_DEFINITIONS: Record<string, QuestionData> = {
  'difference-entre-crm-et-erp': {
    description: 'Quelle différence entre un CRM et un ERP ? Rôle, utilisateurs, données, exemples d’usage et cas où l’on a besoin des deux ou d’un seul des deux.',
    answer: 'Un CRM gère la relation commerciale : contacts, opportunités, devis, suivi des clients. Un ERP gère le fonctionnement interne : achats, stock, production, comptabilité, facturation. Le CRM s’adresse surtout aux commerciaux, l’ERP à toute l’entreprise. Beaucoup de PME n’ont besoin que de l’un des deux, ou d’un outil léger qui mêle les deux.',
    sections: [
      { title: 'Deux logiques différentes', paragraphs: ['Le CRM part du client : qui est-il, où en est la discussion, que lui a-t-on proposé, quand le relancer. L’ERP part de l’activité : que vend-on, que doit-on acheter, que contient le stock, que doit-on facturer.', 'Le point de contact entre les deux est la commande : le CRM la prépare (devis accepté), l’ERP l’exécute (préparation, livraison, facture).'] },
      { title: 'Lequel choisir en premier ?', paragraphs: ['Si l’urgence est de ne plus perdre d’affaires ni d’oublier des relances, commencez par le suivi commercial. Si l’urgence est de maîtriser stock, achats et facturation, commencez par la gestion interne. Beaucoup de PME gagnent à démarrer par le module qui supprime le plus de ressaisie et à ajouter l’autre ensuite.'] },
    ],
    table: { title: 'Repères', head: ['Critère', 'CRM', 'ERP'], rows: [['Question centrale', 'Où en est mon client ?', 'Où en est mon activité ?'], ['Utilisateurs', 'Équipe commerciale, direction', 'Toute l’entreprise'], ['Données', 'Contacts, affaires, devis', 'Stocks, achats, factures, production'], ['Mise en place', 'Rapide', 'Plus longue, plus structurante']] },
    callout: { tone: 'tip', title: 'La troisième voie', text: 'Une application web sur-mesure peut ne couvrir que les modules utiles des deux : suivi des affaires, devis, commandes et facturation, reliés à votre comptabilité.' },
    faq: [
      { q: 'Faut-il un ERP pour avoir un CRM ?', a: 'Non. Les deux peuvent fonctionner séparément, mais ils gagnent à échanger leurs données (clients, commandes, factures).' },
      { q: 'Un ERP léger remplace-t-il un CRM ?', a: 'Pas toujours : le suivi commercial (relances, étapes, probabilités) est un besoin à part que l’on peut ajouter en module.' },
    ],
    links: [{ label: 'CRM sur-mesure ou CRM du marché', href: '/comparer/crm-sur-mesure-ou-crm-du-marche' }, { label: 'Qu’est-ce qu’un ERP léger sur-mesure ?', href: '/questions/qu-est-ce-qu-un-erp-leger-sur-mesure' }, EST],
    keywords: ['différence crm erp', 'crm ou erp', 'crm vs erp pme', 'quelle différence entre crm et erp'],
  },
  'qu-est-ce-qu-un-back-office': {
    description: 'Qu’est-ce qu’un back-office ? Définition, fonctions (gestion, validation, suivi), différence avec le front-office, exemples et intérêt d’un back-office sur-mesure.',
    answer: 'Le back-office est la partie interne d’une application ou d’une activité : celle que voient les équipes, pas les clients. On y gère les commandes, les clients, les stocks, les validations et les statistiques. Le front-office est ce que voit le client : site, portail, formulaires.',
    sections: [
      { title: 'À quoi ressemble un back-office', paragraphs: ['Un tableau de bord, des listes de dossiers filtrables, des fiches à modifier, des validations à donner, des exports. Il est conçu pour la vitesse de traitement, pas pour la séduction.', 'Dans une entreprise qui vend en ligne, le back-office reçoit les commandes, déclenche la préparation et l’envoi, et suit les retours.'] },
      { title: 'Pourquoi le faire sur mesure', paragraphs: ['Les back-offices génériques imposent leur organisation de l’écran. Un back-office sur-mesure reprend vos étapes réelles, vos statuts et vos règles, ce qui réduit les clics et les erreurs.'] },
    ],
    callout: { tone: 'info', title: 'Back-office et front-office', text: 'Les deux partagent les mêmes données. Un client qui passe commande sur un portail (front-office) déclenche automatiquement un dossier visible dans le back-office.' },
    faq: [
      { q: 'Un back-office est-il accessible à tout le monde ?', a: 'Non : l’accès est réservé aux collaborateurs, avec des droits différents selon les rôles.' },
      { q: 'Peut-on construire un back-office seul, sans portail ?', a: 'Oui, et c’est souvent le meilleur début : on outille d’abord les équipes, puis on ouvre un espace aux clients.' },
    ],
    links: [{ label: 'Application métier sur-mesure', href: '/solutions/application-metier' }, { label: 'Qu’est-ce qu’un portail client B2B ?', href: '/questions/qu-est-ce-qu-un-portail-client-b2b' }, EST],
    keywords: ['back office définition', 'back office c’est quoi', 'back-office sur mesure', 'différence front office back office'],
  },
  'qu-est-ce-qu-un-workflow': {
    description: 'Qu’est-ce qu’un workflow ? Définition, exemples de circuits de validation et d’étapes, différence avec l’automatisation et intérêt pour une PME.',
    answer: 'Un workflow est la suite d’étapes qu’un dossier suit du début à la fin : demande, validation, traitement, archivage. Dans un outil, il définit qui fait quoi, dans quel ordre, avec quels délais. Il rend le circuit visible et évite que les dossiers dorment dans une boîte e-mail.',
    sections: [
      { title: 'Un exemple concret', paragraphs: ['Une demande d’achat : le salarié la saisit, son responsable la valide, la comptabilité contrôle le budget, l’achat est passé, la facture reçue est rapprochée. À chaque étape, une personne est désignée, un délai existe, et l’historique est conservé.'] },
      { title: 'Workflow et automatisation', paragraphs: ['Le workflow organise le circuit. L’automatisation supprime les tâches manuelles à l’intérieur : relance si pas de réponse, génération du document, envoi au bon destinataire. Les deux se combinent.'] },
    ],
    callout: { tone: 'tip', title: 'Commencez par un circuit', text: 'Choisissez le circuit qui bloque le plus souvent (congés, achats, validation de devis), cartographiez-le sur papier, puis outillez-le.' },
    faq: [
      { q: 'Faut-il tout formaliser pour utiliser un workflow ?', a: 'Non : un workflow simple (demande, validation, traitement) suffit au départ. On l’enrichit selon les besoins.' },
      { q: 'Que se passe-t-il quand le validateur est absent ?', a: 'Un bon workflow prévoit un suppléant et une relance automatique.' },
    ],
    links: [{ label: 'Outil d’automatisation des process métier', href: '/solutions/outil-automatisation-metier' }, { label: 'Automatiser la validation des achats', href: '/automatiser/validation-des-achats' }, { label: 'Automatiser les demandes de congés', href: '/automatiser/demandes-de-conges' }],
    keywords: ['workflow définition', 'workflow entreprise exemple', 'circuit de validation', 'digitaliser un circuit de validation'],
  },
  'qu-est-ce-que-le-low-code': {
    description: 'Qu’est-ce que le low-code ? Définition, différence avec le no-code et le développement sur-mesure, avantages, limites et cas d’usage en entreprise.',
    answer: 'Le low-code est une manière de créer des applications en assemblant des briques visuelles et en écrivant un peu de code là où c’est nécessaire. Il va plus vite que le développement classique, mais dépend de la plateforme utilisée. Il convient aux besoins simples ou aux prototypes.',
    sections: [
      { title: 'Ce qu’il apporte', paragraphs: ['Un démarrage rapide, des formulaires et tableaux prêts à l’emploi, des connecteurs standards. Pour un besoin interne simple, c’est efficace et peu coûteux.'] },
      { title: 'Ses limites', paragraphs: ['La plateforme impose ses règles : performances, droits fins, interface, coût par utilisateur. Quand l’outil devient central, ces contraintes pèsent, et migrer hors de la plateforme implique souvent de tout reconstruire.'] },
    ],
    table: { title: 'Positionnement', head: ['Approche', 'Vitesse', 'Liberté', 'Dépendance'], rows: [['No-code', 'Très rapide', 'Faible', 'Forte à la plateforme'], ['Low-code', 'Rapide', 'Moyenne', 'Moyenne à forte'], ['Sur-mesure', 'Quelques semaines', 'Totale', 'Faible, code livré']] },
    callout: { tone: 'info', title: 'Quand l’utiliser', text: 'Pour valider une idée ou un petit flux interne. Quand l’outil devient critique pour l’activité, mieux vaut prévoir une version dont vous possédez le code.' },
    faq: [
      { q: 'Le low-code est-il moins cher ?', a: 'Au départ souvent oui ; sur plusieurs années, les abonnements par utilisateur peuvent dépasser le budget d’une application sur-mesure.' },
      { q: 'Peut-on migrer du low-code vers le sur-mesure ?', a: 'Oui, mais cela revient en général à reconstruire. Les données et les processus validés servent de cahier des charges.' },
    ],
    links: [{ label: 'No-code et ses limites', href: '/questions/qu-est-ce-que-le-no-code-et-ses-limites' }, { label: 'Sur-mesure, SaaS, no-code : comparatif', href: '/sur-mesure-saas-no-code-comparatif' }, EST],
    keywords: ['low code définition', 'low code ou no code', 'low code entreprise', 'low code vs sur mesure'],
  },
  'qu-est-ce-qu-un-saas': {
    description: 'Qu’est-ce qu’un SaaS ? Définition, fonctionnement par abonnement, avantages et limites pour une entreprise, et alternatives (sur-mesure, no-code).',
    answer: 'Un SaaS (Software as a Service) est un service accessible par abonnement via un navigateur : l’éditeur héberge, met à jour et maintient l’outil, que plusieurs entreprises partagent. C’est rapide à adopter, mais l’outil reste standard et vous dépendez de l’éditeur pour les évolutions et les prix.',
    sections: [
      { title: 'Ce qu’il apporte', paragraphs: ['Aucune installation, une mise en route immédiate, des mises à jour incluses, un coût mensuel prévisible. Pour les besoins courants (messagerie, comptabilité, paie), c’est souvent le bon choix.'] },
      { title: 'Ses limites', paragraphs: ['Le coût suit le nombre d’utilisateurs, donc il croît avec l’équipe. L’adaptation à votre processus reste limitée au paramétrage. Vos données sont chez l’éditeur, avec des conditions de sortie variables.'] },
    ],
    callout: { tone: 'tip', title: 'Calculer sur plusieurs années', text: 'Comparez le total des abonnements sur trois à cinq ans au budget d’un projet sur-mesure avec le calculateur dédié.' },
    faq: [
      { q: 'Un SaaS peut-il être personnalisé ?', a: 'Dans les limites de ses réglages et de ses options. Au-delà, il faut des développements spécifiques qui dépendent de l’éditeur.' },
      { q: 'Que deviennent mes données si je résilie ?', a: 'Cela dépend du contrat : vérifiez le format et le délai d’export avant de vous engager.' },
    ],
    links: [{ label: 'Calculateur sur-mesure ou SaaS', href: '/sur-mesure-ou-saas' }, { label: 'Quand choisir le sur-mesure plutôt qu’un SaaS', href: '/questions/quand-choisir-le-sur-mesure-plutot-qu-un-saas' }, { label: 'Abonnements cumulés : les remplacer', href: '/remplacer/abonnements-saas-cumules' }],
    keywords: ['saas définition', 'c’est quoi un saas', 'saas avantages inconvénients', 'saas ou sur mesure'],
  },
  'qu-est-ce-qu-une-application-metier': {
    description: 'Qu’est-ce qu’une application métier ? Définition, exemples par secteur, différence avec un outil généraliste et budget d’une application métier sur-mesure.',
    answer: 'Une application métier est un outil conçu pour les processus propres à une activité : planifier des interventions, suivre des chantiers, gérer des dossiers clients, tracer des lots. Elle reprend le vocabulaire et les étapes du métier, là où un outil généraliste impose les siens.',
    sections: [
      { title: 'Des exemples', paragraphs: ['Planning et comptes rendus d’intervention pour un artisan, suivi de dossiers pour un cabinet, gestion des tournées pour un transporteur, traçabilité des lots pour une production. Chacune manipule des objets propres à son secteur.'] },
      { title: 'Pourquoi une application dédiée', paragraphs: ['Parce qu’elle supprime les contournements (fichiers, notes, doubles saisies) et qu’elle met les bonnes informations au bon moment devant la bonne personne.'] },
    ],
    callout: { tone: 'info', title: 'Budget', text: 'Un premier périmètre d’application métier se situe généralement entre 5 000 et 20 000 €, selon le nombre de modules et d’intégrations.' },
    faq: [
      { q: 'Une application métier peut-elle évoluer ?', a: 'Oui : on livre par lots et on ajoute des modules au fil des besoins.' },
      { q: 'Existe-t-il des applications métier toutes faites ?', a: 'Oui pour certains secteurs. Elles conviennent si vos processus sont standards ; sinon le sur-mesure réduit les contournements.' },
    ],
    links: [{ label: 'Application métier sur-mesure', href: '/solutions/application-metier' }, { label: 'Applications web par métier', href: '/metiers' }, EST],
    keywords: ['application métier définition', 'application métier sur mesure', 'créer une application métier'],
  },
  'qu-est-ce-qu-un-tableau-de-bord': {
    description: 'Qu’est-ce qu’un tableau de bord d’entreprise ? Définition, indicateurs utiles, différence avec un reporting, et comment éviter les tableaux illisibles.',
    answer: 'Un tableau de bord réunit sur un écran les quelques indicateurs qui permettent de piloter : chiffre d’affaires, marge, trésorerie, délais, retards. Il est alimenté automatiquement et lisible en un coup d’œil. Un bon tableau de bord guide des décisions ; il ne montre pas tout ce qui existe.',
    sections: [
      { title: 'Les indicateurs qui comptent', paragraphs: ['Choisissez cinq à dix indicateurs liés à des décisions : relancer, recruter, acheter, ajuster un prix. Chaque indicateur doit avoir un responsable, une source et un seuil d’alerte.'] },
      { title: 'Tableau de bord ou reporting ?', paragraphs: ['Le tableau de bord se consulte au quotidien et signale ce qui sort de la norme. Le reporting est un compte rendu périodique plus détaillé. Les deux utilisent les mêmes données.'] },
    ],
    callout: { tone: 'tip', title: 'Erreur fréquente', text: 'Multiplier les graphiques. Un tableau de bord que personne ne lit n’a pas d’effet ; mieux vaut peu d’indicateurs, mais utilisés.' },
    faq: [
      { q: 'D’où viennent les données ?', a: 'De vos outils de gestion, de la comptabilité ou de fichiers. L’enjeu est de les relier pour qu’elles se mettent à jour seules.' },
      { q: 'Un tableau de bord peut-il alerter ?', a: 'Oui : un seuil franchi (retard, marge basse) peut déclencher un message au responsable.' },
    ],
    links: [{ label: 'Dashboard et business intelligence', href: '/solutions/dashboard-bi' }, { label: 'Automatiser le tableau de bord de direction', href: '/automatiser/tableau-de-bord-direction' }, { label: 'Application web pour le directeur général', href: '/pour/directeur-general-de-pme' }],
    keywords: ['tableau de bord entreprise', 'tableau de bord définition', 'indicateurs de pilotage pme', 'dashboard sur mesure'],
  },
  'qu-est-ce-qu-un-extranet': {
    description: 'Qu’est-ce qu’un extranet ? Définition, différence avec un intranet et un portail client, usages avec partenaires et revendeurs, et budget.',
    answer: 'Un extranet est un espace en ligne sécurisé ouvert à des partenaires extérieurs : revendeurs, sous-traitants, fournisseurs, clients. Contrairement à l’intranet réservé aux salariés, il donne un accès limité et ciblé à certaines informations : documents, commandes, tarifs, suivi.',
    sections: [
      { title: 'Intranet, extranet, portail client', paragraphs: ['L’intranet sert les salariés. L’extranet sert des partenaires professionnels. Le portail client est un extranet dédié aux clients. Les trois reposent sur les mêmes briques : comptes, droits, documents, demandes.'] },
      { title: 'À quoi il sert', paragraphs: ['Partager des tarifs et catalogues à jour avec des revendeurs, recueillir les pièces d’un sous-traitant, suivre les commandes d’un fournisseur. Il remplace les envois d’e-mails et de fichiers dont on perd la dernière version.'] },
    ],
    callout: { tone: 'info', title: 'Budget', text: 'Un extranet partenaires se chiffre généralement entre 8 000 et 18 000 € selon les droits, les documents et les intégrations.' },
    faq: [
      { q: 'Un extranet est-il sécurisé ?', a: 'Oui s’il est conçu avec des comptes nominatifs, des droits par partenaire et une journalisation des accès.' },
      { q: 'Peut-on limiter ce que voit chaque partenaire ?', a: 'Oui, c’est même son rôle : chaque partenaire ne voit que ses informations.' },
    ],
    links: [{ label: 'Extranet partenaires et revendeurs', href: '/solutions/extranet-partenaires' }, { label: 'Qu’est-ce qu’un intranet ?', href: '/questions/qu-est-ce-qu-un-intranet' }, { label: 'Qu’est-ce qu’un portail client B2B ?', href: '/questions/qu-est-ce-qu-un-portail-client-b2b' }],
    keywords: ['extranet définition', 'extranet entreprise', 'extranet partenaires', 'différence intranet extranet'],
  },
  'qu-est-ce-qu-une-marketplace': {
    description: 'Qu’est-ce qu’une marketplace ? Définition, modèles de revenus, fonctions indispensables et budget d’une place de marché sur-mesure.',
    answer: 'Une marketplace est une plateforme qui met en relation des vendeurs et des acheteurs, et prélève une commission ou un abonnement. Elle gère les comptes, les offres, le paiement et la confiance. Sa difficulté n’est pas technique mais d’attirer assez de vendeurs et d’acheteurs.',
    sections: [
      { title: 'Les briques nécessaires', paragraphs: ['Comptes vendeurs et acheteurs, catalogue, recherche, messagerie, paiement avec répartition, avis, back-office de modération. Chaque brique peut être minimale au démarrage.'] },
      { title: 'Le vrai défi', paragraphs: ['Il faut offrir un avantage clair aux deux côtés. Commencez sur un créneau précis (une ville, un métier, un type de produit) plutôt que de viser tout le monde.'] },
    ],
    callout: { tone: 'warn', title: 'Avant de construire', text: 'Validez la demande avec une version minimale, voire manuelle. Construire toute la plateforme avant d’avoir des utilisateurs est le risque principal.' },
    faq: [
      { q: 'Comment une marketplace gagne-t-elle de l’argent ?', a: 'Par une commission sur les transactions, un abonnement des vendeurs, ou la mise en avant payante.' },
      { q: 'Combien de temps pour une version minimale ?', a: 'Quelques semaines pour un périmètre limité, avec des lots ajoutés ensuite.' },
    ],
    links: [{ label: 'Place de marché sur-mesure', href: '/solutions/marketplace-sur-mesure' }, { label: 'Qu’est-ce qu’un MVP ?', href: '/questions/qu-est-ce-qu-un-mvp' }, EST],
    keywords: ['marketplace définition', 'créer une marketplace', 'place de marché sur mesure', 'marketplace prix'],
  },
  'qu-est-ce-qu-un-cpq': {
    description: 'Qu’est-ce qu’un CPQ (configurateur de produit et de devis) ? Définition, usages, gains pour les commerciaux et budget d’un configurateur sur-mesure.',
    answer: 'Un CPQ (Configure, Price, Quote) est un outil qui permet de configurer un produit ou un service complexe, de calculer le prix selon vos règles et de produire le devis. Il évite les erreurs de chiffrage, accélère la réponse au client et garantit que ce qui est vendu est faisable.',
    sections: [
      { title: 'Quand il devient utile', paragraphs: ['Quand les devis dépendent de nombreuses options, de remises ou de contraintes techniques, et que chaque devis demande un échange avec un expert. Le CPQ encode ces règles une fois et les applique à chaque devis.'] },
      { title: 'Ce qu’il change', paragraphs: ['Les commerciaux répondent plus vite et sans erreur, les experts se concentrent sur les cas complexes, la marge est protégée par des règles de remise.'] },
    ],
    callout: { tone: 'info', title: 'Budget', text: 'Un configurateur sur-mesure se situe généralement entre 8 000 et 20 000 € selon le nombre de règles et l’intégration avec le catalogue et le CRM.' },
    faq: [
      { q: 'Faut-il un catalogue structuré ?', a: 'Oui : le travail le plus important est de formaliser les options, dépendances et prix.' },
      { q: 'Le CPQ génère-t-il le devis en PDF ?', a: 'Oui, avec vos modèles et vos conditions, puis il l’envoie pour signature.' },
    ],
    links: [{ label: 'Configurateur produit et devis sur-mesure', href: '/solutions/configurateur-cpq' }, { label: 'Automatiser la génération de devis', href: '/automatiser/generation-de-devis' }, EST],
    keywords: ['cpq définition', 'configurateur de devis', 'configure price quote', 'configurateur produit sur mesure'],
  },
  'qu-est-ce-qu-un-sla': {
    description: 'Qu’est-ce qu’un SLA ? Définition, engagements typiques (disponibilité, délai de correction), pénalités et ce qu’un prestataire peut raisonnablement promettre.',
    answer: 'Un SLA (accord de niveau de service) est l’engagement écrit d’un prestataire sur la qualité du service : disponibilité, délai de prise en charge, délai de correction, horaires de support. Il précise ce qui est mesuré, comment, et ce qui se passe en cas de non-respect.',
    sections: [
      { title: 'Ce qu’il contient', paragraphs: ['Les horaires de support, les niveaux de gravité des incidents, un délai de prise en charge et un délai de rétablissement par niveau, une disponibilité visée, la méthode de mesure et les éventuelles compensations.'] },
      { title: 'Ce qu’il faut vérifier', paragraphs: ['Que les engagements soient mesurables et adaptés à l’enjeu. Un outil d’appoint n’a pas besoin du même niveau qu’un outil qui bloque la facturation en cas de panne.'] },
    ],
    callout: { tone: 'tip', title: 'Dimensionnez-le', text: 'Plus l’engagement est fort, plus il coûte. Demandez ce que vous perdriez par heure d’indisponibilité, puis choisissez le niveau en conséquence.' },
    faq: [
      { q: 'Un SLA est-il obligatoire ?', a: 'Non, mais il est utile dès que l’outil est critique pour l’activité. La maintenance facultative de 14 à 20 % par an peut le prévoir.' },
      { q: 'Peut-on exiger 100 % de disponibilité ?', a: 'Non : aucun service ne peut le garantir. Une disponibilité visée et des délais de correction sont plus réalistes.' },
    ],
    links: [{ label: 'Combien coûte la maintenance d’une application web ?', href: '/questions/combien-coute-la-maintenance-d-une-application-web' }, { label: 'Comment sécuriser une application web métier', href: '/questions/comment-securiser-une-application-web-metier' }, EST],
    keywords: ['sla définition', 'sla maintenance application', 'accord de niveau de service', 'engagement de service prestataire'],
  },
  'qu-est-ce-que-le-tco': {
    description: 'Qu’est-ce que le TCO (coût total de possession) ? Définition, postes à compter pour une application web et exemple de comparaison sur cinq ans.',
    answer: 'Le TCO (coût total de possession) additionne tout ce qu’un outil coûte sur sa durée de vie : achat ou développement, abonnements, intégrations, formation, maintenance, évolutions et temps perdu. Il permet de comparer honnêtement un abonnement mensuel et un projet payé une fois.',
    sections: [
      { title: 'Les postes à compter', paragraphs: ['Pour un abonnement : prix par utilisateur multiplié par le nombre de postes et les années, options, intégrations, coût de sortie. Pour du sur-mesure : budget initial, maintenance annuelle facultative, hébergement, évolutions.'] },
      { title: 'Le piège du court terme', paragraphs: ['Un abonnement paraît moins cher la première année et plus cher à la cinquième quand l’équipe grandit. À l’inverse, le sur-mesure demande un budget initial mais n’augmente pas avec le nombre d’utilisateurs.'] },
    ],
    callout: { tone: 'tip', title: 'Faites le calcul', text: 'Le calculateur sur-mesure ou SaaS compare le coût total sur trois à cinq ans à partir de vos propres chiffres.' },
    faq: [
      { q: 'Faut-il compter le temps des équipes ?', a: 'Oui : le temps de ressaisie ou de contournement est un coût réel, souvent le plus gros.' },
      { q: 'Sur quelle durée calculer ?', a: 'Trois à cinq ans est une durée courante pour comparer des outils métier.' },
    ],
    links: [{ label: 'Sur-mesure ou SaaS : calculateur', href: '/sur-mesure-ou-saas' }, { label: 'Calculateur du coût de la ressaisie', href: '/calculateur-cout-ressaisie' }, { label: 'Comment mesurer le retour sur investissement', href: '/questions/comment-mesurer-le-retour-sur-investissement' }],
    keywords: ['tco définition', 'coût total de possession', 'tco saas sur mesure', 'comparer le coût d’un outil'],
  },
  'qu-est-ce-que-la-rpa': {
    description: 'Qu’est-ce que la RPA (automatisation robotisée des processus) ? Définition, différence avec une application sur-mesure, limites et cas d’usage en PME.',
    answer: 'La RPA fait imiter par un robot les gestes d’une personne sur des écrans existants : copier, coller, cliquer, saisir. Elle dépanne quand un outil ne peut pas être modifié, mais reste fragile si l’écran change. Une application sur-mesure traite le processus à la source, ce qui est plus robuste.',
    sections: [
      { title: 'Quand elle a du sens', paragraphs: ['Pour relier un vieil outil fermé à un autre sans passer par une interface de programmation, ou pour des volumes importants de tâches répétitives sur des écrans stables.'] },
      { title: 'Ses limites', paragraphs: ['Le robot casse si l’écran change, demande de la supervision et enferme dans un empilement d’outils. Quand il est possible de modifier ou de remplacer l’outil, relier les systèmes par leurs interfaces est plus solide.'] },
    ],
    callout: { tone: 'info', title: 'Alternative', text: 'Pour une PME, une application web reliée par connecteurs à vos outils est souvent plus simple à maintenir qu’un robot qui reproduit des clics.' },
    faq: [
      { q: 'La RPA remplace-t-elle un développement ?', a: 'Elle le contourne. C’est une solution d’appoint, pas une base solide pour un processus central.' },
      { q: 'Quels processus sont de bons candidats ?', a: 'Les tâches répétitives, à règles claires, sur des écrans stables et en grand volume.' },
    ],
    links: [{ label: 'Outil d’automatisation des process métier', href: '/solutions/outil-automatisation-metier' }, { label: 'Automatiser une tâche de gestion', href: '/automatiser' }, { label: 'Remplacer les automatisations bricolées', href: '/remplacer/zapier-et-make' }],
    keywords: ['rpa définition', 'rpa pme', 'automatisation robotisée des processus'],
  },
  'qu-est-ce-qu-un-systeme-d-information': {
    description: 'Qu’est-ce qu’un système d’information ? Définition, composantes, cartographie simple et signes d’un système d’information qui freine l’entreprise.',
    answer: 'Le système d’information d’une entreprise est l’ensemble de ses outils, données et circuits qui servent à vendre, produire, facturer et piloter. Il comprend la comptabilité, la gestion commerciale, les fichiers, la messagerie. Il est bon quand l’information circule sans ressaisie ; il est freinant quand elle se recopie à la main.',
    sections: [
      { title: 'Le cartographier simplement', paragraphs: ['Listez vos outils, ce qu’ils contiennent, qui les utilise et ce qu’ils échangent entre eux. Les flèches manuelles (copier-coller, export, ressaisie) sont les points faibles à traiter en premier.'] },
      { title: 'Les signes d’un système qui freine', paragraphs: ['Les mêmes données saisies à plusieurs endroits, des chiffres qui diffèrent selon la source, des fichiers de contournement, des personnes irremplaçables, des abonnements qui se chevauchent.'] },
    ],
    callout: { tone: 'tip', title: 'Faites l’inventaire', text: 'L’audit gratuit de dépendance à Excel est un bon point de départ pour repérer les flux manuels les plus coûteux.' },
    faq: [
      { q: 'Faut-il tout refaire ?', a: 'Non : on remplace d’abord le maillon qui coûte le plus, puis on relie le reste.' },
      { q: 'Qui doit piloter le sujet ?', a: 'Un responsable identifié, même à temps partiel, qui connaît les processus et décide des priorités.' },
    ],
    links: [{ label: 'Audit gratuit de dépendance à Excel', href: '/audit-excel-gratuit' }, { label: 'Application web pour le DSI de PME', href: '/pour/dsi-de-pme' }, { label: 'Application web pour le responsable de la transformation numérique', href: '/pour/responsable-transformation-numerique' }],
    keywords: ['système d’information définition', 'système d’information pme', 'cartographie du système d’information', 'audit système d’information'],
  },
  'qu-est-ce-qu-une-base-de-donnees': {
    description: 'Qu’est-ce qu’une base de données ? Définition simple, différence avec un tableur, avantages (intégrité, droits, historique) et quand en avoir besoin.',
    answer: 'Une base de données range l’information de façon structurée et contrôlée : chaque donnée a un type, des liens avec les autres et des règles. Contrairement à un tableur, elle gère de nombreux utilisateurs en même temps, refuse les incohérences et conserve l’historique des changements.',
    sections: [
      { title: 'Ce qu’elle apporte par rapport à un tableur', paragraphs: ['Un tableur mélange présentation et données ; une base les sépare. On peut ainsi afficher la même information de plusieurs façons, relier clients, commandes et factures, et garantir qu’une commande ne référence pas un client inexistant.'] },
      { title: 'Quand en avoir besoin', paragraphs: ['Quand plusieurs personnes saisissent, que les données sont liées entre elles, que les volumes grandissent ou que la fiabilité compte. Une application web s’appuie sur une base de données ; l’utilisateur ne la voit pas.'] },
    ],
    callout: { tone: 'info', title: 'Vos données vous appartiennent', text: 'Avec une application sur-mesure, la base est la vôtre : vous pouvez l’exporter et la réutiliser, ce qui limite la dépendance.' },
    faq: [
      { q: 'Faut-il comprendre la technique ?', a: 'Non : l’important est de savoir quelles informations et quels liens vous voulez, pas comment elles sont stockées.' },
      { q: 'Peut-on migrer un tableur vers une base ?', a: 'Oui : les colonnes deviennent des champs et les doublons ou incohérences sont nettoyés avant l’import.' },
    ],
    links: [{ label: 'Base de données relationnelle', href: '/glossaire/base-de-donnees-relationnelle' }, { label: 'Comment préparer ses données avant une migration', href: '/questions/comment-preparer-ses-donnees-avant-une-migration' }, { label: 'Remplacer un tableur', href: '/remplacer/excel' }],
    keywords: ['base de données définition', 'base de données ou excel', 'différence tableur base de données', 'base de données entreprise'],
  },
  'qu-est-ce-que-la-dette-technique': {
    description: 'Qu’est-ce que la dette technique ? Définition, causes, signes visibles pour un dirigeant et façons de la réduire sans tout reconstruire.',
    answer: 'La dette technique est le coût futur des raccourcis pris en développant : code difficile à lire, composants vieillissants, absence de tests. Comme une dette financière, elle se paie en intérêts : chaque modification devient plus lente, plus chère et plus risquée.',
    sections: [
      { title: 'Comment la reconnaître sans lire le code', paragraphs: ['Des évolutions simples qui prennent des semaines, des pannes après chaque mise à jour, un développeur indispensable, une peur de toucher à l’outil, des alertes de sécurité sur des composants obsolètes.'] },
      { title: 'La réduire', paragraphs: ['Un audit chiffre l’état du code. On corrige ensuite par priorités : sécurité d’abord, puis les zones les plus modifiées. Reconstruire n’est nécessaire que lorsque le coût de maintien dépasse celui d’une reprise.'] },
    ],
    callout: { tone: 'tip', title: 'La prévenir', text: 'Un code lisible, documenté et livré, avec des mises à jour régulières, évite l’accumulation. C’est un argument pour la maintenance facultative de 14 à 20 % par an.' },
    faq: [
      { q: 'La dette technique est-elle toujours mauvaise ?', a: 'Non : on peut en prendre volontairement pour livrer vite, à condition de la rembourser ensuite.' },
      { q: 'Comment l’évaluer ?', a: 'Par un audit de quelques jours : lisibilité, dépendances, tests, sécurité.' },
    ],
    links: [{ label: 'Reconstruire ou faire évoluer', href: '/comparer/reconstruire-ou-faire-evoluer' }, { label: 'Reprendre l’application d’un autre prestataire', href: '/questions/peut-on-reprendre-l-application-d-un-autre-prestataire' }, { label: 'Remplacer une application vieillissante', href: '/remplacer/application-vieillissante' }],
    keywords: ['dette technique définition', 'dette technique exemple', 'dette technique application métier', 'réduire la dette technique'],
  },
};
