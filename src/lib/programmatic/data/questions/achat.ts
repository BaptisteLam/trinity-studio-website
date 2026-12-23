import type { QuestionData } from '../questions';

const EST = { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' };
const sec = (title: string, ...paragraphs: string[]) => ({ title, paragraphs });
const faq = (q: string, a: string) => ({ q, a });
const lk = (label: string, href: string) => ({ label, href });

export const Q_ACHAT: Record<string, QuestionData> = {
  'combien-coute-un-crm-sur-mesure': {
    description: 'Combien coûte un CRM sur-mesure pour une PME : fourchette de budget, ce qui fait varier le prix, maintenance annuelle et comparaison avec un abonnement.',
    answer: 'Dans notre modèle de chiffrage publié, un CRM sur-mesure se situe entre 5 000 et 20 000 € pour un premier lot, avec une maintenance annuelle de 14 à 20 % du coût initial. Le prix varie surtout avec le nombre d’intégrations (1 200 à 2 500 € chacune), de profils d’utilisateurs et de règles propres à votre cycle de vente.',
    sections: [
      sec('Ce qui fait varier le prix', 'Le nombre d’utilisateurs et de profils de droits, les étapes de votre cycle de vente, les documents à générer (devis, contrats), les connexions à la messagerie, à la comptabilité ou à d’autres outils, et le volume de données à reprendre. Un pipeline simple avec relances coûte nettement moins qu’un CRM relié à trois outils.'),
      sec('Sur-mesure ou abonnement', 'Un abonnement est rapide à démarrer et sans investissement initial. Sur trois à cinq ans, le coût cumulé par utilisateur peut dépasser un développement unique, surtout au-delà d’une quinzaine de comptes. Le sur-mesure prend aussi l’avantage quand votre cycle de vente ne rentre pas dans les étapes standards.'),
    ],
    callout: { tone: 'tip', title: 'Pour comparer honnêtement', text: 'Additionnez sur cinq ans les licences, les modules payants, les intégrations et le temps perdu en contournements, puis comparez au coût d’un premier lot plus la maintenance.' },
    faq: [faq('Le prix inclut-il l’hébergement ?', 'L’hébergement en France est prévu avec une maintenance annuelle, qui couvre aussi les mises à jour de sécurité.'), faq('Peut-on commencer petit ?', 'Oui, un premier lot sur le pipeline et les relances se livre en quelques semaines, les modules suivants s’ajoutent ensuite.')],
    links: [EST, lk('CRM sur-mesure ou CRM du marché', '/questions/crm-sur-mesure-ou-crm-du-marche'), lk('Micro-CRM sur-mesure', '/solutions/micro-crm-sur-mesure'), lk('CRM sur-mesure : fiche solution', '/solutions/crm-b2b-sur-mesure')],
    keywords: ['prix crm sur mesure', 'combien coûte un crm sur mesure', 'budget crm pme', 'coût développement crm'],
  },
  'combien-coute-un-intranet-d-entreprise': {
    description: 'Combien coûte un intranet d’entreprise sur-mesure : budget, facteurs de prix, hébergement, maintenance et alternatives à un outil collaboratif du marché.',
    answer: 'Selon notre modèle publié, un intranet sur-mesure représente de 5 000 à 20 000 € pour un premier lot, plus une maintenance de 14 à 20 % par an. Le budget dépend du nombre de services, des droits d’accès, des outils reliés (annuaire, GED) et du volume de contenus à reprendre.',
    sections: [
      sec('Ce qui pèse dans le budget', 'La connexion à l’annuaire de l’entreprise, le nombre de profils de droits, les formulaires et workflows internes, la reprise de documents existants et les intégrations avec la messagerie ou la paie. Un intranet de contenu simple est plus rapide qu’un intranet qui porte aussi des demandes et des validations.'),
      sec('Quand préférer un outil du marché', 'Si le besoin se limite à partager des actualités et des documents, un outil collaboratif du marché suffit souvent. Le sur-mesure se justifie quand les droits par service, les formulaires ou les validations propres à l’entreprise sont au cœur du besoin.'),
    ],
    callout: { tone: 'info', title: 'L’adoption avant la technique', text: 'Un intranet n’a de valeur que s’il est tenu à jour : prévoyez un responsable de contenu dès le cadrage.' },
    faq: [faq('Faut-il un intranet de plus de 100 personnes ?', 'Pas nécessairement : dès que l’information circule mal par e-mail, un intranet simple apporte de la valeur, quelle que soit la taille.'), faq('Peut-on y brancher notre annuaire ?', 'Oui, la connexion à l’annuaire permet une authentification unique et des droits suivant l’organisation.')],
    links: [EST, lk('Qu’est-ce qu’un intranet ?', '/questions/qu-est-ce-qu-un-intranet'), lk('Intranet sur-mesure ou outil collaboratif', '/comparer/intranet-sur-mesure-ou-outil-collaboratif'), lk('Intranet d’entreprise : fiche solution', '/solutions/intranet-entreprise')],
    keywords: ['prix intranet entreprise', 'combien coûte un intranet', 'budget intranet sur mesure', 'coût intranet pme'],
  },
  'combien-coute-un-portail-client': {
    description: 'Combien coûte un portail client B2B sur-mesure : fourchette de prix, intégrations, droits d’accès, maintenance et retour sur investissement.',
    answer: 'Un portail client B2B sur-mesure se chiffre, dans notre modèle publié, entre 5 000 et 20 000 € pour un premier lot, avec une maintenance annuelle de 14 à 20 %. Les facteurs principaux sont le nombre de fonctions (commandes, factures, documents, demandes), les connexions aux outils internes et la gestion des droits par client.',
    sections: [
      sec('Les fonctions qui comptent', 'Consultation des commandes et des factures, dépôt de documents, demandes de service, suivi de livraison. Chaque fonction qui lit les données internes suppose une intégration. Commencer par les deux ou trois demandes les plus fréquentes limite le budget et accélère l’adoption.'),
      sec('Le bénéfice à mesurer', 'Le portail réduit les appels et e-mails de suivi, accélère les paiements et améliore l’image de sérieux. Mesurez avant le projet le nombre de demandes de suivi par semaine et le temps passé à y répondre : c’est la base du retour sur investissement.'),
    ],
    callout: { tone: 'tip', title: 'Droits d’accès', text: 'Chaque client ne voit que ses propres données : ce principe se conçoit dès le cadrage car il structure la base de données.' },
    faq: [faq('Faut-il que les clients installent quelque chose ?', 'Non : le portail s’utilise dans un navigateur, avec une double authentification possible.'), faq('Combien de clients peut-il supporter ?', 'Autant que nécessaire : le dimensionnement se discute au cadrage selon le volume attendu.')],
    links: [EST, lk('Qu’est-ce qu’un portail client B2B ?', '/questions/qu-est-ce-qu-un-portail-client-b2b'), lk('Portail client ou échanges par e-mail', '/comparer/portail-client-ou-echanges-par-e-mail'), lk('Portail client B2B : fiche solution', '/solutions/portail-client-b2b')],
    keywords: ['prix portail client', 'combien coûte un portail client b2b', 'budget extranet client', 'coût espace client sur mesure'],
  },
  'combien-coute-une-application-mobile-metier': {
    description: 'Combien coûte une application mobile métier pour des équipes de terrain : budget indicatif, web installable ou native, hors connexion, maintenance.',
    answer: 'Une application mobile métier se chiffre, dans notre modèle publié, entre 5 000 et 20 000 € pour un premier lot. Dans la plupart des cas, une application web installable suffit et coûte moins cher qu’une application native. Les facteurs de prix sont le mode hors connexion, la capture de photos et de signatures, et les intégrations.',
    sections: [
      sec('Web installable ou native', 'Une application web installable sur téléphone couvre la saisie, les photos, les signatures et une grande partie des besoins de terrain. Une application native se justifie pour des capteurs particuliers ou des usages très gourmands. Le choix se fait au cadrage, à partir des usages réels.'),
      sec('Le hors connexion', 'Les caves, chantiers et zones rurales sont souvent mal couverts. Un mode hors connexion, avec synchronisation au retour du réseau, ajoute du travail mais évite les saisies perdues. Il est à décider dès le départ car il influence la conception.'),
    ],
    callout: { tone: 'tip', title: 'Pensez au terrain d’abord', text: 'Des écrans courts et de gros boutons valent mieux qu’une reproduction de l’écran de bureau.' },
    faq: [faq('Faut-il publier l’application sur les magasins ?', 'Pas pour une application web installable. Une publication est possible pour une application native.'), faq('Combien d’utilisateurs peut-elle supporter ?', 'Le dimensionnement se discute au cadrage, selon le nombre d’équipes et de saisies.')],
    links: [EST, lk('Application web ou application mobile', '/questions/application-web-ou-application-mobile'), lk('PWA ou application native', '/comparer/pwa-ou-application-native'), lk('Application mobile métier : fiche solution', '/solutions/application-mobile-metier')],
    keywords: ['prix application mobile métier', 'combien coûte une application terrain', 'budget application mobile entreprise', 'coût pwa métier'],
  },
  'combien-coute-un-outil-de-facturation-sur-mesure': {
    description: 'Combien coûte un outil de facturation et de devis sur-mesure : budget, facture électronique, intégration comptable, comparaison avec un abonnement.',
    answer: 'Un outil de devis et de facturation sur-mesure se situe, dans notre modèle publié, entre 5 000 et 20 000 € pour un premier lot, avec une maintenance annuelle de 14 à 20 %. Les facteurs sont les règles de prix, le lien avec la comptabilité, la facturation récurrente et les obligations de facture électronique applicables.',
    sections: [
      sec('Quand le sur-mesure se justifie', 'Un outil du marché suffit pour une facturation simple. Le sur-mesure est pertinent quand les prix dépendent de règles complexes (barèmes, remises, temps passé), quand la facture découle d’un processus métier (intervention, livraison) ou quand la relance doit s’appuyer sur vos propres règles.'),
      sec('La facture électronique', 'La réforme de la facturation électronique impose progressivement des formats et des échanges via des plateformes. Le calendrier dépend de la taille de l’entreprise : vérifiez les échéances auprès des sources officielles et prévoyez cette exigence dans le cahier des charges.'),
    ],
    callout: { tone: 'warn', title: 'Vérifiez la conformité', text: 'Faites valider les mentions et les formats par votre expert-comptable avant la mise en production.' },
    faq: [faq('L’outil se relie-t-il à la comptabilité ?', 'Oui, par un connecteur ou un export, selon l’outil de comptabilité utilisé.'), faq('Peut-on automatiser les relances ?', 'Oui : séquences graduées, calcul des pénalités et suspension en cas de litige.')],
    links: [EST, lk('Facture électronique : définition', '/glossaire/facture-electronique'), lk('Automatiser la facturation récurrente', '/automatiser/facturation-recurrente'), lk('Outil de facturation : fiche solution', '/solutions/application-facturation')],
    keywords: ['prix outil facturation sur mesure', 'combien coûte un outil de facturation', 'budget application devis facture', 'coût facturation sur mesure'],
  },
  'comment-automatiser-la-facturation-d-une-pme': {
    description: 'Comment automatiser la facturation d’une PME : sources de données, règles de prix, envoi, relances, rapprochement et pièges à éviter.',
    answer: 'Pour automatiser la facturation, partez de la source de la facture (commande, livraison, heures validées), formalisez les règles de prix, générez la facture sans ressaisie, envoyez-la automatiquement et programmez les relances. Commencez par la catégorie de factures la plus fréquente ou la plus sujette à erreur.',
    sections: [
      sec('Les quatre étapes', 'Définir la source de chaque facture, écrire les règles de prix et les cas particuliers, automatiser la génération et l’envoi, puis les relances et le rapprochement avec les encaissements. Chaque étape supprime des ressaisies et des oublis.'),
      sec('Les pièges', 'Automatiser sans avoir clarifié les règles de prix, oublier les cas particuliers, séparer facturation et relances dans deux outils, ou ne pas prévoir la validation d’une personne pour les montants sensibles.'),
    ],
    callout: { tone: 'tip', title: 'Commencez par un cas', text: 'Une catégorie de factures bien automatisée apporte plus qu’une automatisation complète mais approximative.' },
    faq: [faq('Faut-il changer notre outil de comptabilité ?', 'Non : les factures émises lui sont transmises par un connecteur ou un export.'), faq('Quel gain attendre ?', 'Mesurez le temps actuel de facturation et le nombre de factures corrigées, puis comparez après trois mois.')],
    links: [lk('Automatiser la facturation récurrente', '/automatiser/facturation-recurrente'), lk('Automatiser la relance des factures impayées', '/automatiser/relance-factures-impayees'), lk('Application web pour le responsable facturation', '/pour/responsable-facturation'), lk('Calculateur du coût de la ressaisie', '/calculateur-cout-ressaisie')],
    keywords: ['automatiser la facturation', 'facturation automatique pme', 'automatisation facture', 'génération automatique de factures'],
  },
  'comment-automatiser-les-relances-clients': {
    description: 'Comment automatiser les relances clients : devis, factures, documents manquants. Séquences, ton, exceptions et suivi des résultats.',
    answer: 'Pour automatiser les relances clients, définissez l’événement qui les déclenche (devis sans réponse, facture échue, pièce manquante), une séquence graduée avec un ton adapté, des exceptions (litige, promesse de paiement) et une alerte à la personne responsable en cas d’absence de réponse.',
    sections: [
      sec('Construire une séquence', 'Un premier rappel courtois, un second plus direct, puis une alerte au responsable pour un appel. Chaque relance mentionne la pièce concernée et propose une action simple. Les délais s’adaptent à l’usage du secteur.'),
      sec('Les exceptions', 'Un client en litige ou ayant promis un paiement ne doit pas recevoir la même séquence. Prévoyez des statuts qui suspendent les relances, et gardez une trace de chaque envoi.'),
    ],
    callout: { tone: 'info', title: 'Messages et règles', text: 'Les messages doivent respecter les règles applicables à la communication avec les clients : à faire valider avec votre conseil.' },
    faq: [faq('Faut-il relancer tous les clients de la même manière ?', 'Non : un client historique et un nouveau prospect méritent des tons et des rythmes différents.'), faq('Comment mesurer l’efficacité ?', 'Par le taux de réponse après chaque relance et le délai moyen d’encaissement.')],
    links: [lk('Automatiser la relance de devis', '/automatiser/relance-de-devis'), lk('Automatiser la relance des factures impayées', '/automatiser/relance-factures-impayees'), lk('Modèle : relance des factures impayées', '/modeles/relance-factures-impayees'), lk('Relance automatique : définition', '/glossaire/relance-automatique')],
    keywords: ['automatiser relances clients', 'relance automatique devis', 'relance automatique facture', 'séquence de relance'],
  },
  'comment-creer-un-portail-client-pour-ses-clients-b2b': {
    description: 'Comment créer un portail client B2B : fonctions à prévoir, droits d’accès, intégrations, étapes du projet et mesure de l’adoption.',
    answer: 'Pour créer un portail client B2B, identifiez les deux ou trois demandes de suivi les plus fréquentes, définissez les données que chaque client peut voir, reliez le portail à vos outils internes, puis livrez un premier lot à un petit groupe de clients avant de l’ouvrir à tous.',
    sections: [
      sec('Les étapes', 'Cadrage des usages, modèle de droits par client, connexion aux outils internes, premier lot (commandes, factures, documents), test avec quelques clients, puis déploiement progressif et mesure de l’usage.'),
      sec('Les erreurs fréquentes', 'Vouloir tout ouvrir d’un coup, négliger la gestion des droits, ou ne pas expliquer aux clients l’intérêt du portail. Un message d’accompagnement simple double souvent l’adoption.'),
    ],
    callout: { tone: 'tip', title: 'Commencez par un groupe pilote', text: 'Cinq à dix clients volontaires suffisent pour ajuster le portail avant l’ouverture générale.' },
    faq: [faq('Faut-il un compte par personne ?', 'Oui : un compte personnel avec des droits limités à l’entreprise cliente, pour tracer les actions.'), faq('Que mesurer ?', 'Le nombre de comptes actifs et la baisse des demandes de suivi par téléphone ou e-mail.')],
    links: [EST, lk('Portail client : définition', '/glossaire/portail-client'), lk('Combien coûte un portail client', '/questions/combien-coute-un-portail-client'), lk('Portail client B2B : fiche solution', '/solutions/portail-client-b2b')],
    keywords: ['créer un portail client', 'espace client b2b', 'mettre en place un portail client', 'portail client entreprise'],
  },
  'comment-centraliser-tous-ses-outils-en-un-seul': {
    description: 'Comment centraliser ses outils en un seul : audit, outil pivot, connecteurs, migration progressive et risques de dépendance.',
    answer: 'Pour centraliser vos outils, listez ceux qui sont utilisés, identifiez les données qui circulent entre eux, choisissez un outil pivot pour chaque type de donnée, remplacez d’abord les doublons, puis reliez le reste par connecteurs. Centraliser ne veut pas dire tout réunir dans une seule application.',
    sections: [
      sec('Auditer avant de décider', 'Un inventaire des outils, des abonnements et des utilisateurs réels révèle les doublons et les ressaisies. C’est la base de toute décision de regroupement.'),
      sec('Choisir le bon niveau de centralisation', 'Une base commune pour les clients et les affaires, des connecteurs pour la comptabilité et la messagerie, des tableaux de bord alimentés automatiquement. Un outil unique pour tout devient vite lourd à faire évoluer.'),
    ],
    callout: { tone: 'warn', title: 'Évitez le grand soir', text: 'Un remplacement progressif, outil par outil, réduit le risque et laisse le temps d’adopter.' },
    faq: [faq('Faut-il tout migrer ?', 'Non : les données anciennes peuvent être archivées en lecture seule.'), faq('Comment éviter une nouvelle dépendance ?', 'En conservant les données dans un format exportable et en gardant les accès à votre nom.')],
    links: [lk('Checklist : audit des outils de l’entreprise', '/checklists/audit-des-outils-de-l-entreprise'), lk('Modèle : suivi des abonnements et outils', '/modeles/suivi-des-abonnements-et-outils'), lk('Abonnements cumulés : les remplacer', '/remplacer/abonnements-saas-cumules'), lk('Outil unique ou un outil par service', '/comparer/outil-unique-ou-un-outil-par-service')],
    keywords: ['centraliser ses outils', 'regrouper ses outils de gestion', 'outil unique de gestion', 'réduire le nombre d’outils'],
  },
  'comment-importer-des-donnees-excel-dans-une-application': {
    description: 'Comment importer des données Excel dans une application : nettoyage, correspondance des colonnes, contrôles, doublons et validation par les métiers.',
    answer: 'Pour importer des données Excel, nettoyez d’abord le fichier (doublons, formats de dates, champs libres), associez chaque colonne à un champ de l’application, testez l’import sur un échantillon, contrôlez les comptages et faites valider le résultat par les utilisateurs avant l’import complet.',
    sections: [
      sec('Préparer le fichier', 'Une ligne par enregistrement, des colonnes cohérentes, des dates au même format, des identifiants uniques. Les champs libres (adresses, noms de sociétés) demandent le plus de travail de normalisation.'),
      sec('Contrôler l’import', 'Comparer le nombre de lignes avant et après, relire un échantillon par type, signaler les rejets avec leur cause. Répéter l’import à blanc plusieurs fois avant le jour de la bascule.'),
    ],
    callout: { tone: 'tip', title: 'Gardez le fichier d’origine', text: 'Conservez la version d’origine en archive : elle sert de référence en cas de doute après l’import.' },
    faq: [faq('Peut-on importer régulièrement ?', 'Oui, un import planifié peut alimenter l’application depuis un fichier déposé, avec rapport d’erreurs.'), faq('Que faire des données inutiles ?', 'Les archiver hors de l’application plutôt que de les migrer.')],
    links: [lk('Comment préparer ses données avant une migration', '/questions/comment-preparer-ses-donnees-avant-une-migration'), lk('Checklist : migration de données', '/checklists/migration-de-donnees'), lk('Remplacer Excel', '/remplacer/excel'), lk('Audit gratuit de dépendance à Excel', '/audit-excel-gratuit')],
    keywords: ['importer des données excel', 'migrer excel vers application', 'import de fichier excel application web', 'reprise de données excel'],
  },
  'comment-reduire-les-erreurs-de-saisie': {
    description: 'Comment réduire les erreurs de saisie dans une entreprise : contrôles à la saisie, listes de choix, ressaisies supprimées, validations et suivi des erreurs.',
    answer: 'Pour réduire les erreurs de saisie, supprimez les ressaisies par des connexions entre outils, remplacez les champs libres par des listes de choix, contrôlez les valeurs dès la saisie, prévoyez des validations pour les montants sensibles et suivez les erreurs corrigées pour cibler les efforts.',
    sections: [
      sec('Agir à la source', 'La majorité des erreurs viennent des ressaisies et des champs libres. Une application qui reprend les données de l’étape précédente, propose des listes et refuse les valeurs aberrantes évite la plupart des corrections ultérieures.'),
      sec('Mesurer', 'Comptez les factures corrigées, les avoirs émis, les livraisons refaites. Ces chiffres montrent où l’automatisation rapporte le plus.'),
    ],
    callout: { tone: 'info', title: 'Un indicateur simple', text: 'Part de documents émis sans correction : un seul chiffre suivi chaque mois suffit à piloter le progrès.' },
    faq: [faq('Les contrôles ralentissent-ils les utilisateurs ?', 'Bien conçus, ils font gagner du temps en évitant les corrections. Il faut éviter les contrôles inutiles.'), faq('Que faire des erreurs existantes ?', 'Les corriger au moment de la migration, avec des règles de nettoyage validées par les métiers.')],
    links: [lk('Calculateur du coût de la ressaisie', '/calculateur-cout-ressaisie'), lk('Connecteur ou ressaisie', '/comparer/connecteur-ou-ressaisie'), lk('Automatiser la consolidation de fichiers', '/automatiser/consolidation-de-fichiers'), lk('Automatisation des tâches : définition', '/glossaire/automatisation-des-taches')],
    keywords: ['réduire les erreurs de saisie', 'éviter la ressaisie', 'contrôle de saisie', 'erreurs de saisie entreprise'],
  },
  'comment-rediger-un-appel-d-offres-pour-une-application-web': {
    description: 'Comment rédiger un appel d’offres pour une application web : contexte, besoins, contraintes, critères de choix et questions à poser aux candidats.',
    answer: 'Un bon appel d’offres décrit le contexte et les processus concernés, les utilisateurs, les données et intégrations, les contraintes de sécurité et de calendrier, le budget indicatif et les critères de sélection. Il demande aux candidats une proposition par lots, une méthode et des références comparables.',
    sections: [
      sec('Ce qu’il faut décrire', 'Le problème à résoudre plutôt qu’une solution imposée, les profils d’utilisateurs, les volumes, les outils existants, les contraintes de sécurité et de conformité, les dates clés. Plus l’énoncé est précis, plus les propositions sont comparables.'),
      sec('Comment comparer', 'Une grille de critères pondérés : compréhension du besoin, méthode, transparence du budget, propriété du code, maintenance, références. Le prix le plus bas n’est pas le meilleur choix si le périmètre est mal compris.'),
    ],
    callout: { tone: 'tip', title: 'Le budget indicatif aide', text: 'Annoncer une enveloppe permet aux candidats de proposer des lots réalistes plutôt que des périmètres impossibles.' },
    faq: [faq('Combien de prestataires consulter ?', 'Trois à cinq suffisent : au-delà, le temps de comparaison dépasse le bénéfice.'), faq('Faut-il un cahier des charges complet ?', 'Non : un dossier de consultation clair sur les processus et contraintes suffit.')],
    links: [lk('Checklist : cahier des charges d’une application web', '/checklists/cahier-des-charges-application-web'), lk('Comment choisir un prestataire de développement', '/questions/comment-choisir-un-prestataire-de-developpement'), lk('Cahier des charges : définition', '/glossaire/cahier-des-charges'), lk('Checklist : avant de signer un devis', '/checklists/avant-de-signer-un-devis-de-developpement')],
    keywords: ['appel d’offres application web', 'consultation prestataire développement', 'rédiger un appel d’offres', 'dossier de consultation application'],
  },
  'quelles-questions-poser-a-un-prestataire-de-developpement': {
    description: 'Quelles questions poser à un prestataire de développement avant de signer : propriété du code, méthode, maintenance, références, sécurité, sortie de contrat.',
    answer: 'Demandez qui sera propriétaire du code, comment le projet est découpé en lots, ce que comprend la maintenance, quelles références comparables existent, comment les données sont hébergées et protégées, comment se passe la sortie du contrat, et qui sera votre interlocuteur au quotidien.',
    sections: [
      sec('Propriété et sortie', 'Le code source, la documentation et les accès doivent vous appartenir. Demandez ce qui est livré si vous changez de prestataire et dans quel délai.'),
      sec('Méthode et suivi', 'Comment sont chiffrés les lots, comment sont traités les changements de périmètre, quels points d’avancement sont prévus, qui valide la recette. Les réponses précises sont plus rassurantes que les promesses générales.'),
    ],
    callout: { tone: 'warn', title: 'Méfiez-vous des réponses évasives', text: 'Un prestataire sérieux répond clairement sur la propriété du code, la maintenance et les conditions de sortie.' },
    faq: [faq('Faut-il demander des références ?', 'Oui, idéalement dans un secteur ou une taille proche, avec la possibilité d’échanger avec un client.'), faq('Comment évaluer la qualité technique ?', 'Par la méthode (tests, revues), la documentation livrée et un court audit d’une réalisation passée.')],
    links: [lk('Comment choisir un prestataire', '/questions/comment-choisir-un-prestataire-de-developpement'), lk('Qui est propriétaire du code source', '/questions/qui-est-proprietaire-du-code-source'), lk('Checklist : fin de contrat avec un prestataire', '/checklists/fin-de-contrat-avec-un-prestataire'), lk('Freelance ou agence', '/comparer/freelance-ou-agence')],
    keywords: ['questions à poser à un prestataire', 'choisir une agence de développement', 'critères choix prestataire application', 'signer un contrat de développement'],
  },
  'quel-est-le-role-d-un-product-owner-dans-un-projet-d-application': {
    description: 'Quel est le rôle d’un product owner dans un projet d’application web : priorisation, décisions, disponibilité, lien avec les utilisateurs et le prestataire.',
    answer: 'Le product owner est la personne côté client qui décide de ce que l’application doit faire en premier : il priorise les besoins, tranche les questions, valide les livraisons et fait le lien entre les utilisateurs et le prestataire. Il consacre quelques heures par semaine au projet.',
    sections: [
      sec('Ses missions', 'Maintenir la liste priorisée des besoins, répondre aux questions de l’équipe de développement, organiser les tests avec les utilisateurs et valider chaque lot. Il arbitre les compromis entre budget, délai et périmètre.'),
      sec('Qui le tient', 'Une personne qui connaît le processus et peut décider. Ce n’est pas forcément un profil technique. Un suppléant évite le blocage en cas d’absence.'),
    ],
    callout: { tone: 'info', title: 'Un rôle, pas un poste', text: 'Dans une PME, ce rôle est souvent tenu en plus d’une autre fonction ; il doit être reconnu et protégé en temps.' },
    faq: [faq('Que se passe-t-il sans product owner ?', 'Les décisions sont reportées, le périmètre dérive et les livraisons sont validées trop tard.'), faq('Combien de temps lui consacrer ?', 'Quelques heures par semaine en général, davantage au cadrage et à la recette.')],
    links: [lk('Faut-il un chef de projet côté client', '/questions/faut-il-un-chef-de-projet-cote-client'), lk('User story : définition', '/glossaire/user-story'), lk('Comment éviter qu’un projet dérape', '/questions/comment-eviter-qu-un-projet-derape'), lk('Recette : définition', '/glossaire/recette')],
    keywords: ['product owner application', 'rôle product owner client', 'référent projet côté client', 'priorisation des besoins'],
  },
};
