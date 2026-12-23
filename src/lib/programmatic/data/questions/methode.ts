import type { QuestionData } from '../questions';

export const Q_METHODE: Record<string, QuestionData> = {
  'combien-de-temps-pour-developper-une-application-web': {
    description: 'Combien de temps faut-il pour développer une application web sur-mesure ? Délais types de 4 à 36 semaines selon le type, et ce qui les allonge.',
    answer: 'Une application web sur-mesure se livre en général entre 4 et 20 semaines pour un premier lot, jusqu’à 36 semaines pour un ERP léger. Le délai dépend du type d’application, du nombre d’intégrations et de la réactivité de l’entreprise à valider les étapes.',
    sections: [
      { title: 'Les délais types', paragraphs: ['Un micro-CRM ou un suivi simple se livre en 4 à 8 semaines. Une application métier, un CRM, un portail ou un intranet demandent 6 à 18 semaines. Un ERP léger ou un portail de santé peut aller de 12 à 36 semaines. Ces délais correspondent à un premier lot utilisable : le projet continue ensuite par lots courts si besoin.'] },
      { title: 'Ce qui allonge un projet', paragraphs: ['Trois causes dominent. Les validations tardives côté client : un retour qui prend dix jours décale tout. Les intégrations avec des systèmes mal documentés, qui exigent des essais. Et l’élargissement du périmètre en cours de route. À l’inverse, un référent désigné côté entreprise, disponible chaque semaine, est le meilleur accélérateur.'] },
    ],
    list: { title: 'Comment gagner du temps', items: ['Désigner un référent qui décide', 'Préparer les données de départ avant le démarrage', 'Lister les systèmes à brancher avec un contact technique pour chacun', 'Accepter de reporter les fonctions « confortables » au deuxième lot'] },
    callout: { tone: 'tip', title: 'À retenir', text: 'Le rythme est de deux semaines par sprint, avec une démonstration à la fin de chacun. Vous voyez l’application avancer et pouvez corriger tôt.' },
    faq: [
      { q: 'Peut-on aller plus vite ?', a: 'Oui, en réduisant le périmètre du premier lot. Un lot ciblé sur un flux unique se livre bien plus vite qu’une application complète.' },
      { q: 'Le délai inclut-il la reprise des données ?', a: 'Oui pour la reprise de départ convenue au cadrage. Un historique désordonné peut demander du temps de nettoyage supplémentaire.' },
    ],
    links: [{ label: 'Offres avec planning semaine par semaine', href: '/offres' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Prix par type d’application', href: '/cout' }],
    keywords: ['délai développement application web', 'durée projet application métier', 'combien de temps application sur mesure', 'planning projet web'],
  },
  'comment-se-passe-un-projet-chez-trinity-studio': {
    description: 'Les étapes d’un projet chez Trinity Studio : cadrage gratuit, chiffrage, sprints de deux semaines avec démonstration, livraison, formation, maintenance facultative.',
    answer: 'Un projet chez Trinity Studio commence par un cadrage gratuit, puis un chiffrage écrit, un développement par sprints de deux semaines avec démonstration, une livraison avec code source et formation, et une maintenance facultative. Vous échangez avec la personne qui réalise le projet.',
    sections: [
      { title: 'Du premier échange à la livraison', paragraphs: ['Le cadrage gratuit sert à comprendre votre activité, le flux à traiter en premier et les systèmes à brancher. Il débouche sur un devis écrit avec un périmètre précis, un budget plafonné et un planning. Le développement avance ensuite par sprints de deux semaines ; chacun se termine par une démonstration sur l’application réelle, et vos retours ajustent la suite.'] },
      { title: 'Après la livraison', paragraphs: ['L’application est mise en production, vos équipes sont formées sur des cas réels, et le code source avec la documentation vous est remis. Une période de garantie couvre les anomalies de réalisation. La maintenance est ensuite facultative : vous pouvez la confier à Trinity Studio, la faire en interne ou la confier à un autre prestataire.'] },
    ],
    list: { title: 'Les étapes', items: ['Cadrage gratuit et réponse sous 24 h ouvrées', 'Devis écrit avec périmètre, budget et planning', 'Sprints de deux semaines avec démonstration', 'Mise en production et formation', 'Remise du code source et de la documentation', 'Maintenance facultative'], ordered: true },
    callout: { tone: 'info', title: 'Interlocuteur unique', text: 'Vous échangez directement avec la personne qui développe, sans intermédiaire commercial.' },
    faq: [
      { q: 'Faut-il rédiger un cahier des charges ?', a: 'Pas obligatoirement. Le cadrage gratuit le construit avec vous. Un générateur en ligne aide à préparer le brief.' },
      { q: 'Peut-on tester avant la fin ?', a: 'Oui : chaque sprint produit une version utilisable que vous pouvez essayer avant la suivante.' },
    ],
    links: [{ label: 'Trinity Studio en bref', href: '/trinity-studio-en-bref' }, { label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }, { label: 'Nous contacter', href: '/contact' }],
    keywords: ['déroulé projet application web', 'méthode développement sprints', 'cadrage gratuit application sur mesure', 'Trinity Studio méthode'],
  },
  'quelles-informations-pour-obtenir-un-devis': {
    description: 'Les informations à fournir pour obtenir un devis d’application web sur-mesure fiable : besoin, utilisateurs, outils existants, données, budget, délai.',
    answer: 'Pour obtenir un devis fiable, décrivez le problème à résoudre, qui utilisera l’application, les outils et fichiers actuels, le volume de données à reprendre, les systèmes à brancher, le budget maximal et la date souhaitée. Quelques lignes suffisent : le cadrage gratuit complète le reste.',
    sections: [
      { title: 'Les six informations utiles', paragraphs: ['Le problème avant la solution : ce qui coûte du temps ou génère des erreurs aujourd’hui. Les utilisateurs : combien, avec quels rôles, depuis quels appareils. L’existant : fichiers, outils, applications à remplacer ou à conserver. Les données : volume, état, format. Les connexions : comptabilité, messagerie, ERP. Enfin le budget maximal et l’échéance, qui permettent de proposer un périmètre réaliste.'] },
      { title: 'Ce qu’il n’est pas nécessaire de fournir', paragraphs: ['Pas besoin de spécifications techniques, de maquettes ni de liste de fonctions exhaustive. Un exemple concret, une capture d’un fichier actuel ou la description d’une journée type apportent davantage qu’un document formel.'] },
    ],
    callout: { tone: 'tip', title: 'Gain de temps', text: 'Joignez un exemple réel : un fichier anonymisé, une capture d’écran, un document type. Il accélère le cadrage.' },
    faq: [
      { q: 'Dois-je indiquer mon budget ?', a: 'C’est utile : il permet de proposer un périmètre qui y tient, avec des fonctions priorisées. Un budget annoncé n’oblige pas à le dépenser en totalité.' },
      { q: 'Un devis est-il gratuit ?', a: 'Oui : le cadrage et le devis sont gratuits et sans engagement.' },
    ],
    links: [{ label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }, { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' }, { label: 'Nous contacter', href: '/contact' }],
    keywords: ['informations devis application web', 'préparer un devis développement', 'brief projet application métier', 'demande de devis sur mesure'],
  },
  'faut-il-un-cahier-des-charges-avant-un-devis': {
    description: 'Faut-il un cahier des charges avant de demander un devis d’application web ? Quand il est utile, quand un brief court suffit, comment le préparer.',
    answer: 'Un cahier des charges complet n’est pas nécessaire pour obtenir un devis. Un brief court, avec le problème, les utilisateurs, l’existant et le budget, suffit pour démarrer un cadrage gratuit. Un cahier des charges devient utile pour comparer plusieurs prestataires ou pour un projet complexe.',
    sections: [
      { title: 'Quand un brief suffit', paragraphs: ['Pour un premier lot ciblé de 5 000 à 20 000 €, la précision d’un cahier des charges de cinquante pages n’est ni nécessaire ni souhaitable : elle fige des choix avant d’avoir vu l’application. Le cadrage conduit avec le prestataire produit un périmètre écrit, plus utile.'] },
      { title: 'Quand le rédiger quand même', paragraphs: ['Si vous consultez plusieurs prestataires, un document commun rend les devis comparables. Si le projet touche des obligations réglementaires ou plusieurs services, il clarifie les responsabilités. Un modèle structuré et un générateur en ligne permettent de le rédiger en une heure.'] },
    ],
    list: { title: 'Contenu minimal', items: ['Contexte et problème à résoudre', 'Utilisateurs et rôles', 'Fonctions indispensables, utiles, plus tard', 'Données et intégrations', 'Contraintes (sécurité, hébergement, délai)', 'Budget maximal'] },
    callout: { tone: 'info', title: 'Notre outil', text: 'Le générateur de cahier des charges produit un document structuré à partir de vos réponses, sans e-mail.' },
    faq: [
      { q: 'Un cahier des charges verrouille-t-il le projet ?', a: 'Pas s’il reste un guide. Les fonctions sont priorisées, et le périmètre peut évoluer d’un lot à l’autre avec un chiffrage écrit.' },
      { q: 'Existe-t-il des modèles ?', a: 'Oui : des modèles par type d’application sont proposés dans la rubrique cahier des charges du site.' },
    ],
    links: [{ label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }, { label: 'Modèles de cahier des charges', href: '/cahier-des-charges' }, { label: 'Informations pour un devis', href: '/questions/quelles-informations-pour-obtenir-un-devis' }],
    keywords: ['cahier des charges application web', 'brief développement sur mesure', 'modèle cahier des charges', 'rédiger cahier des charges'],
  },
  'qu-est-ce-qu-un-mvp': {
    description: 'Qu’est-ce qu’un MVP (produit minimum viable) et faut-il en faire un pour une application métier ? Définition, intérêt, limites et méthode.',
    answer: 'Un MVP, ou produit minimum viable, est la première version d’une application qui traite le flux le plus important, pour la tester avec de vrais utilisateurs avant d’investir davantage. Pour une application métier interne, c’est presque toujours la bonne approche.',
    sections: [
      { title: 'Ce que contient un MVP', paragraphs: ['Il contient peu de fonctions, mais elles servent réellement : un flux de bout en bout, utilisé par de vraies personnes avec de vraies données. Il ne contient ni les fonctions de confort, ni les rapports avancés, ni les cas rares. L’objectif est d’apprendre vite ce qui sert et ce qui ne sert pas.'] },
      { title: 'Ses limites', paragraphs: ['Un MVP n’est pas un prototype jetable : il est bâti pour durer et évoluer. Il ne dispense pas de la sécurité ni de la qualité. Et il demande d’accepter que certaines demandes attendent le lot suivant, ce qui exige une bonne discipline de priorisation.'] },
    ],
    list: { title: 'Comment définir un MVP', items: ['Choisir un seul flux, celui qui coûte le plus', 'Lister ce qui est indispensable pour l’achever', 'Fixer une date de mise en service', 'Prévoir une revue après un mois d’usage'], ordered: true },
    callout: { tone: 'tip', title: 'À retenir', text: 'Les projets de Trinity Studio sont découpés en lots : le premier est un MVP, livré en quelques semaines et plafonné à 20 000 €.' },
    faq: [
      { q: 'Un MVP est-il adapté à un outil interne ?', a: 'Oui, c’est même l’usage principal : on ajuste l’outil avec les retours des équipes qui l’utilisent.' },
      { q: 'Que se passe-t-il après le MVP ?', a: 'On mesure l’usage, on réunit les retours et on décide des fonctions du lot suivant, avec un nouveau chiffrage.' },
    ],
    links: [{ label: 'SaaS B2B sur-mesure', href: '/creation-saas' }, { label: 'Offres de 5 000 à 20 000 €', href: '/offres' }, { label: 'Glossaire', href: '/glossaire' }],
    keywords: ['mvp application web', 'produit minimum viable définition', 'premier lot application métier', 'développement par lots'],
  },
  'comment-former-les-equipes-a-un-nouvel-outil': {
    description: 'Comment former les équipes à un nouvel outil de gestion : implication précoce, formation sur cas réels, référents, accompagnement après la mise en service.',
    answer: 'Une formation réussie associe les utilisateurs dès la conception, forme sur des cas réels plutôt que sur des écrans de démonstration, désigne des référents dans chaque équipe et prévoit un accompagnement après la mise en service. L’adoption se joue davantage avant la livraison qu’après.',
    sections: [
      { title: 'Avant la livraison', paragraphs: ['Associez deux ou trois futurs utilisateurs aux démonstrations de sprint. Ils repèrent les écarts avec la réalité du terrain et deviennent ensuite des relais. Un outil qu’ils ont contribué à façonner est un outil qu’ils défendront.'] },
      { title: 'À la mise en service', paragraphs: ['Formez sur les situations du quotidien de chaque équipe, avec leurs données. Une session courte par rôle vaut mieux qu’une formation générale. Prévoyez des supports brefs (une page par tâche) et un canal pour poser des questions les premières semaines. Gardez l’ancien outil en lecture seule un temps limité pour rassurer.'] },
    ],
    list: { title: 'Les bons réflexes', items: ['Nommer un référent par équipe', 'Former par rôle, sur des cas réels', 'Prévoir une permanence la première semaine', 'Mesurer l’usage après un mois', 'Fermer l’ancien outil à une date annoncée'] },
    callout: { tone: 'warn', title: 'Piège courant', text: 'Laisser l’ancien outil ouvert sans date de fermeture : les équipes s’y replient et l’application n’est jamais adoptée.' },
    faq: [
      { q: 'La formation est-elle incluse ?', a: 'Oui : une formation courte sur des cas réels est comprise dans le projet. Une formation approfondie peut être ajoutée.' },
      { q: 'Que faire face aux résistances ?', a: 'Les écouter : elles révèlent souvent un besoin non couvert. Un ajustement rapide du lot suivant les lève mieux qu’une consigne.' },
    ],
    links: [{ label: 'Remplacer Excel ou un outil', href: '/remplacer' }, { label: 'Comment se passe un projet', href: '/questions/comment-se-passe-un-projet-chez-trinity-studio' }, { label: 'Applications par fonction', href: '/pour' }],
    keywords: ['former équipes nouvel outil', 'conduite du changement outil de gestion', 'adoption application métier', 'formation utilisateurs'],
  },
  'comment-preparer-ses-donnees-avant-une-migration': {
    description: 'Comment préparer ses données avant une migration vers une application web : inventaire, nettoyage, doublons, formats, règles de reprise et contrôle.',
    answer: 'Préparer sa migration, c’est inventorier ses sources, supprimer les doublons, harmoniser les formats, décider quoi reprendre et quoi archiver, puis contrôler un échantillon après import. Une heure de nettoyage avant évite des jours de corrections après.',
    sections: [
      { title: 'Avant l’import', paragraphs: ['Listez toutes les sources : fichiers, bases, messageries. Décidez de ce qui est repris (clients actifs, commandes des trois dernières années) et de ce qui est archivé. Supprimez les doublons évidents, harmonisez les formats de date, de téléphone et de référence. Ces actions réduisent fortement les anomalies à l’import.'] },
      { title: 'Pendant et après', paragraphs: ['L’import se fait par lots, avec un rapport de ce qui a été accepté, corrigé ou rejeté. Un échantillon est contrôlé par un utilisateur qui connaît les données. L’ancien outil reste consultable en lecture seule jusqu’à la validation finale.'] },
    ],
    list: { title: 'Check-list de préparation', items: ['Inventaire des sources et de leurs responsables', 'Décision de reprise ou d’archivage par type de donnée', 'Suppression des doublons', 'Harmonisation des formats', 'Échantillon de contrôle désigné', 'Date de bascule fixée'], ordered: true },
    callout: { tone: 'tip', title: 'À retenir', text: 'Les données sont presque toujours plus désordonnées qu’on ne le croit. Prévoyez une revue de quelques heures avec la personne qui les connaît.' },
    faq: [
      { q: 'Perd-on des données en migrant ?', a: 'Non : tout ce qui est repris est contrôlé, et tout ce qui est rejeté est listé dans un rapport. Vos fichiers d’origine restent intacts.' },
      { q: 'Peut-on exporter vers Excel ensuite ?', a: 'Oui : l’application permet d’exporter vos données dans des formats ouverts.' },
    ],
    links: [{ label: 'Pages migration', href: '/migration' }, { label: 'Audit gratuit de vos tableurs', href: '/audit-excel-gratuit' }, { label: 'Remplacer Excel ou un outil', href: '/remplacer' }],
    keywords: ['préparer migration de données', 'nettoyage données avant import', 'reprise de données application', 'migration excel vers application'],
  },
};
