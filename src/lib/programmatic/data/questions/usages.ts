import type { QuestionData } from '../questions';

const EST = { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' };

export const Q_USAGES: Record<string, QuestionData> = {
  'comment-digitaliser-la-gestion-des-devis': {
    description: 'Comment digitaliser la gestion des devis : modèles, calcul automatique, signature en ligne, relances et suivi du taux de transformation, étape par étape.',
    answer: 'Digitaliser les devis consiste à produire le devis depuis une fiche client et un catalogue, à l’envoyer pour signature en ligne, à relancer automatiquement et à suivre le taux de transformation. On gagne du temps de saisie, on évite les erreurs de chiffrage et on ne perd plus d’affaires par oubli de relance.',
    sections: [
      { title: 'Les cinq étapes', paragraphs: ['Un catalogue de prestations et de prix à jour. Un modèle de devis aux couleurs de l’entreprise. Un calcul automatique des totaux, remises et taxes. Une signature électronique. Un suivi des statuts avec relances.'] },
      { title: 'Par où commencer', paragraphs: ['Par le suivi : un tableau des devis envoyés avec leur statut et leur prochaine relance suffit à récupérer des affaires. La génération automatique vient ensuite, quand le catalogue est stable.'] },
    ],
    list: { title: 'Indicateurs à suivre', items: ['Nombre de devis envoyés par mois', 'Taux de transformation en montant et en nombre', 'Délai moyen de réponse au client', 'Motifs de perte'] },
    callout: { tone: 'tip', title: 'Démarrage gratuit', text: 'Le modèle Excel de suivi des devis permet de structurer le suivi avant d’investir dans un outil.' },
    faq: [
      { q: 'La signature électronique est-elle valable ?', a: 'Oui, pour la plupart des devis commerciaux, avec un niveau adapté à l’enjeu. Vérifiez avec votre conseil pour les cas particuliers.' },
      { q: 'Peut-on relier le devis à la facture ?', a: 'Oui : le devis accepté devient une commande puis une facture sans ressaisie.' },
    ],
    links: [{ label: 'Modèle Excel : suivi des devis', href: '/modeles/suivi-des-devis' }, { label: 'Automatiser la génération de devis', href: '/automatiser/generation-de-devis' }, { label: 'Automatiser la relance de devis', href: '/automatiser/relance-de-devis' }, EST],
    keywords: ['digitaliser les devis', 'gestion des devis en ligne', 'devis automatique entreprise', 'signature électronique devis'],
  },
  'comment-suivre-les-factures-impayees': {
    description: 'Comment suivre et relancer les factures impayées : échéancier, relances graduées, pénalités de retard, indemnité forfaitaire et automatisation.',
    answer: 'Suivez chaque facture avec sa date d’échéance, relancez dès le lendemain par un message courtois, puis à intervalles fixes avec un ton plus ferme, et appliquez les pénalités prévues à vos conditions. Un échéancier visible et des relances automatiques réduisent fortement les retards sans dégrader la relation.',
    sections: [
      { title: 'Une séquence de relance simple', paragraphs: ['Rappel amical après l’échéance, deuxième relance avec la facture jointe, mise en demeure écrite si nécessaire. Chaque message est daté et conservé. Appelez par téléphone les montants importants.'] },
      { title: 'Ce que prévoit la réglementation', paragraphs: ['Entre professionnels, les conditions de règlement mentionnent des pénalités de retard et l’indemnité forfaitaire de 40 € pour frais de recouvrement. Vérifiez la rédaction exacte avec votre conseil.'] },
    ],
    callout: { tone: 'tip', title: 'Outils gratuits', text: 'Le calculateur de pénalités de retard et le modèle Excel de relance donnent une base immédiate avant d’automatiser.' },
    faq: [
      { q: 'Quand faut-il relancer ?', a: 'Dès le lendemain de l’échéance : plus on attend, plus le recouvrement est difficile.' },
      { q: 'Peut-on automatiser sans froisser les clients ?', a: 'Oui, avec un ton courtois, un contact nommé et des exceptions pour les clients stratégiques.' },
    ],
    links: [{ label: 'Calculateur de pénalités de retard', href: '/calculateur-penalites-retard-paiement' }, { label: 'Modèle Excel : relance des factures impayées', href: '/modeles/relance-factures-impayees' }, { label: 'Automatiser la relance des factures impayées', href: '/automatiser/relance-factures-impayees' }],
    keywords: ['relancer les factures impayées', 'suivi des impayés', 'relance client retard de paiement', 'pénalités de retard facture'],
  },
  'comment-centraliser-les-informations-clients': {
    description: 'Comment centraliser les informations clients : fiche unique, historique des échanges, droits d’accès et RGPD. Méthode pour sortir des fichiers dispersés.',
    answer: 'Pour centraliser les informations clients, créez une fiche unique par client qui regroupe contacts, échanges, devis, commandes, factures et documents, avec un historique daté. Chacun la consulte au même endroit, avec des droits adaptés. Les doublons sont fusionnés et chaque donnée a une source.',
    sections: [
      { title: 'Les étapes', paragraphs: ['Inventorier les fichiers et boîtes qui contiennent des informations clients. Définir les champs utiles et ceux qu’il faut éviter de stocker. Nettoyer les doublons. Importer dans un outil unique. Désigner un responsable de la qualité des données.'] },
      { title: 'RGPD', paragraphs: ['Chaque information personnelle doit avoir une finalité, une durée de conservation et un accès limité. Un registre simple documente ces choix.'] },
    ],
    callout: { tone: 'info', title: 'Un résultat mesurable', text: 'Vous savez qu’elle fonctionne quand plus personne ne demande « qui a le dernier fichier ? » et que l’historique d’un client se lit en une minute.' },
    faq: [
      { q: 'Combien de temps pour centraliser ?', a: 'De quelques jours pour un tableur bien tenu à quelques semaines pour plusieurs sources, nettoyage compris.' },
      { q: 'Faut-il tout garder ?', a: 'Non : conservez ce qui est utile et légalement justifié, supprimez le reste.' },
    ],
    links: [{ label: 'Micro-CRM sur-mesure', href: '/solutions/micro-crm-sur-mesure' }, { label: 'Modèle Excel : clients et affaires', href: '/modeles/suivi-des-clients-et-affaires' }, { label: 'Modèle Excel : registre RGPD', href: '/modeles/registre-des-traitements-rgpd' }],
    keywords: ['centraliser les informations clients', 'fiche client unique', 'base clients entreprise', 'organiser ses données clients'],
  },
  'comment-suivre-un-chantier-en-temps-reel': {
    description: 'Comment suivre un chantier en temps réel : avancement, heures, matériel, photos, réserves et marge. Méthode et outils pour une entreprise du bâtiment.',
    answer: 'Pour suivre un chantier en temps réel, saisissez sur place l’avancement, les heures, le matériel posé et les photos depuis un téléphone, et comparez-les au budget prévu. Le conducteur de travaux voit la marge en cours de route, pas à la fin. Les réserves sont suivies jusqu’à leur levée.',
    sections: [
      { title: 'Ce qu’il faut remonter du terrain', paragraphs: ['Les heures par personne, les fournitures consommées, les photos datées, les anomalies, les validations du client. Une saisie en moins d’une minute décide de l’adoption par les équipes.'] },
      { title: 'Ce qu’il faut piloter au bureau', paragraphs: ['L’écart entre budget et réel par poste, le planning des équipes, les situations de travaux à facturer, les réserves ouvertes et les échéances de levée.'] },
    ],
    callout: { tone: 'tip', title: 'Application mobile ou web ?', text: 'Une application web installable sur téléphone suffit pour la plupart des chantiers : un seul développement, accessible partout.' },
    faq: [
      { q: 'Faut-il une connexion sur le chantier ?', a: 'Une saisie hors ligne avec synchronisation ensuite est possible pour les zones mal couvertes.' },
      { q: 'Comment éviter la double saisie ?', a: 'En reliant l’outil de chantier à la facturation : les heures et fournitures alimentent les situations.' },
    ],
    links: [{ label: 'Outil de gestion de chantier et BTP', href: '/solutions/application-chantier-btp' }, { label: 'Application web pour une entreprise du bâtiment', href: '/metiers/entreprise-generale-du-batiment' }, { label: 'PWA ou application native', href: '/comparer/pwa-ou-application-native' }],
    keywords: ['suivi de chantier temps réel', 'application suivi de chantier', 'gestion de chantier btp', 'suivre la rentabilité d’un chantier'],
  },
  'comment-gerer-un-planning-d-interventions': {
    description: 'Comment gérer un planning d’interventions : affectation, zones, compétences, urgences et comptes rendus. Méthode pour passer du tableau blanc à un outil partagé.',
    answer: 'Un planning d’interventions fiable repose sur une vue unique des techniciens, de leurs compétences et de leurs zones, avec des créneaux calculés selon la durée et le trajet. Les urgences se glissent en voyant l’effet sur le reste, et chaque intervention se clôt par un compte rendu daté, avec photos si besoin.',
    sections: [
      { title: 'Les critères d’affectation', paragraphs: ['Compétence requise, disponibilité, zone, matériel embarqué, historique du client. Un bon planning les combine pour limiter les trajets et les retours.'] },
      { title: 'Gérer l’imprévu', paragraphs: ['Une urgence décale d’autres rendez-vous : l’outil doit proposer qui peut la prendre et prévenir les clients touchés. Sans cela, le planning revient au téléphone.'] },
    ],
    callout: { tone: 'info', title: 'Un gain visible vite', text: 'La réduction des trajets et des oublis de rendez-vous se constate en quelques semaines, avant même d’automatiser le reste.' },
    faq: [
      { q: 'Le client peut-il suivre son rendez-vous ?', a: 'Oui : confirmation, rappel par message et suivi de l’arrivée du technicien.' },
      { q: 'Comment lier planning et facturation ?', a: 'Le compte rendu validé génère la facture, avec les pièces et heures saisies sur place.' },
    ],
    links: [{ label: 'Automatiser le dispatch des interventions', href: '/automatiser/dispatch-interventions' }, { label: 'Application web pour un plombier-chauffagiste', href: '/metiers/plombier-chauffagiste' }, { label: 'Application mobile métier', href: '/solutions/application-mobile-metier' }],
    keywords: ['planning d’interventions', 'gestion des techniciens', 'planification des interventions', 'planning terrain application'],
  },
  'comment-gerer-le-stock-sans-rupture': {
    description: 'Comment gérer son stock sans rupture ni surstock : seuils, délais fournisseurs, inventaire tournant et alertes. Méthode pour une PME.',
    answer: 'Pour éviter ruptures et surstock, fixez pour chaque référence un seuil d’alerte (consommation par jour multipliée par le délai du fournisseur, plus une marge), mettez le stock à jour à chaque mouvement et comptez par roulement. Une alerte déclenche la commande avant la rupture, et un suivi des écarts corrige les erreurs.',
    sections: [
      { title: 'Les trois réglages qui comptent', paragraphs: ['Le seuil d’alerte par référence, la quantité de réapprovisionnement et le délai fournisseur. Revoyez-les chaque trimestre selon la consommation réelle.'] },
      { title: 'L’inventaire tournant', paragraphs: ['Plutôt qu’un inventaire annuel qui arrête l’activité, comptez chaque semaine un petit lot de références. Les écarts sont repérés et corrigés au fil de l’eau.'] },
    ],
    callout: { tone: 'tip', title: 'Un point de départ', text: 'Le modèle Excel de suivi de stock calcule la valeur du stock et signale les références sous leur seuil.' },
    faq: [
      { q: 'Comment réduire le surstock ?', a: 'En identifiant les références qui ne tournent plus et en ajustant les quantités commandées.' },
      { q: 'Quand passer du tableur à un outil ?', a: 'Quand les mouvements sont nombreux, que plusieurs personnes les saisissent ou que les écarts se multiplient.' },
    ],
    links: [{ label: 'Modèle Excel : suivi de stock', href: '/modeles/suivi-de-stock' }, { label: 'Automatiser le réapprovisionnement', href: '/automatiser/reapprovisionnement-stock' }, { label: 'Automatiser l’inventaire tournant', href: '/automatiser/inventaire-tournant' }],
    keywords: ['gérer son stock', 'éviter les ruptures de stock', 'seuil d’alerte stock', 'inventaire tournant'],
  },
  'comment-suivre-le-temps-passe-par-projet': {
    description: 'Comment suivre le temps passé par projet : saisie des heures, budget d’heures, facturation et rentabilité. Méthode pour une agence ou un bureau d’études.',
    answer: 'Suivez le temps par projet en faisant saisir les heures chaque jour sur une liste de projets, en les comparant au budget d’heures vendu et en distinguant le facturable du non-facturable. Vous voyez ainsi les dérives pendant le projet et vous facturez au réel. Une saisie en moins d’une minute conditionne l’adoption.',
    sections: [
      { title: 'Rendre la saisie légère', paragraphs: ['Peu de champs, des projets favoris, un rappel en fin de journée. Plus la saisie est lourde, plus les heures sont reconstituées de mémoire, donc fausses.'] },
      { title: 'Ce que l’on pilote ensuite', paragraphs: ['L’avancement du budget d’heures, la rentabilité par projet et par client, la charge de chaque personne, les prestations qui dérivent systématiquement et doivent être rechiffrées.'] },
    ],
    callout: { tone: 'tip', title: 'Pour commencer', text: 'Le modèle Excel de suivi des heures par projet et celui de calcul de rentabilité donnent une base avant d’automatiser.' },
    faq: [
      { q: 'Faut-il suivre le temps de tout le monde ?', a: 'Pour la facturation et la rentabilité, oui pour les équipes productives. Le but est le pilotage, pas le contrôle.' },
      { q: 'Comment facturer à partir des heures ?', a: 'Les heures validées alimentent la facture, avec le détail par tâche si le client le demande.' },
    ],
    links: [{ label: 'Modèle Excel : heures par projet', href: '/modeles/suivi-des-heures-par-projet' }, { label: 'Modèle Excel : rentabilité par projet', href: '/modeles/calcul-de-rentabilite-par-projet' }, { label: 'Automatiser le suivi de rentabilité par projet', href: '/automatiser/suivi-de-rentabilite-projets' }],
    keywords: ['suivi du temps par projet', 'feuille de temps entreprise', 'rentabilité par projet', 'suivre les heures facturables'],
  },
  'comment-dematerialiser-les-documents-de-l-entreprise': {
    description: 'Comment dématérialiser les documents de l’entreprise : numérisation, classement, recherche, droits, conservation et signature. Méthode progressive pour une PME.',
    answer: 'Dématérialiser, c’est numériser les documents utiles, les classer selon des règles simples (type, client, date), les rendre faciles à retrouver et gérer qui peut les voir. Commencez par un flux précis (factures, contrats, dossiers salariés) plutôt que par tout l’historique, et prévoyez les durées de conservation.',
    sections: [
      { title: 'Choisir par où commencer', paragraphs: ['Le flux qui génère le plus de recherches ou de retards : factures fournisseurs, contrats clients, dossiers du personnel. Mettez-y en place un classement automatique et une recherche efficace.'] },
      { title: 'Conservation et preuve', paragraphs: ['Les durées de conservation varient selon le type de document. Un outil de gestion documentaire peut les appliquer et garder la preuve de la signature et de la date.'] },
    ],
    callout: { tone: 'info', title: 'Vérifiez avec votre conseil', text: 'Les exigences de conservation et de valeur probante dépendent du type de document ; faites-les valider par votre expert-comptable ou juriste.' },
    faq: [
      { q: 'Faut-il numériser tout l’historique ?', a: 'Non : numérisez à partir de maintenant, et l’ancien seulement à mesure des besoins.' },
      { q: 'Comment retrouver un document ?', a: 'Par des champs (client, type, date) et la recherche dans le texte quand c’est possible.' },
    ],
    links: [{ label: 'GED et gestion documentaire sur-mesure', href: '/solutions/gestion-documentaire-ged' }, { label: 'Qu’est-ce qu’une GED ?', href: '/questions/qu-est-ce-qu-une-gestion-electronique-de-documents' }, { label: 'Automatiser l’archivage des documents', href: '/automatiser/archivage-des-documents' }],
    keywords: ['dématérialiser les documents', 'numériser les documents entreprise', 'gestion documentaire pme', 'classement documents entreprise'],
  },
  'comment-suivre-les-contrats-et-leurs-echeances': {
    description: 'Comment suivre les contrats et leurs échéances : registre, préavis, alertes de renouvellement et archivage. Méthode pour ne plus rater une date.',
    answer: 'Listez tous vos contrats dans un registre unique avec leur date d’échéance, leur préavis et leur montant, et calculez la date limite de résiliation. Des alertes préviennent assez tôt pour décider de reconduire ou de renégocier. Le contrat signé est rattaché à sa fiche pour retrouver la clause en un clic.',
    sections: [
      { title: 'Ce que contient un bon registre', paragraphs: ['Contrepartie, objet, dates de début et d’échéance, préavis, reconduction tacite ou non, montant, responsable interne et lien vers le document signé.'] },
      { title: 'Pourquoi c’est rentable', paragraphs: ['Les reconductions subies et les abonnements oubliés coûtent chaque année. Une revue trimestrielle des échéances à venir permet de renégocier ou de résilier à temps.'] },
    ],
    callout: { tone: 'tip', title: 'Un modèle prêt', text: 'Le modèle Excel de suivi des contrats calcule la date limite de résiliation et signale celles qui approchent.' },
    faq: [
      { q: 'Qui doit suivre les contrats ?', a: 'Un responsable identifié, avec un suppléant, pour que les dates ne dépendent pas d’une seule personne.' },
      { q: 'Peut-on automatiser les alertes ?', a: 'Oui : des rappels envoyés au responsable avant chaque date limite.' },
    ],
    links: [{ label: 'Modèle Excel : contrats et échéances', href: '/modeles/suivi-des-contrats-et-echeances' }, { label: 'Automatiser le renouvellement de contrats', href: '/automatiser/renouvellement-de-contrats' }, { label: 'Application web pour le responsable juridique', href: '/pour/responsable-juridique' }],
    keywords: ['suivi des contrats', 'échéancier de contrats', 'gestion des contrats entreprise', 'préavis de résiliation'],
  },
  'comment-gerer-les-demandes-de-conges-et-d-absences': {
    description: 'Comment gérer les demandes de congés et d’absences : demande en ligne, validation, soldes, calendrier d’équipe et conformité. Méthode pour une PME.',
    answer: 'Centralisez les demandes dans un circuit simple : le salarié demande en ligne, son responsable valide en voyant le calendrier de l’équipe, le solde se met à jour et le planning est ajusté. L’outil évite les demandes perdues, les chevauchements et les erreurs de décompte, et garde l’historique.',
    sections: [
      { title: 'Les règles à définir', paragraphs: ['Les types d’absences, les délais de prévenance, le nombre de personnes absentes simultanément, qui valide et qui remplace en cas d’absence du validateur.'] },
      { title: 'Ce qu’apporte l’outil', paragraphs: ['Un calendrier d’équipe visible, des soldes fiables, des alertes de chevauchement et une trace des décisions. Les données alimentent aussi la paie.'] },
    ],
    callout: { tone: 'tip', title: 'Démarrage gratuit', text: 'Le modèle Excel de suivi des congés calcule les jours ouvrés et met en évidence les demandes en attente.' },
    faq: [
      { q: 'Le décompte est-il automatique ?', a: 'Oui si les règles (acquisition, jours fériés, fractionnement) sont paramétrées avec soin ; à valider avec votre conseil.' },
      { q: 'Le salarié voit-il son solde ?', a: 'Oui, en temps réel, ce qui réduit les questions au service RH.' },
    ],
    links: [{ label: 'Modèle Excel : suivi des congés', href: '/modeles/suivi-des-conges' }, { label: 'Automatiser les demandes de congés', href: '/automatiser/demandes-de-conges' }, { label: 'Application web pour le DRH', href: '/pour/directeur-des-ressources-humaines' }],
    keywords: ['gestion des congés', 'demande de congés en ligne', 'suivi des absences', 'calendrier d’équipe congés'],
  },
  'comment-mettre-en-place-un-reporting-fiable': {
    description: 'Comment mettre en place un reporting fiable : choix des indicateurs, sources uniques, automatisation et diffusion. Méthode pour sortir des tableaux faits à la main.',
    answer: 'Un reporting fiable repose sur peu d’indicateurs liés à des décisions, tirés d’une source unique de données et produits automatiquement à date fixe. Chaque chiffre a une définition écrite et un responsable. En supprimant la consolidation à la main, on gagne du temps et on évite les chiffres contradictoires.',
    sections: [
      { title: 'Définir avant de construire', paragraphs: ['Quels chiffres, pour quelles décisions, avec quelle définition exacte (chiffre d’affaires facturé ou encaissé, marge avant ou après frais). Sans définition partagée, deux personnes obtiennent deux résultats.'] },
      { title: 'Automatiser la chaîne', paragraphs: ['Collecte depuis les outils, calcul, mise en page, diffusion aux destinataires. Le reporting arrive sans que personne n’y passe la nuit.'] },
    ],
    callout: { tone: 'info', title: 'Gain typique', text: 'Le temps de consolidation hebdomadaire disparaît et les réunions portent sur les décisions plutôt que sur les chiffres.' },
    faq: [
      { q: 'Combien d’indicateurs ?', a: 'Cinq à dix suffisent pour un tableau de bord de direction.' },
      { q: 'Et si les données sont dans plusieurs outils ?', a: 'On les relie par des connecteurs vers une base commune : l’intégration est le principal poste de coût.' },
    ],
    links: [{ label: 'Automatiser le reporting commercial', href: '/automatiser/reporting-commercial' }, { label: 'Qu’est-ce qu’un tableau de bord ?', href: '/questions/qu-est-ce-qu-un-tableau-de-bord' }, { label: 'Remplacer un reporting fait main', href: '/remplacer/reporting-fait-main' }],
    keywords: ['reporting fiable', 'automatiser le reporting', 'reporting pme', 'indicateurs de gestion'],
  },
};
