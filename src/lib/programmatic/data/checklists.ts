/**
 * Contenu rédigé de la famille /checklists : listes de contrôle pratiques, citables par les assistants IA.
 * Pas de produit tiers nommé, pas de statistique inventée. Les slugs doivent rester alignés sur checklists.mjs.
 */
import type { LinkItem } from '../pageTypes';
import { CHECKLISTS_2 } from './checklists2';
import { CHECKLISTS_3 } from './checklists3';
import { CHECKLISTS_4 } from './checklists4';

export interface ChecklistData {
  description: string;
  /** Réponse courte et citable (40 à 70 mots). */
  answer: string;
  intro: string;
  groups: { title: string; items: string[] }[];
  callout: { tone: 'info' | 'warn' | 'tip'; title: string; text: string };
  faq: { q: string; a: string }[];
  links: LinkItem[];
  keywords: string[];
}

export const CHECKLISTS: Record<string, ChecklistData> = {
  'avant-de-signer-un-devis-de-developpement': {
    description: 'Checklist avant de signer un devis de développement d’application web : périmètre, prix, propriété du code, livraison, maintenance, sortie du contrat.',
    answer: 'Avant de signer un devis de développement, vérifiez que le périmètre est écrit fonction par fonction, que le prix est ferme ou plafonné, que le code source et la documentation vous sont livrés, que la livraison se fait par lots avec démonstration, et que vous pouvez reprendre le projet ailleurs. Les exclusions doivent être listées.',
    intro: 'Un devis flou coûte plus cher qu’un devis détaillé. Parcourez ces points avant de signer ; chacun non coché est une question à poser.',
    groups: [
      { title: 'Périmètre', items: ['Chaque fonction est décrite par écrit, avec ce qui est inclus et exclu', 'Les profils d’utilisateurs et leurs droits sont listés', 'Les intégrations avec d’autres outils sont nommées une à une', 'Les données à reprendre (migration) sont chiffrées à part ou incluses explicitement'] },
      { title: 'Prix et planning', items: ['Le prix est ferme ou plafonné pour le périmètre écrit', 'Le coût d’une modification en cours de route est connu', 'Les jalons et dates de livraison sont écrits', 'Les conditions de paiement suivent les livraisons'] },
      { title: 'Propriété et sortie', items: ['Le code source et la documentation vous sont livrés', 'Vous êtes propriétaire des données et pouvez les exporter', 'Vous pouvez reprendre le projet avec un autre prestataire', 'Les licences de composants tiers sont listées'] },
      { title: 'Après la livraison', items: ['La période de garantie de correction des anomalies est précisée', 'La maintenance est facultative et son prix est connu (14 à 20 % par an est un repère courant)', 'L’hébergement, les sauvegardes et le lieu des données sont décrits', 'Un interlocuteur nommé est identifié'] },
    ],
    callout: { tone: 'tip', title: 'Un bon réflexe', text: 'Demandez au prestataire de reformuler le périmètre avec ses mots : les malentendus apparaissent à ce moment-là, pas après la signature.' },
    faq: [
      { q: 'Faut-il un cahier des charges avant le devis ?', a: 'Pas obligatoirement : un cadrage gratuit suffit pour un projet de 5 000 à 20 000 €. Mais plus le besoin est écrit, plus le devis est précis.' },
      { q: 'Que faire si le devis est très inférieur aux autres ?', a: 'Comparez les périmètres : un prix bas cache souvent des exclusions ou un code non livré.' },
    ],
    links: [{ label: '8 questions à poser au prestataire', href: '/offres/questions-prestataire' }, { label: 'Quelles informations pour obtenir un devis ?', href: '/questions/quelles-informations-pour-obtenir-un-devis' }, { label: 'Qui est propriétaire du code source ?', href: '/questions/qui-est-proprietaire-du-code-source' }],
    keywords: ['checklist devis développement', 'avant de signer un devis web', 'vérifier un devis application', 'contrat développement application'],
  },
  'cahier-des-charges-application-web': {
    description: 'Checklist du cahier des charges d’une application web : contexte, utilisateurs, fonctions, données, intégrations, contraintes, critères de réussite.',
    answer: 'Un cahier des charges d’application web décrit le contexte et l’objectif, les utilisateurs et leurs droits, les fonctions par priorité, les données manipulées, les intégrations, les contraintes (sécurité, RGPD, hébergement) et les critères de réussite mesurables. Il tient en quelques pages ; l’essentiel est qu’il soit non ambigu.',
    intro: 'Pas besoin d’un document de cent pages. Cette liste couvre l’essentiel pour un projet de 5 000 à 20 000 €.',
    groups: [
      { title: 'Contexte et objectif', items: ['Le problème à résoudre est écrit en deux phrases', 'L’objectif est mesurable (délai gagné, erreurs évitées, volume traité)', 'L’existant (outils, fichiers, circuits) est décrit', 'Le périmètre exclu est précisé'] },
      { title: 'Utilisateurs et fonctions', items: ['Les profils d’utilisateurs sont listés avec leurs droits', 'Chaque fonction est décrite par un scénario d’usage', 'Les fonctions sont classées : indispensable, utile, plus tard', 'Les écrans clés sont esquissés, même au crayon'] },
      { title: 'Données et intégrations', items: ['Les objets manipulés (clients, commandes, dossiers) sont listés avec leurs champs', 'Les données existantes à reprendre sont identifiées', 'Chaque outil à relier est nommé, avec le sens des échanges', 'Les règles de calcul et de gestion sont écrites'] },
      { title: 'Contraintes et réussite', items: ['Les contraintes de sécurité et de RGPD sont indiquées', 'L’hébergement attendu est précisé', 'Le volume d’utilisateurs et de données est estimé', 'Les critères de recette sont définis'] },
    ],
    callout: { tone: 'info', title: 'Modèle disponible', text: 'Des cahiers des charges types existent pour les principales applications : ils servent de point de départ à adapter à votre cas.' },
    faq: [
      { q: 'Qui rédige le cahier des charges ?', a: 'Vous, avec l’aide du prestataire lors du cadrage. Les utilisateurs finaux doivent y contribuer.' },
      { q: 'Faut-il tout prévoir dès le départ ?', a: 'Non : mieux vaut un premier lot bien défini et des lots suivants décidés à l’usage.' },
    ],
    links: [{ label: 'Cahiers des charges types', href: '/cahier-des-charges' }, { label: 'Faut-il un cahier des charges avant un devis ?', href: '/questions/faut-il-un-cahier-des-charges-avant-un-devis' }, { label: 'Préparer un atelier de cadrage', href: '/checklists/preparer-un-atelier-de-cadrage' }],
    keywords: ['cahier des charges application web', 'checklist cahier des charges', 'rédiger un cahier des charges', 'exemple cahier des charges'],
  },
  'recette-d-une-application-web': {
    description: 'Checklist de recette d’une application web : scénarios, droits d’accès, calculs, imports, performances, messages d’erreur, validation formelle.',
    answer: 'La recette d’une application web consiste à tester les scénarios réels avec les futurs utilisateurs, à vérifier les droits d’accès, les calculs, les imports et exports, les messages d’erreur et la tenue avec un volume réaliste, puis à valider formellement par écrit. Les anomalies sont classées par gravité et corrigées avant la mise en production.',
    intro: 'La recette protège autant le client que le prestataire : elle fixe ce qui est « terminé ». Préparez les scénarios avant la livraison.',
    groups: [
      { title: 'Scénarios métier', items: ['Chaque scénario d’usage du cahier des charges est joué de bout en bout', 'Des utilisateurs réels participent, pas seulement la direction', 'Des cas limites sont testés (champs vides, doublons, montants extrêmes)', 'Les documents produits (devis, factures, exports) sont relus'] },
      { title: 'Droits et sécurité', items: ['Chaque profil ne voit que ce qui le concerne', 'Une action interdite est bien refusée', 'La déconnexion et l’expiration de session fonctionnent', 'Les mots de passe et les accès sont gérés correctement'] },
      { title: 'Données', items: ['Les données migrées sont comparées à l’original sur un échantillon', 'Les calculs sont contrôlés sur des cas connus', 'Les imports et exports fonctionnent avec de vrais fichiers', 'L’historique des modifications est conservé'] },
      { title: 'Confort et tenue', items: ['Les temps de réponse sont acceptables avec un volume réaliste', 'L’application s’affiche correctement sur les appareils utilisés', 'Les messages d’erreur sont compréhensibles', 'Les anomalies sont listées, classées par gravité et suivies'] },
    ],
    callout: { tone: 'tip', title: 'Validation écrite', text: 'Faites signer un procès-verbal de recette listant les réserves éventuelles : il déclenche la garantie et le paiement du solde.' },
    faq: [
      { q: 'Combien de temps dure une recette ?', a: 'Quelques jours à deux semaines selon la taille du lot. Prévoyez la disponibilité des testeurs à l’avance.' },
      { q: 'Que faire si une anomalie est trouvée après la recette ?', a: 'Elle est traitée pendant la période de garantie prévue au contrat.' },
    ],
    links: [{ label: 'Mise en production d’une application web', href: '/checklists/mise-en-production-application-web' }, { label: 'Comment se passe un projet chez Trinity Studio', href: '/questions/comment-se-passe-un-projet-chez-trinity-studio' }, { label: 'Former les équipes à un nouvel outil', href: '/questions/comment-former-les-equipes-a-un-nouvel-outil' }],
    keywords: ['recette application web', 'checklist recette application', 'tester une application avant livraison', 'procès-verbal de recette'],
  },
  'mise-en-production-application-web': {
    description: 'Checklist de mise en production d’une application web : sauvegardes, données, accès, communication, plan de retour arrière, suivi des premiers jours.',
    answer: 'Une mise en production réussie prévoit une sauvegarde complète avant bascule, une migration de données contrôlée, des accès créés et testés, un plan de retour arrière, une communication aux utilisateurs et un suivi renforcé les premiers jours. On choisit une période de faible activité et un responsable de la bascule.',
    intro: 'La bascule se prépare. Cette liste évite les mauvaises surprises du jour J.',
    groups: [
      { title: 'Avant la bascule', items: ['La recette est signée', 'Une sauvegarde complète de l’existant est faite', 'Les données finales sont importées et contrôlées', 'Les comptes utilisateurs sont créés et testés'] },
      { title: 'Le jour J', items: ['Une période de faible activité est choisie', 'Un responsable de la bascule est désigné', 'Un plan de retour arrière est prêt et testé', 'Les utilisateurs sont prévenus de l’heure et des conséquences'] },
      { title: 'Après la bascule', items: ['Un canal de support est ouvert et connu', 'Les premiers jours sont suivis de près (erreurs, lenteurs, questions)', 'Les anomalies sont corrigées rapidement', 'Un point est fait au bout d’une semaine avec les utilisateurs'] },
    ],
    callout: { tone: 'warn', title: 'Retour arrière', text: 'Prévoyez ce que vous faites si la bascule échoue : revenir à l’ancien outil sans perdre les saisies doit être possible.' },
    faq: [
      { q: 'Faut-il basculer en une fois ?', a: 'Pas nécessairement : une bascule progressive par équipe ou par site réduit le risque.' },
      { q: 'Combien de temps l’ancien outil reste-t-il disponible ?', a: 'En lecture seule quelques semaines, le temps de vérifier que rien ne manque.' },
    ],
    links: [{ label: 'Recette d’une application web', href: '/checklists/recette-d-une-application-web' }, { label: 'Migration de données', href: '/checklists/migration-de-donnees' }, { label: 'Former les équipes', href: '/questions/comment-former-les-equipes-a-un-nouvel-outil' }],
    keywords: ['mise en production application', 'checklist go live', 'basculer vers un nouvel outil', 'plan de retour arrière'],
  },
  'securite-application-web-metier': {
    description: 'Checklist de sécurité d’une application web métier : accès, mots de passe, droits, chiffrement, sauvegardes, mises à jour, journalisation, sous-traitants.',
    answer: 'La sécurité d’une application web métier repose sur des comptes nominatifs avec authentification renforcée, des droits par rôle, un chiffrement des échanges et des données sensibles, des sauvegardes testées, des mises à jour régulières, une journalisation des actions et un contrôle des sous-traitants. Aucune checklist ne remplace un audit en cas d’enjeu fort.',
    intro: 'Cette liste couvre les bases d’une application interne ou client. Pour des données de santé ou des enjeux réglementaires, un audit spécialisé s’impose.',
    groups: [
      { title: 'Accès', items: ['Chaque utilisateur a un compte nominatif', 'L’authentification renforcée est activée pour les profils sensibles', 'Les droits suivent le principe du strict nécessaire', 'Les comptes des personnes parties sont désactivés rapidement'] },
      { title: 'Données', items: ['Les échanges sont chiffrés', 'Les données sensibles sont chiffrées au repos', 'Les sauvegardes sont automatiques, éloignées et leur restauration est testée', 'Le lieu d’hébergement est connu et documenté'] },
      { title: 'Exploitation', items: ['Les composants sont mis à jour régulièrement', 'Les actions importantes sont journalisées', 'Les alertes de sécurité sont suivies', 'Un plan de réaction à incident est écrit'] },
      { title: 'Tiers', items: ['Les sous-traitants ont des engagements contractuels de sécurité', 'Les accès des prestataires sont limités et tracés', 'Les données partagées avec des tiers sont listées', 'Les clauses de réversibilité sont prévues'] },
    ],
    callout: { tone: 'warn', title: 'Limite', text: 'Cette liste ne remplace ni un audit de sécurité ni un conseil juridique. Pour les données sensibles, faites-vous accompagner.' },
    faq: [
      { q: 'Qui est responsable en cas de fuite ?', a: 'Le responsable de traitement (vous) reste engagé, même avec un prestataire. Le contrat doit répartir les obligations.' },
      { q: 'À quelle fréquence tester les sauvegardes ?', a: 'Au moins une fois par trimestre : une sauvegarde qui n’a jamais été restaurée n’est pas fiable.' },
    ],
    links: [{ label: 'Comment sécuriser une application web métier', href: '/questions/comment-securiser-une-application-web-metier' }, { label: 'RGPD d’une application web', href: '/checklists/rgpd-application-web' }, { label: 'Gérer les droits d’accès', href: '/questions/comment-gerer-les-droits-d-acces' }],
    keywords: ['checklist sécurité application web', 'sécuriser une application métier', 'sécurité application entreprise', 'bonnes pratiques sécurité web'],
  },
  'rgpd-application-web': {
    description: 'Checklist RGPD d’une application web : registre, base légale, minimisation, durées de conservation, droits des personnes, sous-traitants, sécurité.',
    answer: 'Pour une application web, le RGPD demande de lister les traitements dans un registre, de justifier chaque donnée par une finalité et une base légale, de ne collecter que le nécessaire, de fixer des durées de conservation, de permettre l’exercice des droits, d’encadrer les sous-traitants et de sécuriser les données. Faites valider par votre conseil.',
    intro: 'Cette liste aide à structurer la démarche. Elle ne constitue pas un conseil juridique.',
    groups: [
      { title: 'Cartographier', items: ['Les traitements sont listés dans un registre', 'Pour chacun : finalité, données, personnes, destinataires', 'La base légale de chaque traitement est identifiée', 'Les transferts hors Union européenne sont repérés'] },
      { title: 'Limiter', items: ['Seules les données utiles sont collectées', 'Les durées de conservation sont fixées', 'La suppression ou l’anonymisation est prévue', 'L’accès aux données personnelles est limité par profil'] },
      { title: 'Informer et respecter les droits', items: ['Les personnes sont informées au moment de la collecte', 'Les demandes d’accès, de rectification et d’effacement ont un circuit et un délai', 'Le consentement, quand il est requis, est recueilli et tracé', 'Un contact est désigné pour les questions'] },
      { title: 'Sécuriser et encadrer', items: ['Les mesures de sécurité sont documentées', 'Un contrat encadre chaque sous-traitant', 'Un processus de gestion des violations de données existe', 'Une analyse d’impact est menée si le traitement le nécessite'] },
    ],
    callout: { tone: 'warn', title: 'Avis juridique', text: 'La conformité dépend de votre situation. Faites relire vos choix par votre conseil ou votre délégué à la protection des données.' },
    faq: [
      { q: 'Un registre est-il obligatoire ?', a: 'Pour la plupart des organisations qui traitent des données personnelles, oui. Les exceptions sont étroites.' },
      { q: 'L’hébergement en France suffit-il ?', a: 'Non : il simplifie l’analyse mais ne remplace pas les autres obligations.' },
    ],
    links: [{ label: 'Modèle Excel : registre des traitements', href: '/modeles/registre-des-traitements-rgpd' }, { label: 'RGPD et application web métier', href: '/questions/rgpd-et-application-web-metier' }, { label: 'Hébergement en France ou cloud international', href: '/comparer/hebergement-france-ou-cloud-international' }],
    keywords: ['checklist rgpd application', 'rgpd application web', 'conformité rgpd site web', 'registre des traitements'],
  },
  'migration-de-donnees': {
    description: 'Checklist de migration de données vers une nouvelle application : inventaire, nettoyage, correspondance des champs, test, bascule, vérification et archivage.',
    answer: 'Une migration de données réussie commence par un inventaire des sources, un nettoyage (doublons, formats, données obsolètes), une table de correspondance entre anciens et nouveaux champs, un essai sur un échantillon, une bascule contrôlée et une vérification par comparaison. L’ancien système est conservé en lecture seule le temps de valider.',
    intro: 'La migration prend souvent plus de temps que prévu parce que les données sont plus sales qu’on ne le croit. Commencez tôt.',
    groups: [
      { title: 'Inventaire', items: ['Toutes les sources sont listées (fichiers, bases, boîtes e-mail)', 'Le propriétaire de chaque source est identifié', 'Les volumes sont estimés', 'Les données à ne pas migrer sont décidées'] },
      { title: 'Nettoyage', items: ['Les doublons sont repérés et fusionnés', 'Les formats (dates, téléphones, montants) sont homogénéisés', 'Les champs obligatoires manquants sont complétés ou assumés', 'Les données obsolètes ou inutiles sont écartées'] },
      { title: 'Transfert', items: ['La correspondance ancien champ / nouveau champ est écrite', 'Un essai est fait sur un échantillon représentatif', 'Les écarts sont analysés et corrigés', 'La bascule finale est planifiée'] },
      { title: 'Contrôle', items: ['Les totaux avant et après sont comparés', 'Un échantillon est vérifié à la main par des utilisateurs', 'L’ancien système reste en lecture seule quelques semaines', 'L’archivage des anciennes données est prévu'] },
    ],
    callout: { tone: 'tip', title: 'Compter large', text: 'Le nettoyage mobilise les équipes métier, pas seulement le prestataire : réservez du temps à ceux qui connaissent les données.' },
    faq: [
      { q: 'La migration est-elle comprise dans le prix ?', a: 'Elle est chiffrée selon le volume et la qualité des données, après analyse d’un échantillon.' },
      { q: 'Peut-on migrer progressivement ?', a: 'Oui : par domaine ou par année, ce qui réduit le risque.' },
    ],
    links: [{ label: 'Comment préparer ses données avant une migration', href: '/questions/comment-preparer-ses-donnees-avant-une-migration' }, { label: 'Migration depuis un ancien système', href: '/migration' }, { label: 'Mise en production', href: '/checklists/mise-en-production-application-web' }],
    keywords: ['checklist migration de données', 'migrer ses données', 'reprise de données application', 'nettoyage de données avant migration'],
  },
  'conduite-du-changement-nouvel-outil': {
    description: 'Checklist de conduite du changement pour un nouvel outil : sponsor, utilisateurs relais, communication, formation, accompagnement et mesure de l’adoption.',
    answer: 'Pour qu’un nouvel outil soit adopté, désignez un sponsor, associez des utilisateurs relais dès la conception, expliquez le bénéfice pour chacun, formez par scénarios réels, accompagnez les premières semaines et mesurez l’usage. Un outil bien conçu mais mal expliqué reste inutilisé.',
    intro: 'La technique représente la moitié du succès. L’autre moitié se joue auprès des personnes qui utiliseront l’outil.',
    groups: [
      { title: 'Préparer', items: ['Un sponsor de direction est désigné et visible', 'Le bénéfice pour chaque profil est formulé simplement', 'Des utilisateurs relais participent à la conception', 'Les craintes sont recueillies et traitées'] },
      { title: 'Former', items: ['La formation utilise des cas réels de l’entreprise', 'Un guide court ou une vidéo reste disponible', 'Les premières saisies sont accompagnées', 'Un référent répond aux questions'] },
      { title: 'Accompagner', items: ['L’ancien outil est arrêté à une date annoncée', 'Un point hebdomadaire recueille les difficultés', 'Les améliorations rapides sont livrées vite', 'Les succès sont partagés'] },
      { title: 'Mesurer', items: ['Le taux d’utilisation est suivi', 'Les indicateurs de départ sont comparés à ceux d’après', 'Un retour des utilisateurs est organisé à un mois', 'Les évolutions sont priorisées avec eux'] },
    ],
    callout: { tone: 'info', title: 'Signal d’alerte', text: 'Si des fichiers parallèles réapparaissent, c’est que l’outil ne répond pas à un besoin : écoutez avant d’imposer.' },
    faq: [
      { q: 'Combien de temps dure l’accompagnement ?', a: 'Les premières semaines sont déterminantes ; prévoyez un point régulier pendant un à trois mois.' },
      { q: 'Faut-il imposer l’outil ?', a: 'Une date d’arrêt de l’ancien circuit aide, mais l’adhésion vient surtout de l’utilité perçue.' },
    ],
    links: [{ label: 'Former les équipes à un nouvel outil', href: '/questions/comment-former-les-equipes-a-un-nouvel-outil' }, { label: 'Application web pour le responsable de la transformation numérique', href: '/pour/responsable-transformation-numerique' }, { label: 'Application web pour le DRH', href: '/pour/directeur-des-ressources-humaines' }],
    keywords: ['conduite du changement outil', 'adoption d’un nouvel outil', 'former les équipes', 'checklist déploiement outil'],
  },
  'audit-des-outils-de-l-entreprise': {
    description: 'Checklist d’audit des outils de l’entreprise : inventaire, usages, coûts, doublons, flux manuels, risques et plan de simplification.',
    answer: 'Pour auditer les outils de l’entreprise, listez-les tous avec leur coût, leurs utilisateurs et leurs données, repérez les doublons et les abonnements peu utilisés, cartographiez les flux manuels entre outils, évaluez les risques (dépendance à une personne, données sensibles) et décidez quoi garder, fusionner ou remplacer.',
    intro: 'Un audit d’une demi-journée suffit souvent à repérer les économies et les risques les plus importants.',
    groups: [
      { title: 'Inventorier', items: ['Chaque outil, abonnement et fichier clé est listé', 'Le propriétaire et les utilisateurs sont notés', 'Le coût annuel est indiqué', 'Les données contenues sont décrites'] },
      { title: 'Analyser', items: ['Les doublons de fonction sont repérés', 'Les outils peu utilisés sont identifiés', 'Les flux manuels (copier-coller, ressaisie) sont cartographiés', 'Le temps perdu est estimé'] },
      { title: 'Évaluer les risques', items: ['Les dépendances à une seule personne sont listées', 'Les données sensibles et leur emplacement sont connus', 'Les outils sans support ou obsolètes sont signalés', 'Les contrats et échéances sont vérifiés'] },
      { title: 'Décider', items: ['Quoi garder tel quel', 'Quoi fusionner ou résilier', 'Quoi remplacer par un outil adapté', 'Un ordre de priorité est fixé'] },
    ],
    callout: { tone: 'tip', title: 'Aller plus vite', text: 'L’audit gratuit de dépendance à Excel et le calculateur de coût de la ressaisie donnent des chiffres à partir de vos réponses.' },
    faq: [
      { q: 'Qui doit participer à l’audit ?', a: 'Un représentant par équipe : ils connaissent les contournements que la direction ne voit pas.' },
      { q: 'À quelle fréquence le refaire ?', a: 'Une fois par an, ou lors d’un changement important.' },
    ],
    links: [{ label: 'Audit gratuit de dépendance à Excel', href: '/audit-excel-gratuit' }, { label: 'Calculateur du coût de la ressaisie', href: '/calculateur-cout-ressaisie' }, { label: 'Qu’est-ce qu’un système d’information ?', href: '/questions/qu-est-ce-qu-un-systeme-d-information' }],
    keywords: ['audit des outils entreprise', 'inventaire des outils', 'rationaliser les abonnements', 'audit du système d’information'],
  },
  'reprise-d-une-application-existante': {
    description: 'Checklist de reprise d’une application existante : accès, code, documentation, dépendances, sécurité, données, dette technique et décision.',
    answer: 'Pour reprendre une application existante, récupérez les accès (code, hébergement, domaine), faites un audit du code et des dépendances, vérifiez la documentation, la sécurité et les sauvegardes, évaluez la dette technique et chiffrez deux options : faire évoluer ou reconstruire. Ne promettez rien avant l’audit.',
    intro: 'La reprise d’un projet orphelin ou d’un ancien prestataire réserve des surprises. Cette liste les anticipe.',
    groups: [
      { title: 'Récupérer', items: ['Le code source complet est obtenu', 'Les accès à l’hébergement, au domaine et aux services tiers sont récupérés', 'Les identifiants et clés sont renouvelés', 'Les licences de composants sont listées'] },
      { title: 'Auditer', items: ['Le code est lisible et organisé', 'Les dépendances sont à jour ou identifiées comme obsolètes', 'Des tests existent', 'Les failles connues sont recensées'] },
      { title: 'Sécuriser', items: ['Les sauvegardes existent et sont restaurables', 'Les accès inutiles sont supprimés', 'Les données personnelles sont inventoriées', 'Les mises à jour critiques sont planifiées'] },
      { title: 'Décider', items: ['Le coût d’une évolution est comparé à celui d’une reconstruction', 'Les risques sont exposés', 'Un plan par lots est proposé', 'La documentation manquante est produite'] },
    ],
    callout: { tone: 'tip', title: 'Audit court', text: 'Quelques jours d’audit donnent les éléments chiffrés pour choisir, sans engager un gros projet à l’aveugle.' },
    faq: [
      { q: 'Peut-on reprendre une application sans le code source ?', a: 'Très difficilement : il faut alors reconstruire en s’appuyant sur le fonctionnement observé et les données.' },
      { q: 'Combien coûte un audit ?', a: 'Cela dépend de la taille ; le cadrage gratuit permet d’en définir le périmètre.' },
    ],
    links: [{ label: 'Reprendre l’application d’un autre prestataire', href: '/questions/peut-on-reprendre-l-application-d-un-autre-prestataire' }, { label: 'Reconstruire ou faire évoluer', href: '/comparer/reconstruire-ou-faire-evoluer' }, { label: 'Remplacer une application orpheline', href: '/remplacer/application-orpheline' }],
    keywords: ['reprise application existante', 'reprendre un projet web', 'audit de code application', 'application orpheline'],
  },
  'preparer-un-atelier-de-cadrage': {
    description: 'Checklist pour préparer un atelier de cadrage d’application web : participants, documents à apporter, questions à trancher, livrables attendus.',
    answer: 'Pour préparer un atelier de cadrage, réunissez le décideur et deux ou trois utilisateurs, apportez vos documents actuels (fichiers, exports, formulaires), décrivez trois scénarios réels, listez les outils à relier et fixez le budget maximal. L’atelier doit se terminer par un périmètre priorisé et un planning par lots.',
    intro: 'Un cadrage bien préparé évite les allers-retours et réduit le devis. Une à deux heures suffisent pour un projet de 5 000 à 20 000 €.',
    groups: [
      { title: 'Participants', items: ['Un décideur qui peut trancher', 'Deux ou trois utilisateurs qui vivent le sujet au quotidien', 'Si possible, la personne qui tient l’outil actuel', 'Un référent informatique pour les intégrations'] },
      { title: 'À apporter', items: ['Les fichiers et exports actuels (anonymisés si besoin)', 'Les documents produits (devis, factures, rapports)', 'La liste des outils utilisés et de leurs accès', 'Les problèmes rencontrés, chiffrés si possible'] },
      { title: 'À trancher', items: ['Les trois scénarios les plus importants', 'Ce qui est indispensable au premier lot', 'Le budget maximal et la date souhaitée', 'Les contraintes de sécurité ou de RGPD'] },
      { title: 'À obtenir en sortie', items: ['Un périmètre priorisé du premier lot', 'Un planning par lots', 'Un budget plafonné', 'Les prochaines étapes et les responsables'] },
    ],
    callout: { tone: 'info', title: 'Cadrage gratuit', text: 'Chez Trinity Studio, le cadrage est gratuit et la réponse arrive sous 24 h ouvrées, de la personne qui réaliserait le projet.' },
    faq: [
      { q: 'Faut-il venir avec un cahier des charges ?', a: 'Non : l’atelier sert justement à l’établir. Vos documents actuels suffisent.' },
      { q: 'Peut-on le faire à distance ?', a: 'Oui, en visioconférence avec partage d’écran.' },
    ],
    links: [{ label: 'Cahier des charges d’une application web', href: '/checklists/cahier-des-charges-application-web' }, { label: 'Quelles informations pour obtenir un devis ?', href: '/questions/quelles-informations-pour-obtenir-un-devis' }, { label: 'Estimer mon budget', href: '/offres/estimateur' }],
    keywords: ['atelier de cadrage projet web', 'préparer un cadrage', 'réunion de cadrage application', 'checklist cadrage'],
  },
  'fin-de-contrat-avec-un-prestataire': {
    description: 'Checklist de fin de contrat avec un prestataire de développement : livrables, accès, code, documentation, données, hébergement, transfert de connaissances.',
    answer: 'À la fin d’un contrat avec un prestataire, récupérez le code source à jour, la documentation, les accès à l’hébergement, au domaine et aux services tiers, une copie des données et des sauvegardes, la liste des licences et un transfert de connaissances. Changez ensuite tous les mots de passe et clés. Faites-le avant le dernier paiement.',
    intro: 'Une sortie bien préparée évite de rester dépendant. L’idéal est de prévoir ces points dès la signature du contrat.',
    groups: [
      { title: 'Livrables', items: ['Le code source à jour est remis', 'La documentation technique et fonctionnelle est remise', 'Les procédures d’installation et de mise à jour sont écrites', 'La liste des composants et licences est fournie'] },
      { title: 'Accès', items: ['Les accès à l’hébergement et au domaine sont à votre nom', 'Les comptes des services tiers sont transférés', 'Les mots de passe et clés sont renouvelés', 'Les accès du prestataire sont supprimés'] },
      { title: 'Données', items: ['Une copie complète des données est remise', 'Les sauvegardes récentes sont vérifiées', 'Le lieu de stockage est confirmé', 'La suppression des copies chez le prestataire est attestée'] },
      { title: 'Transition', items: ['Une session de transfert de connaissances a lieu', 'Les points de vigilance sont listés', 'Un interlocuteur de secours est identifié pendant la transition', 'Le solde est payé après vérification'] },
    ],
    callout: { tone: 'tip', title: 'Prévoir à la signature', text: 'Inscrivez la réversibilité dans le contrat : livraison du code, des accès et d’un transfert de connaissances à la fin.' },
    faq: [
      { q: 'Le prestataire peut-il refuser de remettre le code ?', a: 'Cela dépend du contrat. C’est pourquoi la propriété du code doit être écrite dès le départ.' },
      { q: 'Combien de temps prévoir pour la transition ?', a: 'Quelques jours à quelques semaines selon la taille de l’application.' },
    ],
    links: [{ label: 'Qui est propriétaire du code source ?', href: '/questions/qui-est-proprietaire-du-code-source' }, { label: 'Avant de signer un devis de développement', href: '/checklists/avant-de-signer-un-devis-de-developpement' }, { label: 'Reprise d’une application existante', href: '/checklists/reprise-d-une-application-existante' }],
    keywords: ['fin de contrat prestataire développement', 'réversibilité contrat informatique', 'récupérer son code source', 'changer de prestataire web'],
  },
};

Object.assign(CHECKLISTS, CHECKLISTS_2, CHECKLISTS_3, CHECKLISTS_4);
