import type { QuestionData } from '../questions';

const sec = (title: string, ...paragraphs: string[]) => ({ title, paragraphs });
const faq = (q: string, a: string) => ({ q, a });
const lk = (label: string, href: string) => ({ label, href });

export const Q_SUITE: Record<string, QuestionData> = {
  'combien-coute-un-extranet-partenaires': {
    description: 'Combien coûte un extranet partenaires sur-mesure : fourchette, facteurs de prix, intégrations et maintenance. Repères du modèle de chiffrage publié.',
    answer: 'Selon notre modèle publié, un extranet pour partenaires se chiffre de 5 000 à 20 000 € pour un premier lot, plus une maintenance annuelle de 14 à 20 % du coût initial. Le prix dépend du nombre de partenaires, des droits par compte, des documents et tarifs partagés et des outils reliés (chaque intégration se chiffre entre 1 200 et 2 500 €).',
    sections: [
      sec('Ce qui fait varier le prix', 'Le nombre de profils (revendeur, sous-traitant, fournisseur), la gestion de tarifs propres à chaque partenaire, le suivi de commandes ou de documents, et l’intégration avec votre gestion commerciale.'),
      sec('Réduire le premier lot', 'Commencez par un seul type de partenaire et une ou deux fonctions (documents et suivi de commandes). Les autres profils s’ajoutent ensuite sur la même base.'),
    ],
    callout: { tone: 'tip', title: 'Un groupe pilote', text: 'Un ou deux partenaires volontaires permettent d’ajuster droits et écrans avant l’ouverture générale.' },
    faq: [faq('L’extranet est-il hébergé chez vous ?', 'L’hébergement se choisit au cadrage : chez un hébergeur de votre choix, avec accès et sauvegardes à votre nom.'), faq('Faut-il un compte par personne ?', 'Oui, des comptes nominatifs, avec des droits propres à chaque rôle.')],
    links: [lk('Extranet partenaires : fiche solution', '/solutions/extranet-partenaires'), lk('Extranet : définition', '/glossaire/extranet'), lk('Checklist : cadrage d’un portail client', '/checklists/cadrage-d-un-portail-client'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['prix extranet partenaires', 'coût extranet sur mesure', 'budget portail partenaires', 'devis extranet'],
  },
  'combien-coute-une-application-de-planning': {
    description: 'Combien coûte une application de planning sur-mesure : règles, équipes, notifications, intégration paie. Fourchette du modèle de chiffrage publié.',
    answer: 'Selon notre modèle publié, une application de planning sur-mesure se chiffre de 5 000 à 20 000 € pour un premier lot, plus une maintenance annuelle de 14 à 20 % du coût initial. Les facteurs principaux sont la complexité des règles (compétences, repos, durées), le nombre d’équipes ou de sites, les notifications et les liens avec la paie ou la facturation.',
    sections: [
      sec('Les règles font le prix', 'Un planning simple de créneaux coûte peu. Quand l’affectation dépend de compétences, de temps de repos et de contraintes de lieux, il faut formaliser et tester chaque règle.'),
      sec('Les intégrations', 'Le lien avec la paie, l’agenda ou la facturation se chiffre séparément, entre 1 200 et 2 500 € par intégration.'),
    ],
    callout: { tone: 'info', title: 'Un point de départ gratuit', text: 'Le modèle Excel de planning d’équipe permet de clarifier les règles avant de chiffrer.' },
    faq: [faq('Les équipes verront-elles leur planning sur mobile ?', 'Oui, avec des notifications lors des changements qui les concernent.'), faq('Peut-on gérer les absences ?', 'Oui, elles alimentent le planning et déclenchent la recherche de remplaçants.')],
    links: [lk('Planning sur tableur ou application', '/comparer/planning-sur-tableur-ou-application'), lk('Automatiser le planning des équipes', '/automatiser/planning-des-equipes'), lk('Remplacer un planning sur tableur', '/remplacer/planning-sur-tableur'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['prix application planning', 'coût outil de planning sur mesure', 'budget planning équipes', 'devis planning'],
  },
  'combien-coute-un-outil-de-gestion-de-stock': {
    description: 'Combien coûte un outil de gestion de stock sur-mesure : mouvements, alertes, lots, plusieurs dépôts. Fourchette du modèle de chiffrage publié.',
    answer: 'Selon notre modèle publié, un outil de gestion de stock sur-mesure se chiffre de 5 000 à 20 000 € pour un premier lot, plus une maintenance annuelle de 14 à 20 % du coût initial. Le prix dépend du nombre de dépôts, du suivi des lots et des dates, du scan de codes-barres et des liens avec les achats et la facturation.',
    sections: [
      sec('Ce qui augmente le budget', 'La traçabilité par lot, la gestion de plusieurs lieux, les inventaires tournants et les intégrations avec la caisse, le e-commerce ou la comptabilité.'),
      sec('Ce qui le réduit', 'Un premier lot limité aux mouvements, aux seuils d’alerte et à l’inventaire, sans optimisation ni prévisions.'),
    ],
    callout: { tone: 'tip', title: 'Mesurer avant', text: 'Comptez les ruptures et le stock dormant sur trois mois : ce sont vos arguments de retour sur investissement.' },
    faq: [faq('Un lecteur de codes-barres est-il nécessaire ?', 'Pas obligatoirement : un smartphone suffit pour de nombreux usages.'), faq('Peut-on reprendre notre stock existant ?', 'Oui, par import des références et des quantités, avec un inventaire de contrôle.')],
    links: [lk('Stock sur-mesure ou tableur', '/comparer/gestion-de-stock-sur-mesure-ou-tableur'), lk('Comment gérer le stock sans rupture', '/questions/comment-gerer-le-stock-sans-rupture'), lk('Automatiser le réapprovisionnement', '/automatiser/reapprovisionnement-stock'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['prix gestion de stock sur mesure', 'coût application stock', 'budget outil de stock', 'devis gestion de stock'],
  },
  'combien-coute-un-tableau-de-bord-sur-mesure': {
    description: 'Combien coûte un tableau de bord sur-mesure : sources de données, indicateurs, alertes, droits. Fourchette du modèle de chiffrage publié.',
    answer: 'Selon notre modèle publié, un tableau de bord sur-mesure se chiffre de 5 000 à 20 000 € pour un premier lot, plus une maintenance annuelle de 14 à 20 % du coût initial. Le prix dépend du nombre de sources de données à relier (chaque intégration entre 1 200 et 2 500 €), du nombre d’indicateurs, des alertes et des droits par profil.',
    sections: [
      sec('Les sources de données', 'La difficulté d’un tableau de bord est rarement l’affichage, mais la fiabilité et l’accès aux données. Chaque source à relier ajoute du temps de connexion et de contrôle.'),
      sec('Le nombre d’indicateurs', 'Cinq à dix indicateurs sur la vue principale suffisent. Multiplier les vues détaillées augmente le budget sans toujours améliorer le pilotage.'),
    ],
    callout: { tone: 'warn', title: 'Définir avant de construire', text: 'Une formule et un responsable par indicateur évitent des corrections coûteuses en cours de projet.' },
    faq: [faq('Peut-on partir d’un fichier Excel ?', 'Oui, comme première source, avant de passer à une saisie dans une application.'), faq('Les chiffres sont-ils en temps réel ?', 'Cela dépend des sources : de quelques minutes à une actualisation quotidienne.')],
    links: [lk('Tableau de bord sur-mesure ou Excel', '/comparer/tableau-de-bord-sur-mesure-ou-excel'), lk('Checklist : indicateurs d’un tableau de bord', '/checklists/indicateurs-d-un-tableau-de-bord'), lk('Dashboard et BI : fiche solution', '/solutions/dashboard-bi'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['prix tableau de bord sur mesure', 'coût dashboard entreprise', 'budget reporting automatique', 'devis tableau de bord'],
  },
  'combien-coute-un-erp-leger-sur-mesure': {
    description: 'Combien coûte un ERP léger sur-mesure : modules, utilisateurs, reprise de données, intégrations. Fourchette du modèle de chiffrage publié.',
    answer: 'Selon notre modèle publié, un ERP léger sur-mesure se chiffre de 5 000 à 20 000 € pour un premier lot, plus une maintenance annuelle de 14 à 20 % du coût initial. Un ERP complet dépasse ce périmètre : le budget annoncé correspond à un premier lot centré sur les modules les plus utiles, comme les ventes, les achats ou le stock.',
    sections: [
      sec('Un premier lot ciblé', 'Mieux vaut démarrer par le flux qui coûte le plus de temps et ajouter les modules ensuite, plutôt que de viser un système complet d’emblée.'),
      sec('La reprise de données', 'L’historique, les référentiels de clients et produits et les écarts à corriger représentent souvent une part importante du travail.'),
    ],
    callout: { tone: 'warn', title: 'Le plafond du premier lot', text: 'Les fourchettes publiées concernent un premier lot ; un périmètre plus large se découpe en plusieurs lots successifs.' },
    faq: [faq('Un ERP léger remplace-t-il tout ?', 'Non : il couvre quelques fonctions clés et se relie aux outils existants, comme la comptabilité.'), faq('Combien de modules prévoir au départ ?', 'Un ou deux, ceux dont les gains sont les plus visibles.')],
    links: [lk('ERP léger sur-mesure : définition', '/questions/qu-est-ce-qu-un-erp-leger-sur-mesure'), lk('ERP léger ou plusieurs outils séparés', '/comparer/erp-leger-ou-plusieurs-outils-separes'), lk('ERP sur-mesure : fiche solution', '/solutions/erp-sur-mesure'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['prix erp léger sur mesure', 'coût erp pme', 'budget erp sur mesure', 'devis erp'],
  },
  'faut-il-un-erp-pour-une-pme': {
    description: 'Faut-il un ERP pour une PME : signes de besoin, alternatives plus légères, risques de surdimensionnement. Un guide de décision honnête.',
    answer: 'Une PME n’a pas forcément besoin d’un ERP complet. Il se justifie quand plusieurs fonctions (ventes, achats, stock, comptabilité) partagent les mêmes données et se ressaisissent d’un outil à l’autre. Sinon, un ou deux outils ciblés, reliés entre eux, coûtent moins et s’adoptent plus vite.',
    sections: [
      sec('Les signes d’un vrai besoin', 'Les mêmes informations sont saisies dans plusieurs outils, les chiffres de deux services ne concordent pas, ou la consolidation prend plusieurs jours chaque mois.'),
      sec('Les alternatives', 'Un outil ciblé sur le flux le plus coûteux, relié à la comptabilité, répond souvent à 80 % du besoin pour une fraction de l’effort. Le périmètre peut s’élargir ensuite.'),
    ],
    callout: { tone: 'tip', title: 'Commencer par le flux douloureux', text: 'Choisissez le processus qui coûte le plus de ressaisies et de retards, puis élargissez.' },
    faq: [faq('Quel est le risque d’un ERP trop gros ?', 'Un outil que personne n’utilise pleinement, avec des coûts d’abonnement et de paramétrage élevés.'), faq('Peut-on viser un ERP plus tard ?', 'Oui : des outils bien reliés et des données propres facilitent une évolution ultérieure.')],
    links: [lk('ERP : définition', '/glossaire/erp'), lk('Faut-il remplacer l’ERP ou le compléter', '/questions/faut-il-remplacer-l-erp-ou-le-completer'), lk('ERP léger ou outils séparés', '/comparer/erp-leger-ou-plusieurs-outils-separes'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['erp pour pme', 'faut-il un erp', 'alternative erp pme', 'erp ou outils séparés'],
  },
  'comment-relier-deux-outils-entre-eux': {
    description: 'Comment relier deux outils entre eux : interface, import et export, fréquence, gestion des erreurs, coût. Les options expliquées simplement.',
    answer: 'Relier deux outils consiste à faire passer automatiquement des données de l’un à l’autre, par une interface (API), un export planifié ou la lecture d’un fichier. Il faut décider du sens des échanges, de l’outil qui fait foi pour chaque donnée, de la fréquence et de la gestion des erreurs.',
    sections: [
      sec('Les trois façons de relier', 'L’interface (API) est la plus propre quand elle existe. L’export planifié convient aux flux quotidiens simples. La lecture de fichiers reste une solution de repli, avec plus de précautions.'),
      sec('Les points de vigilance', 'Les doublons, les formats différents, les échanges ratés qu’il faut pouvoir rejouer et la maintenance quand un outil change d’interface. Une intégration se chiffre de 1 200 à 2 500 €.'),
    ],
    callout: { tone: 'warn', title: 'Une donnée de référence', text: 'Décidez quel outil fait foi pour chaque donnée : sinon les deux versions divergent.' },
    faq: [faq('Faut-il relier tous les outils ?', 'Non : reliez ceux dont la ressaisie coûte du temps ou des erreurs.'), faq('Que se passe-t-il si un outil change ?', 'L’intégration doit être adaptée : prévoyez-le dans la maintenance.')],
    links: [lk('Checklist : relier une application à un autre outil', '/checklists/integration-avec-un-autre-outil'), lk('Intégration par API : définition', '/glossaire/integration-par-api'), lk('Connecteur ou ressaisie', '/comparer/connecteur-ou-ressaisie'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['relier deux outils', 'intégration entre applications', 'connecteur api entreprise', 'synchroniser deux outils'],
  },
  'comment-tester-une-sauvegarde': {
    description: 'Comment vérifier que ses sauvegardes fonctionnent : test de restauration, fréquence, mesure du temps, journal. Une méthode simple pour une application web.',
    answer: 'Une sauvegarde n’est fiable que si elle a été restaurée avec succès. Testez au moins une fois par trimestre la restauration complète sur un environnement séparé, mesurez le temps nécessaire, vérifiez l’intégrité des données et consignez le résultat.',
    sections: [
      sec('Un test simple', 'Restaurez la dernière sauvegarde sur un environnement de test, ouvrez l’application et contrôlez quelques enregistrements récents. Notez la date, la durée et les anomalies.'),
      sec('Ce qu’il faut mesurer', 'Le temps de remise en service et la perte de données réelle, comparés à ce que l’entreprise peut accepter.'),
    ],
    callout: { tone: 'tip', title: 'Un test par trimestre', text: 'La date et la durée du dernier test sont la meilleure preuve de fiabilité de vos sauvegardes.' },
    faq: [faq('Qui doit faire le test ?', 'Le prestataire ou l’hébergeur, avec un compte rendu à l’entreprise.'), faq('Faut-il des copies hors du serveur ?', 'Oui, stockées ailleurs et chiffrées.')],
    links: [lk('Checklist : sauvegarde et plan de reprise', '/checklists/sauvegarde-et-plan-de-reprise'), lk('RPO et RTO : définition', '/glossaire/rpo-rto'), lk('Sauvegarde et reprise : définition', '/glossaire/sauvegarde-et-reprise'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['tester une sauvegarde', 'vérifier les sauvegardes', 'test de restauration', 'sauvegarde application web'],
  },
  'comment-automatiser-les-validations-d-achat': {
    description: 'Comment automatiser les validations d’achat : seuils, circuit, délégations, relances, traçabilité. Une méthode pour réduire les délais sans perdre le contrôle.',
    answer: 'Pour automatiser les validations d’achat, définissez des seuils de montant, un circuit par niveau, des délégations en cas d’absence, des relances automatiques et une trace de chaque décision. Les achats courants de faible montant passent en circuit court, les autres demandent plusieurs validations.',
    sections: [
      sec('Le circuit', 'Le demandeur saisit sa demande, l’application l’envoie au bon valideur selon le montant et la nature, puis la commande part chez le fournisseur et la facture est rapprochée.'),
      sec('Les garde-fous', 'Un budget disponible vérifié avant validation, une pièce jointe obligatoire au-dessus d’un seuil, une alerte sur les montants inhabituels.'),
    ],
    callout: { tone: 'tip', title: 'Réduire les niveaux', text: 'Supprimer un niveau de validation inutile accélère plus que toute automatisation.' },
    faq: [faq('Que faire en cas d’urgence ?', 'Un circuit court avec justification et validation a posteriori.'), faq('Les valideurs peuvent-ils répondre sur mobile ?', 'Oui, en un geste depuis une notification.')],
    links: [lk('Automatiser la validation des achats', '/automatiser/validation-des-achats'), lk('Checklist : automatiser un processus de validation', '/checklists/automatiser-un-processus-de-validation'), lk('Validation multi-niveaux : définition', '/glossaire/validation-multi-niveaux'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['automatiser validation achats', 'circuit de validation des achats', 'workflow achats', 'validation commande fournisseur'],
  },
  'comment-reduire-les-ressaisies-entre-outils': {
    description: 'Comment réduire les ressaisies entre outils : repérer, mesurer, relier, choisir la donnée de référence. Une méthode en quatre étapes.',
    answer: 'Pour réduire les ressaisies, listez les informations recopiées d’un outil à l’autre, mesurez leur fréquence et le temps passé, désignez l’outil de référence pour chaque donnée, puis reliez les outils par import, connecteur ou application. Commencez par les ressaisies les plus fréquentes et les plus fautives.',
    sections: [
      sec('Repérer et mesurer', 'Pendant deux semaines, notez chaque recopie : source, destination, durée. Le calculateur gratuit du site convertit ce temps en coût annuel.'),
      sec('Choisir la bonne solution', 'Un import planifié suffit pour un flux simple, un connecteur pour deux outils qui le permettent, une application dédiée quand le processus entier est à repenser.'),
    ],
    callout: { tone: 'info', title: 'Un calculateur gratuit', text: 'Le calculateur de coût des ressaisies donne un chiffre annuel à partir de vos volumes.' },
    faq: [faq('Toutes les ressaisies doivent-elles disparaître ?', 'Non : seules celles dont le coût dépasse celui de leur suppression.'), faq('Qui décide de l’outil de référence ?', 'Le responsable métier de la donnée, avec l’appui de l’informatique.')],
    links: [lk('Calculateur du coût des ressaisies', '/calculateur-cout-ressaisie'), lk('Ressaisie : définition', '/glossaire/ressaisie'), lk('Connecteur ou ressaisie', '/comparer/connecteur-ou-ressaisie'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['réduire les ressaisies', 'supprimer la double saisie', 'double saisie entre outils', 'éviter la ressaisie'],
  },
  'comment-suivre-les-reclamations-clients': {
    description: 'Comment suivre les réclamations clients : enregistrement, délais, pièces, causes, indicateurs. Un suivi simple et efficace.',
    answer: 'Pour suivre les réclamations, enregistrez chaque dossier avec son client, sa nature et ses pièces, fixez un délai de réponse par gravité, attribuez un responsable, suivez les statuts et analysez les causes par catégorie. L’objectif est de répondre vite et de supprimer les causes qui reviennent.',
    sections: [
      sec('Le dossier minimum', 'Date, client, produit ou service concerné, nature de la réclamation, pièces jointes, responsable, échéance et statut. Une liste de catégories contrôlées rend l’analyse possible.'),
      sec('Du suivi à l’analyse', 'Chaque mois, regardez les trois causes les plus fréquentes et décidez d’une action correctrice. Sans cette analyse, le suivi reste un simple classement.'),
    ],
    callout: { tone: 'tip', title: 'Accuser réception', text: 'Un accusé de réception immédiat réduit les relances, même si la solution arrive plus tard.' },
    faq: [faq('Un tableur suffit-il ?', 'Oui pour quelques dossiers par mois ; au-delà, délais et pièces justifient une application.'), faq('Le client peut-il suivre sa réclamation ?', 'Oui, par un lien de suivi ou un espace dédié.')],
    links: [lk('Remplacer un suivi de réclamations sur tableur', '/remplacer/suivi-des-reclamations-sur-tableur'), lk('Automatiser le traitement des réclamations', '/automatiser/traitement-des-reclamations'), lk('Gestion des demandes de support', '/automatiser/demandes-de-support'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['suivi des réclamations clients', 'gérer les réclamations', 'traitement des litiges clients', 'outil de réclamation'],
  },
  'comment-reduire-la-dependance-a-une-personne-cle': {
    description: 'Comment réduire la dépendance à une personne clé : repérer, documenter, partager les accès, former un suppléant, automatiser. Une méthode pour PME.',
    answer: 'Pour réduire la dépendance à une personne clé, identifiez les tâches qu’elle seule sait faire, documentez-les, placez accès et fichiers au nom de l’entreprise, formez un suppléant et automatisez ce qui repose sur sa mémoire. Un audit annuel des dépendances permet de suivre les progrès.',
    sections: [
      sec('Repérer', 'Pour chaque processus important, demandez : si cette personne est absente deux semaines, que se passe-t-il ? Les réponses dessinent les priorités.'),
      sec('Sécuriser', 'Documentation des procédures, comptes et abonnements au nom de l’entreprise, coffre de mots de passe partagé, suppléant formé. Les calculs cachés dans des fichiers sont intégrés à un outil documenté.'),
    ],
    callout: { tone: 'info', title: 'Un audit gratuit', text: 'L’audit des dépendances aux personnes clés fournit un score et des priorités.' },
    faq: [faq('Faut-il tout documenter ?', 'Non : concentrez-vous sur les tâches critiques et peu fréquentes.'), faq('Un outil peut-il aider ?', 'Oui, en portant les règles dans une application plutôt que dans la tête d’une personne.')],
    links: [lk('Audit des dépendances aux personnes clés', '/audit-dependances-personnes-cles'), lk('Checklist : continuité en cas de départ d’une personne clé', '/checklists/continuite-en-cas-de-depart-d-une-personne-cle'), lk('Mon développeur est parti, que faire', '/questions/mon-developpeur-est-parti-que-faire'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['dépendance personne clé', 'départ d’un salarié clé', 'risque de dépendance', 'continuité d’activité pme'],
  },
  'comment-conduire-le-changement-lors-d-un-nouvel-outil': {
    description: 'Comment conduire le changement lors d’un nouvel outil : sponsor, utilisateurs pilotes, formation, communication, suivi de l’adoption.',
    answer: 'Pour conduire le changement, nommez un sponsor, associez des utilisateurs pilotes dès le cadrage, expliquez ce qui change pour chaque rôle, formez par rôle juste avant la bascule et suivez l’adoption après le lancement. La plupart des échecs viennent de l’adoption, pas de la technique.',
    sections: [
      sec('Avant le lancement', 'Impliquer des utilisateurs dans les choix d’écrans, annoncer la date de bascule à l’avance, préparer des supports courts et désigner un référent par équipe.'),
      sec('Après le lancement', 'Mesurer le taux d’utilisation, recueillir les irritants la première semaine et corriger vite. Les anciens outils sont archivés à une date fixée pour éviter un double usage durable.'),
    ],
    callout: { tone: 'tip', title: 'Un référent par équipe', text: 'Un référent formé en profondeur réduit fortement les sollicitations du prestataire.' },
    faq: [faq('Qui doit porter le changement ?', 'Un sponsor de direction, un chef de projet et des référents dans chaque équipe.'), faq('Que faire face à la résistance ?', 'Écouter les irritants réels, ajuster les écrans et montrer des gains concrets.')],
    links: [lk('Checklist : conduite du changement', '/checklists/conduite-du-changement-nouvel-outil'), lk('Conduite du changement : définition', '/glossaire/conduite-du-changement'), lk('Mesurer l’adoption d’un nouvel outil', '/questions/comment-mesurer-l-adoption-d-un-nouvel-outil'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['conduite du changement outil', 'adoption nouvel outil', 'accompagner les utilisateurs', 'déploiement application'],
  },
  'comment-organiser-la-recette-d-une-application': {
    description: 'Comment organiser la recette d’une application : scénarios, testeurs, anomalies, critères d’acceptation, validation finale.',
    answer: 'Pour organiser la recette, préparez des scénarios fondés sur le travail réel, désignez quelques testeurs représentatifs, centralisez les anomalies avec leur gravité, fixez les critères d’acceptation à l’avance et validez par écrit. Une bonne recette se fait sur un environnement de test avec des données proches du réel.',
    sections: [
      sec('Préparer', 'Écrire des scénarios courts (créer un devis, valider une commande) tirés du quotidien, avec le résultat attendu. Choisir des testeurs de chaque profil d’utilisateur.'),
      sec('Conclure', 'Classer les anomalies en bloquantes, majeures et mineures. Seules les bloquantes retardent la mise en production ; les autres sont planifiées.'),
    ],
    callout: { tone: 'warn', title: 'Des critères écrits', text: 'Sans critères d’acceptation écrits à l’avance, la recette devient une négociation.' },
    faq: [faq('Combien de temps prévoir ?', 'Souvent quelques jours, selon le périmètre et la disponibilité des testeurs.'), faq('Qui valide ?', 'Le responsable métier désigné au cadrage.')],
    links: [lk('Checklist : recette d’une application', '/checklists/recette-d-une-application-web'), lk('Recette : définition', '/glossaire/recette'), lk('Tester une application avant la mise en ligne', '/questions/comment-tester-une-application-avant-la-mise-en-ligne'), lk('Estimer mon budget en 2 minutes', '/offres/estimateur')],
    keywords: ['recette application', 'tests d’acceptation', 'valider une application avant livraison', 'recette utilisateur'],
  },
};
