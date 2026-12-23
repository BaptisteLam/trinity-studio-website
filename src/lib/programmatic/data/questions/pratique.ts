import type { QuestionData } from '../questions';

const EST = { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' };
const sec = (title: string, ...paragraphs: string[]) => ({ title, paragraphs });
const faq = (q: string, a: string) => ({ q, a });
const lk = (label: string, href: string) => ({ label, href });

export const Q_PRATIQUE: Record<string, QuestionData> = {
  'comment-suivre-la-rentabilite-par-client': {
    description: 'Comment suivre la rentabilité par client : heures, achats, facturation, marge et alertes. Données à réunir et pièges du calcul.',
    answer: 'Pour suivre la rentabilité par client, rattachez à chaque client les heures passées, les achats et la facturation, calculez la marge sur une période donnée, et faites ressortir les clients sous un seuil. La difficulté est rarement le calcul, mais la qualité du rattachement des heures et des coûts.',
    sections: [
      sec('Les données à réunir', 'Le temps passé par client (feuilles de temps), les achats et sous-traitances, la facturation émise. Chaque donnée doit porter l’identifiant du client, sinon la consolidation reste manuelle.'),
      sec('Les pièges', 'Oublier le temps d’avant-vente ou de support, ne pas affecter une part des frais généraux, comparer des périodes de longueur différente. Mieux vaut un calcul simple et régulier qu’un modèle parfait calculé une fois par an.'),
    ],
    callout: { tone: 'tip', title: 'Un seuil de marge', text: 'Fixez un seuil d’alerte par type de client : les écarts attirent l’attention sans lecture de tableaux entiers.' },
    faq: [faq('Faut-il saisir le temps passé ?', 'Oui, même sommairement : c’est la donnée la plus difficile à reconstituer après coup.'), faq('Quelle fréquence de calcul ?', 'Mensuelle suffit pour piloter, plus fréquente pour les projets longs.')],
    links: [lk('Modèle : suivi des heures par projet', '/modeles/suivi-des-heures-par-projet'), lk('Automatiser le suivi de rentabilité', '/automatiser/suivi-de-rentabilite-projets'), lk('Application web pour le contrôleur de gestion', '/pour/controleur-de-gestion'), lk('Tableau de bord : définition', '/glossaire/tableau-de-bord')],
    keywords: ['rentabilité par client', 'marge par client', 'suivi de rentabilité', 'calcul de marge client'],
  },
  'comment-suivre-les-delais-de-paiement-clients': {
    description: 'Comment suivre les délais de paiement clients : échéancier, retards, relances, indicateurs et alertes. Un suivi simple pour protéger la trésorerie.',
    answer: 'Pour suivre les délais de paiement, tenez un échéancier à jour avec la date d’échéance de chaque facture, calculez les jours de retard, déclenchez des relances graduées et suivez deux indicateurs : le délai moyen de paiement et le montant en retard de plus de trente jours.',
    sections: [
      sec('Mettre en place l’échéancier', 'Chaque facture porte une échéance et un statut. Les retards se calculent automatiquement et alimentent une liste de relances du jour. Les pénalités applicables se vérifient dans le cadre légal.'),
      sec('Agir tôt', 'Les premiers jours de retard sont les plus efficaces pour relancer. Un rappel avant l’échéance, pour les gros montants, réduit encore les retards.'),
    ],
    callout: { tone: 'info', title: 'Deux indicateurs suffisent', text: 'Le délai moyen de paiement et le volume en retard au-delà de trente jours donnent une image fidèle de la santé du recouvrement.' },
    faq: [faq('Peut-on automatiser les relances ?', 'Oui : séquences graduées, suspension en cas de litige et alerte au responsable.'), faq('Que dit la loi sur les pénalités ?', 'Elles sont encadrées. Vérifiez les règles applicables et les mentions obligatoires avec votre conseil.')],
    links: [lk('Modèle : relance des factures impayées', '/modeles/relance-factures-impayees'), lk('Calculateur des pénalités de retard', '/calculateur-penalites-retard-paiement'), lk('Automatiser la relance des factures impayées', '/automatiser/relance-factures-impayees'), lk('Comment suivre les factures impayées', '/questions/comment-suivre-les-factures-impayees')],
    keywords: ['délais de paiement clients', 'suivi des retards de paiement', 'échéancier factures clients', 'indicateur délai moyen de paiement'],
  },
  'comment-gerer-des-commandes-sur-plusieurs-sites': {
    description: 'Comment gérer des commandes sur plusieurs sites : stock partagé, règles par site, droits d’accès, consolidation et pièges de la multi-agence.',
    answer: 'Pour gérer des commandes sur plusieurs sites, partagez une base unique des clients, des articles et des stocks, appliquez des droits et des règles par site, rendez visible la disponibilité des autres sites, et consolidez les indicateurs au niveau du groupe sans perdre le détail local.',
    sections: [
      sec('Les principes', 'Une référence unique par article, un stock par site et un stock consolidé, des droits qui limitent chaque équipe à ses données, et des règles de transfert entre sites. Les spécificités locales (tarifs, horaires) se paramètrent plutôt que de dupliquer l’outil.'),
      sec('Les pièges', 'Dupliquer l’outil par site, laisser vivre des référentiels différents ou traiter les transferts par e-mail. Chaque écart de référentiel coûte du temps à la consolidation.'),
    ],
    callout: { tone: 'warn', title: 'Un référentiel commun', text: 'La qualité des données de base (articles, clients) conditionne tout le reste : traitez-la avant le déploiement multi-site.' },
    faq: [faq('Les sites peuvent-ils avoir des prix différents ?', 'Oui, avec des règles de tarification par site ou par client.'), faq('Comment déployer ?', 'Site par site, en commençant par un site pilote.')],
    links: [lk('Gestion de stock : définition', '/glossaire/gestion-de-stock'), lk('Automatiser le réapprovisionnement du stock', '/automatiser/reapprovisionnement-stock'), lk('Application web pour le responsable e-commerce', '/pour/responsable-e-commerce'), lk('Outil logistique et supply chain', '/solutions/application-logistique')],
    keywords: ['gestion de commandes multi-sites', 'stock partagé plusieurs agences', 'outil de gestion multi-agences', 'consolidation de commandes'],
  },
  'comment-faire-evoluer-une-application-sans-tout-casser': {
    description: 'Comment faire évoluer une application sans tout casser : tests, environnement de recette, versions, mises en production progressives et retour arrière.',
    answer: 'Pour faire évoluer une application sans régression, testez chaque changement sur un environnement séparé, automatisez les tests des parcours essentiels, livrez par petits lots, prévoyez un retour arrière et faites valider par les utilisateurs avant la mise en production.',
    sections: [
      sec('Les garde-fous', 'Un environnement de test identique à la production, des tests automatiques sur les parcours critiques, des revues de code, des livraisons fréquentes et courtes. Plus le lot est petit, plus le risque est faible.'),
      sec('Le retour arrière', 'Chaque mise en production prévoit comment revenir à la version précédente rapidement, y compris pour les changements de base de données. Cette procédure se teste, comme les sauvegardes.'),
    ],
    callout: { tone: 'tip', title: 'Petites livraisons', text: 'Plusieurs petits lots valent mieux qu’un grand : chaque erreur est plus facile à isoler et à corriger.' },
    faq: [faq('Les tests ralentissent-ils le projet ?', 'Ils coûtent au départ et font gagner du temps à chaque évolution, surtout sur la durée.'), faq('Faut-il geler l’application avant une évolution ?', 'Rarement : un déploiement bien préparé évite l’interruption.')],
    links: [lk('Mise en production : définition', '/glossaire/mise-en-production'), lk('Dette technique : définition', '/glossaire/dette-technique'), lk('Maintenance applicative : définition', '/glossaire/maintenance-applicative'), lk('Checklist : mise en production', '/checklists/mise-en-production-application-web')],
    keywords: ['faire évoluer une application', 'éviter les régressions', 'tests avant mise en production', 'évolution application web sans casser'],
  },
  'comment-documenter-une-application-metier': {
    description: 'Comment documenter une application métier : ce qu’il faut écrire, pour qui, à quel niveau de détail et comment la tenir à jour.',
    answer: 'Documentez une application métier à trois niveaux : un guide utilisateur par rôle, une description des règles métier et des droits, et une documentation technique pour la reprise (architecture, déploiement, accès). Une documentation courte, tenue à jour, vaut mieux qu’un volume qui vieillit.',
    sections: [
      sec('Pour qui écrire', 'Les utilisateurs ont besoin de parcours simples. Les responsables métier ont besoin des règles (calculs, validations, droits). Un nouveau développeur a besoin de comprendre la structure, l’installation et le déploiement.'),
      sec('La tenir à jour', 'Intégrez la mise à jour de la documentation à la livraison de chaque lot. Une règle documentée mais modifiée sans mise à jour devient une source d’erreur.'),
    ],
    callout: { tone: 'info', title: 'Dans le contrat', text: 'Exigez la documentation et les accès à votre nom dans tout contrat de développement : c’est votre garantie de pouvoir changer de prestataire.' },
    faq: [faq('Quelle longueur viser ?', 'Quelques pages par rôle pour les utilisateurs ; plus détaillée pour la partie technique.'), faq('Qui rédige ?', 'Le prestataire pour la technique, avec relecture par le métier pour les règles.')],
    links: [lk('Qui est propriétaire du code source', '/questions/qui-est-proprietaire-du-code-source'), lk('Mon développeur est parti, que faire', '/questions/mon-developpeur-est-parti-que-faire'), lk('Checklist : reprise d’une application existante', '/checklists/reprise-d-une-application-existante'), lk('Dette technique : définition', '/glossaire/dette-technique')],
    keywords: ['documenter une application', 'documentation application métier', 'guide utilisateur application', 'documentation technique reprise'],
  },
  'pourquoi-une-application-web-devient-lente': {
    description: 'Pourquoi une application web devient lente : volume de données, requêtes, hébergement, interface. Causes fréquentes et comment les corriger.',
    answer: 'Une application web devient lente quand le volume de données augmente sans optimisation, que les requêtes à la base de données se multiplient, que l’hébergement est sous-dimensionné ou que l’interface charge trop d’éléments. La mesure précède la correction : on cherche le goulot réel avant de modifier le code.',
    sections: [
      sec('Les causes les plus fréquentes', 'Des listes sans pagination, des requêtes répétées pour chaque ligne, des index manquants dans la base, des fichiers lourds non compressés, ou un serveur trop modeste pour la charge réelle.'),
      sec('Comment procéder', 'Mesurer les temps de réponse par écran, identifier les pires, profiler les requêtes, corriger les points les plus coûteux, puis vérifier le gain. Ajouter du matériel ne règle pas un code inefficace.'),
    ],
    callout: { tone: 'tip', title: 'Mesurez avant d’optimiser', text: 'Les deux ou trois écrans les plus lents expliquent souvent l’essentiel du ressenti des utilisateurs.' },
    faq: [faq('Faut-il changer d’hébergement ?', 'Pas toujours : la plupart des lenteurs viennent du code et de la base, pas du serveur.'), faq('Combien de temps pour corriger ?', 'Quelques jours pour traiter les points principaux, après un diagnostic.')],
    links: [lk('Base de données : définition', '/glossaire/base-de-donnees'), lk('Dette technique : définition', '/glossaire/dette-technique'), lk('Qu’est-ce que l’hébergement d’une application ?', '/questions/qu-est-ce-que-l-hebergement-d-une-application-et-combien-ca-coute'), lk('Maintenance d’une application web', '/questions/combien-coute-la-maintenance-d-une-application-web')],
    keywords: ['application web lente', 'optimiser les performances application', 'lenteur outil de gestion', 'pourquoi mon application est lente'],
  },
  'comment-tester-une-application-avant-la-mise-en-ligne': {
    description: 'Comment tester une application avant la mise en ligne : scénarios, données réelles, utilisateurs pilotes, recette et critères de validation.',
    answer: 'Pour tester une application avant la mise en ligne, préparez des scénarios écrits à partir de cas réels, utilisez des données représentatives, faites tester des utilisateurs de chaque rôle, classez les anomalies par gravité et fixez à l’avance les critères de validation.',
    sections: [
      sec('Préparer la recette', 'Une liste de scénarios (cas courants et cas limites), un environnement de test avec des données proches de la réalité, et un circuit simple pour signaler les anomalies.'),
      sec('Décider de la mise en ligne', 'Une anomalie bloquante empêche le lancement, une anomalie mineure est planifiée. Les critères sont écrits à l’avance, pour éviter les arbitrages de dernière minute.'),
    ],
    callout: { tone: 'warn', title: 'Testez les exceptions', text: 'Remboursement partiel, doublon, valideur absent : les erreurs coûteuses se cachent dans les cas rares.' },
    faq: [faq('Combien de personnes pour la recette ?', 'Un utilisateur par rôle suffit pour commencer, idéalement deux pour croiser les regards.'), faq('Combien de temps prévoir ?', 'Quelques jours à deux semaines selon le périmètre.')],
    links: [lk('Recette : définition', '/glossaire/recette'), lk('Checklist : recette d’une application web', '/checklists/recette-d-une-application-web'), lk('Peut-on tester l’application avant de payer', '/questions/peut-on-tester-l-application-avant-de-payer'), lk('Checklist : mise en production', '/checklists/mise-en-production-application-web')],
    keywords: ['tester une application avant mise en ligne', 'recette application web', 'scénarios de test', 'valider une application métier'],
  },
  'combien-d-utilisateurs-une-application-web-peut-elle-supporter': {
    description: 'Combien d’utilisateurs une application web peut-elle supporter : dimensionnement, utilisateurs simultanés, base de données, hébergement et tests de charge.',
    answer: 'Une application web bien conçue supporte sans difficulté les effectifs d’une PME ou d’une ETI, mais tout dépend de la charge simultanée et de la conception de la base de données. Le nombre d’utilisateurs simultanés compte plus que le nombre de comptes ; un test de charge sur les écrans critiques lève les doutes.',
    sections: [
      sec('Comptes et utilisateurs simultanés', 'Mille comptes ne signifient pas mille connexions au même moment. On dimensionne sur le pic réel (début de journée, clôture mensuelle) plutôt que sur le total.'),
      sec('Comment vérifier', 'Un test de charge simule des connexions simultanées sur les parcours importants et révèle les points faibles avant la mise en production.'),
    ],
    callout: { tone: 'info', title: 'À préciser au cadrage', text: 'Annoncez au prestataire le nombre d’utilisateurs et les pics de charge attendus : cela oriente la conception.' },
    faq: [faq('Peut-on augmenter la capacité plus tard ?', 'Oui, si l’application a été conçue pour évoluer, par exemple en ajoutant des ressources d’hébergement.'), faq('Faut-il un test de charge systématique ?', 'Pour un nombre élevé d’utilisateurs ou des pics marqués, oui.')],
    links: [lk('Pourquoi une application web devient lente', '/questions/pourquoi-une-application-web-devient-lente'), lk('Base de données : définition', '/glossaire/base-de-donnees'), lk('Où héberger une application web', '/questions/ou-heberger-une-application-web'), lk('SLA : définition', '/glossaire/sla')],
    keywords: ['nombre d’utilisateurs application web', 'montée en charge application', 'dimensionnement application métier', 'utilisateurs simultanés'],
  },
  'une-application-web-peut-elle-remplacer-plusieurs-abonnements': {
    description: 'Une application web sur-mesure peut-elle remplacer plusieurs abonnements : cas où c’est pertinent, périmètre, migration, risques et calcul du coût total.',
    answer: 'Oui, quand plusieurs abonnements se recoupent ou que les équipes ressaisissent des données entre eux, une application sur-mesure peut les remplacer en partie ou en totalité. La décision se prend sur le coût total sur plusieurs années, la qualité du remplacement et la facilité de migration.',
    sections: [
      sec('Les bons candidats au remplacement', 'Des outils utilisés à moitié, des fonctions en double, des modules payants pour un usage marginal, des abonnements par utilisateur qui s’accumulent. Le recensement des usages réels montre ce qui peut être regroupé.'),
      sec('Les précautions', 'Ne remplacez pas ce qui fonctionne bien et reste standard (messagerie, comptabilité). Gardez les données exportables et migrez progressivement, par outil.'),
    ],
    callout: { tone: 'tip', title: 'Faites le calcul sur cinq ans', text: 'Cumulez les abonnements, les modules et les contournements, puis comparez à un premier lot plus la maintenance annuelle.' },
    faq: [faq('Faut-il remplacer tous les abonnements ?', 'Non : seulement ceux dont le remplacement apporte un gain net en coût ou en simplicité.'), faq('Comment éviter une nouvelle dépendance ?', 'En conservant le code, la documentation et les accès à votre nom.')],
    links: [lk('Abonnements cumulés : les remplacer', '/remplacer/abonnements-saas-cumules'), lk('Modèle : suivi des abonnements et outils', '/modeles/suivi-des-abonnements-et-outils'), lk('Sur-mesure ou SaaS : calculateur', '/sur-mesure-ou-saas'), lk('Coût total de possession : définition', '/glossaire/cout-total-de-possession')],
    keywords: ['remplacer plusieurs abonnements', 'regrouper des outils saas', 'application unique pour remplacer des outils', 'réduire les abonnements'],
  },
  'comment-eviter-de-dependre-d-un-seul-prestataire': {
    description: 'Comment éviter de dépendre d’un seul prestataire pour son application : propriété du code, documentation, accès, contrat de sortie, plan B.',
    answer: 'Pour ne pas dépendre d’un seul prestataire, exigez la propriété du code, la documentation et les accès à votre nom, un hébergement sous votre contrôle, un contrat qui prévoit la sortie et la passation, et un plan de reprise testé. L’indépendance se prépare avant la signature.',
    sections: [
      sec('Ce qu’il faut sécuriser', 'Le dépôt de code, les noms de domaine, l’hébergement, les services tiers et les clés d’accès doivent être à votre nom. La documentation permet à un autre développeur de reprendre le projet.'),
      sec('Le contrat', 'Précisez le délai et le périmètre de la passation en fin de contrat, ainsi que les conditions de reprise des données. Faites relire ces clauses par votre conseil.'),
    ],
    callout: { tone: 'warn', title: 'Testez la reprise', text: 'Faites auditer le code par un tiers au bout de quelques mois : c’est le meilleur test d’indépendance.' },
    faq: [faq('Un prestataire peut-il refuser de transmettre le code ?', 'Ce qui est transmis dépend du contrat. C’est pourquoi la propriété du code doit être écrite avant de commencer.'), faq('Faut-il un second prestataire ?', 'Pas forcément, mais un audit externe ponctuel garantit la reprise possible.')],
    links: [lk('Qui est propriétaire du code source', '/questions/qui-est-proprietaire-du-code-source'), lk('Checklist : fin de contrat avec un prestataire', '/checklists/fin-de-contrat-avec-un-prestataire'), lk('Documenter une application métier', '/questions/comment-documenter-une-application-metier'), lk('Peut-on reprendre l’application d’un autre prestataire', '/questions/peut-on-reprendre-l-application-d-un-autre-prestataire')],
    keywords: ['dépendance prestataire', 'éviter le verrouillage prestataire', 'propriété du code contrat', 'indépendance vis-à-vis du développeur'],
  },
  'comment-prioriser-les-demandes-d-evolution': {
    description: 'Comment prioriser les demandes d’évolution d’une application : valeur, coût, urgence, risques et méthode simple pour arbitrer avec les équipes.',
    answer: 'Pour prioriser les demandes d’évolution, notez chacune selon la valeur apportée, le coût estimé, l’urgence et le risque, regroupez-les par lots cohérents, décidez en comité restreint à intervalle régulier et communiquez clairement ce qui est retenu, reporté ou refusé.',
    sections: [
      sec('Une méthode simple', 'Valeur et coût sur une échelle d’un à cinq, avec un tri par rapport valeur sur coût. Les demandes réglementaires ou bloquantes passent avant. Un comité mensuel évite les arbitrages permanents.'),
      sec('Communiquer', 'Informer les demandeurs de la décision et de ses raisons évite la frustration. Une liste visible des demandes et de leur état réduit les relances.'),
    ],
    callout: { tone: 'info', title: 'Un point d’entrée unique', text: 'Centralisez les demandes dans un seul outil : sinon la priorisation se fait au volume des relances.' },
    faq: [faq('Qui décide ?', 'Un référent côté métier, avec l’avis technique du prestataire sur le coût et le risque.'), faq('Comment gérer les urgences ?', 'Par une réserve de capacité dans le contrat de maintenance, pour les corrections et petites évolutions.')],
    links: [lk('Rôle du product owner', '/questions/quel-est-le-role-d-un-product-owner-dans-un-projet-d-application'), lk('User story : définition', '/glossaire/user-story'), lk('Modèle : suivi des demandes internes', '/modeles/suivi-des-demandes-internes'), lk('Maintenance applicative : définition', '/glossaire/maintenance-applicative')],
    keywords: ['prioriser les évolutions', 'gestion des demandes d’évolution', 'backlog application métier', 'arbitrer les demandes utilisateurs'],
  },
  'comment-calculer-le-gain-d-une-automatisation': {
    description: 'Comment calculer le gain d’une automatisation : temps évité, erreurs en moins, coût du projet, délai de retour et indicateurs à suivre.',
    answer: 'Pour calculer le gain d’une automatisation, mesurez le temps actuellement passé sur la tâche et le coût des erreurs, estimez la part supprimée, valorisez-la au coût horaire chargé, puis comparez au budget du projet et à la maintenance annuelle. Le résultat donne un délai de retour sur investissement.',
    sections: [
      sec('Les trois postes', 'Le temps évité, les erreurs et reprises supprimées, et les bénéfices indirects (encaissement plus rapide, meilleure relation client). Les deux premiers se chiffrent bien ; les derniers se mentionnent sans les inclure dans le calcul principal.'),
      sec('Vérifier après coup', 'Mesurez à nouveau trois mois après la mise en service. Un gain réel inférieur à l’estimation éclaire les décisions suivantes.'),
    ],
    callout: { tone: 'tip', title: 'Utilisez vos propres chiffres', text: 'Un calcul fondé sur vos volumes et vos coûts réels est toujours plus crédible qu’une moyenne.' },
    faq: [faq('Quel délai de retour est acceptable ?', 'Il dépend de votre politique d’investissement. Au-delà de deux ou trois ans, il vaut mieux revoir le périmètre.'), faq('Faut-il compter les gains non chiffrables ?', 'Mentionnez-les séparément, sans les inclure dans le calcul principal.')],
    links: [lk('Calculateur du coût de la ressaisie', '/calculateur-cout-ressaisie'), lk('Calculateur du temps perdu', '/calculateur-temps-perdu-taches-manuelles'), lk('Comment mesurer le retour sur investissement', '/questions/comment-mesurer-le-retour-sur-investissement'), lk('Automatisation des tâches : définition', '/glossaire/automatisation-des-taches')],
    keywords: ['calculer le gain automatisation', 'retour sur investissement automatisation', 'rentabilité automatisation processus', 'temps gagné automatisation'],
  },
  'comment-eviter-les-doublons-dans-une-base-clients': {
    description: 'Comment éviter les doublons dans une base clients : identifiants uniques, contrôles à la saisie, fusion, nettoyage régulier et import maîtrisé.',
    answer: 'Pour éviter les doublons dans une base clients, définissez un identifiant unique (numéro d’immatriculation, adresse e-mail), contrôlez la création par une recherche préalable, normalisez les noms et adresses, prévoyez une fonction de fusion et nettoyez régulièrement les anciens enregistrements.',
    sections: [
      sec('Prévenir à la saisie', 'Une recherche automatique avant la création, des champs normalisés (majuscules, accents, formes juridiques) et des listes de choix évitent la plupart des doublons. Les imports doivent passer par les mêmes contrôles.'),
      sec('Nettoyer l’existant', 'Détecter les paires probables, valider la fusion par un humain, conserver l’historique des deux fiches. Planifier un nettoyage récurrent plutôt qu’un grand chantier unique.'),
    ],
    callout: { tone: 'info', title: 'Identifiant fiable', text: 'Un identifiant légal d’entreprise est plus fiable qu’un nom, qui varie d’une saisie à l’autre.' },
    faq: [faq('Peut-on automatiser la fusion ?', 'Partiellement : l’outil propose, une personne valide, pour éviter de fusionner deux clients distincts.'), faq('Les doublons coûtent-ils vraiment ?', 'Oui : relances multiples, statistiques faussées et perte de confiance des équipes dans la base.')],
    links: [lk('Comment centraliser les informations clients', '/questions/comment-centraliser-les-informations-clients'), lk('CRM : définition', '/glossaire/crm'), lk('Comment importer des données Excel', '/questions/comment-importer-des-donnees-excel-dans-une-application'), lk('Migration de données : définition', '/glossaire/migration-de-donnees')],
    keywords: ['doublons base clients', 'dédoublonner fichier clients', 'qualité des données crm', 'fusion de fiches clients'],
  },
};
