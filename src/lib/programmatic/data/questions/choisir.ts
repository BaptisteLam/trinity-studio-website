import type { QuestionData } from '../questions';

export const Q_CHOISIR: Record<string, QuestionData> = {
  'quand-choisir-le-sur-mesure-plutot-qu-un-saas': {
    description: 'Quand choisir une application web sur-mesure plutôt qu’un SaaS : processus spécifique, coût par utilisateur, intégrations, propriété des données. Et quand le SaaS suffit.',
    answer: 'Le sur-mesure se justifie quand votre processus est spécifique, que le coût par utilisateur d’un SaaS devient lourd, que les intégrations sont nombreuses ou que vous voulez maîtriser vos données. Un SaaS suffit quand votre besoin est standard et que peu d’utilisateurs l’utilisent.',
    sections: [
      { title: 'Les cas où le SaaS est le bon choix', paragraphs: ['Si votre besoin est courant (comptabilité, paie, messagerie), qu’un outil du marché le couvre à 80 % et que vous avez peu d’utilisateurs, un abonnement est plus simple, plus rapide et moins risqué. Chez Trinity Studio, nous le disons : développer sur mesure ce qui existe déjà bien est rarement rentable.'] },
      { title: 'Les cas où le sur-mesure l’emporte', paragraphs: ['Quatre situations reviennent. Le processus est propre à votre activité et vous le contournez avec des fichiers. Le coût par utilisateur, multiplié par le nombre de postes et les années, dépasse le budget d’un projet. Vous devez relier plusieurs systèmes qui ne se parlent pas. Ou la propriété et l’hébergement des données sont une exigence.', 'Le comparatif de coût total sur trois à cinq ans permet de trancher avec vos chiffres.'] },
    ],
    table: { title: 'Repères de décision', head: ['Critère', 'SaaS', 'Sur-mesure'], rows: [['Démarrage', 'Immédiat', 'Quelques semaines'], ['Adaptation à votre processus', 'Limitée au paramétrage', 'Totale'], ['Coût sur 5 ans', 'Croît avec les utilisateurs', 'Budget initial + maintenance facultative'], ['Propriété du code', 'Non', 'Oui, code livré'], ['Dépendance', 'À l’éditeur', 'Limitée par le code livré']] },
    callout: { tone: 'tip', title: 'Calculez avec vos chiffres', text: 'Le calculateur sur-mesure ou SaaS compare, sur trois à cinq ans, le coût de votre abonnement actuel à celui d’une application sur-mesure.' },
    faq: [
      { q: 'Peut-on combiner SaaS et sur-mesure ?', a: 'Oui, c’est fréquent : garder le SaaS standard (comptabilité, messagerie) et développer sur mesure le cœur de métier, relié aux outils du marché par des connecteurs.' },
      { q: 'Quel est le risque du sur-mesure ?', a: 'Un périmètre mal cadré ou un prestataire qui ne livre pas le code. Un budget plafonné, un lot par lot et le code source livré réduisent ces risques.' },
    ],
    links: [{ label: 'Sur-mesure ou SaaS : calculateur', href: '/sur-mesure-ou-saas' }, { label: 'Comparatif sur-mesure, SaaS, no-code', href: '/sur-mesure-saas-no-code-comparatif' }, { label: 'Sur-mesure ou outil du marché ?', href: '/offres/comparatif' }],
    keywords: ['sur mesure ou saas', 'quand développer sur mesure', 'application sur mesure vs abonnement', 'choisir entre saas et développement'],
  },
  'comment-choisir-un-prestataire-de-developpement': {
    description: 'Comment choisir un prestataire de développement d’application web : références, propriété du code, méthode, interlocuteur, contrat, questions à poser.',
    answer: 'Choisissez un prestataire qui livre le code source, travaille par lots avec démonstration, désigne un interlocuteur qui réalise vraiment le projet, chiffre par écrit un périmètre précis et accepte la réversibilité. Demandez des réalisations comparables et vérifiez la sécurité et l’hébergement.',
    sections: [
      { title: 'Les critères qui comptent', paragraphs: ['Les références d’abord, de préférence proches de votre secteur et de votre taille. La propriété du code et de la documentation, qui détermine votre liberté future. La méthode : livraison par lots, démonstrations régulières, périmètre écrit. L’interlocuteur : parle-t-on à la personne qui réalise le projet ? Enfin l’hébergement, la sécurité et la façon de traiter les données personnelles.'] },
      { title: 'Les signaux d’alerte', paragraphs: ['Un prix très inférieur aux autres sans explication de périmètre. Un code qui n’est pas livré. Une promesse de tout faire, tout de suite. L’absence de références vérifiables. Un contrat qui interdit de reprendre le projet ailleurs.'] },
    ],
    list: { title: 'Huit questions à poser', items: ['Livrez-vous le code source et la documentation ?', 'Où est hébergée l’application ?', 'Qui réalise le projet ?', 'Comment est fixé le périmètre, et comment gérez-vous les changements ?', 'Quelles références comparables pouvez-vous citer ?', 'Quelle garantie après la livraison ?', 'Comment se passe la reprise par un autre prestataire ?', 'Comment traitez-vous la sécurité et les données personnelles ?'], ordered: true },
    callout: { tone: 'tip', title: 'Notre outil', text: 'La page « 8 questions à poser au prestataire » reprend cette liste sous forme de grille de comparaison.' },
    faq: [
      { q: 'Freelance, agence ou studio ?', a: 'Chaque format a ses forces : le freelance est souple mais dépend d’une personne, l’agence est structurée mais plus chère, le studio propose une équipe resserrée. Le comparatif détaille les compromis.' },
      { q: 'Faut-il consulter plusieurs prestataires ?', a: 'Deux ou trois suffisent. Un brief commun rend les devis comparables.' },
    ],
    links: [{ label: '8 questions à poser au prestataire', href: '/offres/questions-prestataire' }, { label: 'Freelance, agence ou no-code ?', href: '/offres/freelance-agence-no-code' }, { label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }],
    keywords: ['choisir prestataire développement', 'critères agence développement web', 'freelance ou agence application', 'questions prestataire application'],
  },
  'crm-sur-mesure-ou-crm-du-marche': {
    description: 'CRM sur-mesure ou CRM du marché : critères de choix, coût par utilisateur, processus de vente spécifique, intégrations et adoption par les commerciaux.',
    answer: 'Un CRM du marché suffit à une équipe commerciale simple dont le cycle de vente est classique. Un CRM sur-mesure se justifie si votre processus est spécifique, si le coût par utilisateur pèse, si les intégrations sont nombreuses ou si les commerciaux contournent l’outil actuel.',
    sections: [
      { title: 'Ce que le marché fait bien', paragraphs: ['Les CRM du marché offrent de nombreuses fonctions prêtes à l’emploi, des intégrations courantes et un démarrage rapide. Pour une petite équipe, ils sont souvent le bon choix initial.'] },
      { title: 'Là où le sur-mesure change la donne', paragraphs: ['Quand le cycle de vente comporte des étapes propres (chiffrage technique, validation juridique, visite sur site), un CRM générique oblige à des contournements. Quand l’équipe grandit, le coût par utilisateur cumulé sur plusieurs années dépasse le prix d’un CRM construit pour vous. Enfin, un CRM sur-mesure peut se brancher à votre ERP et à vos outils métier sans connecteur payant.', 'La question décisive reste l’adoption : un outil que les commerciaux n’utilisent pas ne vaut rien, quel que soit son prix.'] },
    ],
    callout: { tone: 'info', title: 'Notre avis', text: 'Si une équipe de cinq commerciaux se contente d’un CRM du marché, gardez-le. Le sur-mesure apporte sa valeur au-delà, quand le processus ou les intégrations deviennent un frein.' },
    faq: [
      { q: 'Quel est le prix d’un CRM sur-mesure ?', a: 'Entre 5 000 et 18 000 € selon l’ampleur : un micro-CRM tient dans la partie basse, un CRM B2B avec devis et intégrations dans la partie haute.' },
      { q: 'Peut-on reprendre l’historique de notre CRM actuel ?', a: 'Oui, par export puis import nettoyé : contacts, entreprises, affaires et historique d’échanges.' },
    ],
    links: [{ label: 'CRM sur-mesure : la solution', href: '/solutions/crm-b2b-sur-mesure' }, { label: 'Prix d’un CRM B2B', href: '/cout/crm-b2b-sur-mesure' }, { label: 'CRM sur-mesure pour PME et ETI', href: '/creation-crm-sur-mesure' }],
    keywords: ['crm sur mesure ou crm du marché', 'crm sur mesure prix', 'développer son propre crm', 'alternative aux crm du marché'],
  },
  'faut-il-remplacer-l-erp-ou-le-completer': {
    description: 'Faut-il remplacer son ERP ou le compléter par des applications sur-mesure ? Critères, risques d’un remplacement et approche progressive.',
    answer: 'Dans la plupart des cas, il vaut mieux compléter l’ERP que le remplacer. Des applications sur-mesure reprennent les processus que l’ERP couvre mal et s’y connectent par API ou fichiers. Un remplacement complet n’est justifié que si l’ERP bloque l’activité ou devient trop coûteux.',
    sections: [
      { title: 'Pourquoi compléter', paragraphs: ['Un ERP porte la comptabilité, les achats, les stocks, la paie : des fonctions critiques, éprouvées et réglementées. Les remplacer expose à un risque élevé et à un projet long. Les frustrations viennent presque toujours de processus périphériques (suivi d’atelier, portail client, devis complexes) que des applications dédiées prennent en charge sans toucher au cœur.'] },
      { title: 'Quand envisager un remplacement', paragraphs: ['Si l’éditeur arrête le support, si les coûts de licence deviennent insoutenables, si le système est trop rigide pour suivre l’évolution de l’activité, ou si de trop nombreux contournements ont été empilés. Dans ce cas, un ERP léger sur-mesure se construit module par module, en commençant par les fonctions les plus douloureuses.'] },
    ],
    list: { title: 'Démarche progressive', items: ['Cartographier les processus mal couverts par l’ERP', 'Choisir le plus douloureux et le plus isolé', 'Le construire en application dédiée reliée à l’ERP', 'Mesurer, puis décider du suivant'], ordered: true },
    callout: { tone: 'warn', title: 'À éviter', text: 'Lancer un grand projet de refonte globale : les ERP sur-mesure complets dépassent souvent les délais et les budgets prévus. Procédez par modules.' },
    faq: [
      { q: 'Un ERP léger sur-mesure existe-t-il vraiment ?', a: 'Oui, pour les PME : un ERP léger couvre les processus essentiels (commandes, stocks, facturation) sur mesure, de 8 000 à 20 000 € pour un premier périmètre.' },
      { q: 'Comment relier l’ERP et les applications ?', a: 'Par API quand l’ERP en propose, sinon par échanges de fichiers planifiés. C’est le premier sujet du cadrage.' },
    ],
    links: [{ label: 'ERP sur-mesure : la solution', href: '/solutions/erp-sur-mesure' }, { label: 'Intégrations ERP, CRM, paie', href: '/integrations' }, { label: 'Prix d’un ERP léger', href: '/cout/erp-sur-mesure' }],
    keywords: ['remplacer erp ou compléter', 'erp léger sur mesure', 'compléter son erp application', 'migration erp pme'],
  },
  'application-web-ou-application-mobile': {
    description: 'Application web ou application mobile pour un outil métier : accessibilité, coûts, hors connexion, capteurs, publication. Critères de choix.',
    answer: 'Pour un outil métier, une application web accessible sur ordinateur et téléphone suffit dans la plupart des cas. Une application mobile native se justifie pour les capteurs avancés (scan en continu, Bluetooth), les usages intensifs hors connexion ou la publication sur les magasins d’applications.',
    sections: [
      { title: 'L’application web progressive', paragraphs: ['Une application web moderne s’adapte à tous les écrans, se met à jour sans installation, se déploie en quelques minutes et peut fonctionner hors connexion pour les usages courants. Elle coûte moins cher et se maintient plus simplement qu’une application native.'] },
      { title: 'Quand passer au natif', paragraphs: ['Si l’usage exige un accès poussé au matériel (lecture rapide de codes, Bluetooth, capteurs), des performances très élevées, des notifications critiques ou la distribution sur les magasins. Dans ce cas, le coût monte, car il faut développer et publier sur plusieurs plateformes.'] },
    ],
    table: { title: 'Comparaison', head: ['Critère', 'Application web', 'Application native'], rows: [['Installation', 'Aucune, via un lien', 'Téléchargement'], ['Mises à jour', 'Immédiates', 'Soumises aux magasins'], ['Coût', 'Plus faible', 'Plus élevé'], ['Hors connexion', 'Possible pour les usages courants', 'Complet'], ['Accès matériel avancé', 'Limité', 'Étendu']] },
    callout: { tone: 'tip', title: 'À retenir', text: 'Commencez par une application web adaptée au mobile. Si un usage précis l’exige, une application native ciblée s’ajoute ensuite.' },
    faq: [
      { q: 'Peut-on scanner des codes-barres avec une application web ?', a: 'Oui, avec l’appareil photo du téléphone, pour la plupart des besoins. Les volumes très élevés peuvent justifier un lecteur dédié.' },
      { q: 'Faut-il publier sur les magasins d’applications ?', a: 'Pas pour un outil interne : un lien suffit. La publication n’est utile que pour un grand public ou un usage exigeant.' },
    ],
    links: [{ label: 'Application mobile métier', href: '/solutions/application-mobile-metier' }, { label: 'Prix d’une application mobile métier', href: '/cout/application-mobile-metier' }, { label: 'Création d’application web', href: '/creation-application-web' }],
    keywords: ['application web ou mobile', 'pwa application métier', 'application mobile métier prix', 'application hors connexion'],
  },
  'application-web-ou-site-web': {
    description: 'Application web ou site web : quelle différence ? Un site présente, une application permet d’agir. Exemples, coûts et cas intermédiaires.',
    answer: 'Un site web présente une entreprise et ses offres à des visiteurs. Une application web permet à des utilisateurs identifiés d’agir : saisir, suivre, valider, échanger des données. Le premier se consulte, la seconde se travaille. Beaucoup de projets combinent les deux.',
    sections: [
      { title: 'Ce qui les distingue', paragraphs: ['Un site vitrine publie du contenu relativement stable, ouvert à tous. Une application manipule des données propres à chaque utilisateur, avec des comptes, des droits et des traitements. Un devis en ligne, un espace client, un suivi de commandes, un planning sont des applications.'] },
      { title: 'Les cas intermédiaires', paragraphs: ['Un site marchand, un site avec espace client ou un portail de demandes sont des sites qui contiennent une application. Le budget dépend de la part applicative : plus elle est importante, plus le projet se rapproche d’un développement sur-mesure.'] },
    ],
    callout: { tone: 'info', title: 'Notre périmètre', text: 'Trinity Studio crée des applications web sur-mesure (CRM, intranet, portail, ERP léger, SaaS), pas des sites vitrines.' },
    faq: [
      { q: 'Mon besoin est-il un site ou une application ?', a: 'Si des utilisateurs doivent se connecter pour agir sur des données, c’est une application. Si l’objectif est de présenter et d’attirer, c’est un site.' },
      { q: 'Peut-on relier un site à une application ?', a: 'Oui : le formulaire du site alimente l’application, et l’espace client en est une vue. Les deux partagent les mêmes données.' },
    ],
    links: [{ label: 'Création d’application web', href: '/creation-application-web' }, { label: 'Portail client B2B', href: '/solutions/portail-client-b2b' }, { label: 'Glossaire', href: '/glossaire' }],
    keywords: ['différence site web application web', 'application web définition', 'site vitrine ou application', 'application web métier'],
  },
  'peut-on-reprendre-l-application-d-un-autre-prestataire': {
    description: 'Peut-on faire reprendre une application développée par un autre prestataire ? Audit du code, documentation, risques, options de reprise ou de refonte.',
    answer: 'Oui, on peut reprendre une application développée par un autre prestataire, à condition de disposer du code source, d’un accès à l’hébergement et si possible d’une documentation. Un audit préalable d’une à deux semaines indique s’il vaut mieux la reprendre, la refactorer ou la reconstruire.',
    sections: [
      { title: 'Ce que vérifie l’audit', paragraphs: ['Le code est-il lisible et testé ? Les dépendances sont-elles à jour ? Les accès (hébergement, domaine, services tiers) sont-ils en votre possession ? Les données sont-elles sauvegardées ? Selon les réponses, trois voies se dessinent : reprise telle quelle avec correctifs, refonte progressive module par module, reconstruction.'] },
      { title: 'Les blocages fréquents', paragraphs: ['Un prestataire qui n’a pas livré le code, des accès détenus par une seule personne, l’absence de sauvegarde ou des composants abandonnés. Les clarifier avant tout engagement évite les mauvaises surprises.'] },
    ],
    list: { title: 'À réunir avant l’audit', items: ['Le code source ou l’accès au dépôt', 'Les accès à l’hébergement et au domaine', 'La liste des services tiers utilisés', 'La documentation existante', 'Une description des problèmes rencontrés'] },
    callout: { tone: 'warn', title: 'Priorité', text: 'Sécurisez d’abord les accès et les sauvegardes. Une application sans sauvegarde testée est un risque immédiat.' },
    faq: [
      { q: 'Reprendre coûte-t-il moins cher que reconstruire ?', a: 'Pas toujours. Une base de code propre se reprend à moindre coût ; un code désordonné coûte parfois plus à corriger qu’à reconstruire. L’audit tranche.' },
      { q: 'Peut-on conserver les données existantes ?', a: 'Oui : elles sont migrées dans tous les cas, après contrôle et nettoyage.' },
    ],
    links: [{ label: 'Pages migration', href: '/migration' }, { label: 'Remplacer un outil vieillissant', href: '/remplacer/application-vieillissante' }, { label: 'Propriété du code source', href: '/questions/qui-est-proprietaire-du-code-source' }],
    keywords: ['reprendre application autre prestataire', 'audit code application web', 'reprise de projet informatique', 'refonte application métier'],
  },
};
