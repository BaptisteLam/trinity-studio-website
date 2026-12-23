import type { QuestionData } from '../questions';

export const Q_OUTILS: Record<string, QuestionData> = {
  'qu-est-ce-qu-un-intranet': {
    description: 'Qu’est-ce qu’un intranet et à quoi sert-il ? Fonctions, usages (actualités, documents, demandes, annuaire), différence avec un partage de fichiers, budget.',
    answer: 'Un intranet est l’espace en ligne privé d’une entreprise où les salariés trouvent l’information, les documents et les services internes : actualités, annuaire, procédures, demandes RH ou informatiques. Il remplace les dossiers partagés et les messages diffusés à tous.',
    sections: [
      { title: 'À quoi il sert vraiment', paragraphs: ['Quatre usages dominent. Informer : actualités et annonces ciblées. Documenter : procédures, modèles et politiques à jour, au même endroit. Servir : demandes de congés, de matériel, de dépannage. Annuaire : savoir qui fait quoi et comment le joindre. Un intranet utile est d’abord un lieu où l’on trouve une réponse rapidement.'] },
      { title: 'Ce qui le distingue d’un partage de fichiers', paragraphs: ['Un dossier partagé stocke ; un intranet organise, recherche, notifie et applique des droits. Il offre un circuit de validation, des formulaires et des tableaux de bord que ne propose pas un simple partage.'] },
    ],
    callout: { tone: 'tip', title: 'Budget', text: 'Un intranet sur-mesure se situe entre 10 000 et 18 000 € pour un premier périmètre, avec connexion à l’annuaire. Un intranet léger centré sur les demandes et les documents coûte moins.' },
    faq: [
      { q: 'Un intranet est-il utile pour une PME ?', a: 'Oui, dès que l’information circule mal : questions répétées, procédures introuvables, demandes par e-mail. Il se dimensionne à la taille.' },
      { q: 'Comment assurer son adoption ?', a: 'En le centrant sur des services que les salariés utilisent tous les jours, et en désignant un responsable éditorial.' },
    ],
    links: [{ label: 'Intranet d’entreprise : la solution', href: '/solutions/intranet-entreprise' }, { label: 'Prix d’un intranet', href: '/cout/intranet-entreprise' }, { label: 'Application web pour l’office manager', href: '/pour/office-manager' }],
    keywords: ['intranet définition', 'intranet entreprise à quoi ça sert', 'intranet sur mesure prix', 'intranet pme'],
  },
  'qu-est-ce-qu-un-portail-client-b2b': {
    description: 'Qu’est-ce qu’un portail client B2B ? Fonctions (commandes, factures, suivi, documents), bénéfices pour les clients et les équipes, budget et conditions de réussite.',
    answer: 'Un portail client B2B est un espace en ligne où vos clients professionnels consultent leurs commandes, factures, documents et demandes, et en passent de nouvelles, sans appeler ni écrire. Il réduit les sollicitations du service client et accélère le traitement.',
    sections: [
      { title: 'Ce qu’il propose', paragraphs: ['Selon l’activité : catalogue et prix négociés, passage de commandes, suivi des livraisons, téléchargement de factures et certificats, dépôt de demandes, échanges avec le service client. Chaque client ne voit que ses propres données.'] },
      { title: 'Ce qu’il change', paragraphs: ['Pour le client, l’information est disponible à toute heure. Pour l’entreprise, les appels et e-mails de simple suivi diminuent, les commandes arrivent déjà structurées, et le service client se concentre sur les cas complexes. La condition de réussite est qu’il soit plus simple que le téléphone pour les clients.'] },
    ],
    callout: { tone: 'tip', title: 'Budget', text: 'Un portail client B2B se chiffre entre 10 000 et 18 000 € en base, selon les fonctions et les intégrations (ERP, facturation).' },
    faq: [
      { q: 'Faut-il que le portail soit relié à l’ERP ?', a: 'Pour afficher commandes et factures à jour, oui. L’intégration est le principal poste de coût et de délai.' },
      { q: 'Comment inciter les clients à l’utiliser ?', a: 'En y mettant ce qu’ils demandent le plus souvent (suivi, factures) et en l’annonçant dans chaque échange.' },
    ],
    links: [{ label: 'Portail client B2B : la solution', href: '/solutions/portail-client-b2b' }, { label: 'Prix d’un portail client', href: '/cout/portail-client-b2b' }, { label: 'Application web pour le service client', href: '/pour/responsable-service-client' }],
    keywords: ['portail client b2b définition', 'espace client entreprise', 'portail client sur mesure prix', 'portail commandes factures'],
  },
  'qu-est-ce-qu-un-erp-leger-sur-mesure': {
    description: 'Qu’est-ce qu’un ERP léger sur-mesure ? Périmètre (commandes, stocks, facturation), différence avec un ERP du marché, budget, approche progressive.',
    answer: 'Un ERP léger sur-mesure est une application de gestion qui couvre les processus essentiels d’une PME (commandes, stocks, achats, facturation) adaptés à son métier, sans les centaines de modules d’un ERP du marché. Il se construit module par module, de 8 000 à 20 000 € pour un premier périmètre.',
    sections: [
      { title: 'Ce qu’il couvre', paragraphs: ['Typiquement : gestion des clients et des devis, commandes, stocks, achats, facturation et suivi des paiements, avec des tableaux de bord. Les fonctions réglementées, comme la comptabilité générale ou la paie, restent dans des outils spécialisés auxquels il se connecte.'] },
      { title: 'Ce qui le différencie', paragraphs: ['Un ERP du marché impose son modèle de données et ses processus ; on adapte l’entreprise à l’outil. Un ERP léger sur-mesure suit vos processus réels et ne contient que ce que vous utilisez. En contrepartie, il demande un cadrage rigoureux et une construction progressive.'] },
    ],
    callout: { tone: 'warn', title: 'Réalisme', text: 'Un ERP complet sur-mesure est un chantier de 16 à 36 semaines. Procédez par modules, en commençant par celui qui coûte le plus.' },
    faq: [
      { q: 'Faut-il tout remplacer d’un coup ?', a: 'Non : on commence par un module, relié à l’existant, et on étend selon les résultats.' },
      { q: 'Quel est l’intérêt par rapport à un ERP du marché ?', a: 'Une adaptation totale à vos processus, aucun coût par utilisateur et la propriété du code. Le prix : un cadrage plus exigeant.' },
    ],
    links: [{ label: 'ERP sur-mesure : la solution', href: '/solutions/erp-sur-mesure' }, { label: 'Prix d’un ERP léger', href: '/cout/erp-sur-mesure' }, { label: 'Remplacer ou compléter l’ERP', href: '/questions/faut-il-remplacer-l-erp-ou-le-completer' }],
    keywords: ['erp léger sur mesure définition', 'erp pme sur mesure prix', 'alternative erp du marché', 'application de gestion pme'],
  },
  'qu-est-ce-que-le-no-code-et-ses-limites': {
    description: 'Qu’est-ce que le no-code et quelles sont ses limites ? Atouts pour prototyper, limites de coût, de performance, de propriété et de dépendance. Quand passer au sur-mesure.',
    answer: 'Le no-code permet de construire des applications avec des briques visuelles, sans programmer. Il est excellent pour prototyper ou pour des besoins simples. Ses limites apparaissent avec le nombre d’utilisateurs, la complexité des règles, les intégrations et la dépendance à la plateforme, dont le code n’est généralement pas exportable.',
    sections: [
      { title: 'Ses atouts', paragraphs: ['Rapidité de mise en place, coût de départ faible, possibilité pour un non-développeur d’ajuster l’outil. Pour tester une idée ou outiller une équipe de quelques personnes, c’est souvent la meilleure première étape.'] },
      { title: 'Ses limites', paragraphs: ['Le coût mensuel grimpe avec les utilisateurs et les volumes. Les règles complexes deviennent difficiles à maintenir. Les performances se dégradent avec la quantité de données. Surtout, l’application vit chez l’éditeur de la plateforme : sa tarification, ses évolutions et sa disparition éventuelle vous concernent, et le code ne se récupère pas.'] },
    ],
    callout: { tone: 'tip', title: 'Notre approche', text: 'Le no-code peut servir de prototype. Quand l’usage se confirme et que les limites se font sentir, une application sur-mesure reprend le modèle validé avec vos données et le code en propriété.' },
    faq: [
      { q: 'Peut-on migrer du no-code vers le sur-mesure ?', a: 'Oui : les données s’exportent et l’application prototype sert de cahier des charges vivant. Des fiches de migration décrivent les cas courants.' },
      { q: 'Le no-code est-il moins cher ?', a: 'Au départ oui. Sur plusieurs années et avec de nombreux utilisateurs, le cumul des abonnements peut dépasser le coût d’un développement sur-mesure.' },
    ],
    links: [{ label: 'Freelance, agence ou no-code ?', href: '/offres/freelance-agence-no-code' }, { label: 'Comparatif sur-mesure, SaaS, no-code', href: '/sur-mesure-saas-no-code-comparatif' }, { label: 'Pages migration', href: '/migration' }],
    keywords: ['no code limites', 'no code ou sur mesure', 'quitter no code application', 'plateforme no code entreprise'],
  },
  'qu-est-ce-qu-une-gestion-electronique-de-documents': {
    description: 'Qu’est-ce qu’une GED (gestion électronique de documents) ? Fonctions, intérêt pour une PME, droits d’accès, archivage, recherche, budget.',
    answer: 'Une GED, ou gestion électronique de documents, est un système qui classe, retrouve, partage et archive les documents de l’entreprise avec des droits d’accès, un historique des versions et des durées de conservation. Elle remplace les dossiers partagés dans lesquels plus personne ne retrouve rien.',
    sections: [
      { title: 'Ce qu’elle apporte', paragraphs: ['Une indexation par type, client, date et contenu, une recherche rapide, des versions maîtrisées, des circuits de validation et de signature, et une conservation conforme aux durées prévues. Les documents sont rattachés aux dossiers métier (client, contrat, chantier) au lieu d’être isolés.'] },
      { title: 'Ce qu’elle exige', paragraphs: ['Un plan de classement partagé, une discipline minimale de dépôt et une reprise de l’existant par lots. Sans ces trois conditions, la GED devient un nouveau dossier partagé. L’automatisation du classement à l’arrivée réduit l’effort.'] },
    ],
    callout: { tone: 'tip', title: 'Budget', text: 'Une GED sur-mesure se situe entre 8 000 et 15 000 € selon les circuits de validation et les intégrations.' },
    faq: [
      { q: 'La GED a-t-elle une valeur probante ?', a: 'Elle peut en avoir si la conservation garantit l’intégrité et l’horodatage des documents. Les exigences précises se vérifient avec votre conseil.' },
      { q: 'Peut-on reprendre nos dossiers actuels ?', a: 'Oui, par lots, avec classement automatique des documents reconnus et revue manuelle du reste.' },
    ],
    links: [{ label: 'GED sur-mesure : la solution', href: '/solutions/gestion-documentaire-ged' }, { label: 'Prix d’une GED', href: '/cout/gestion-documentaire-ged' }, { label: 'Archivage des documents', href: '/automatiser/archivage-des-documents' }],
    keywords: ['ged définition', 'gestion électronique de documents pme', 'ged sur mesure prix', 'archivage numérique entreprise'],
  },
};
