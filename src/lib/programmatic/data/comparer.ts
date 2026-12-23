/**
 * Contenu rédigé de la famille /comparer (« A ou B ? »).
 * Comparaisons honnêtes, y compris quand l'autre option est la bonne. Aucun produit tiers nommé,
 * aucune statistique inventée. Repères de prix : projets de 5 000 à 20 000 €, maintenance 14 à 20 % par an.
 * Les slugs doivent rester alignés sur comparer.mjs.
 */
import type { LinkItem } from '../pageTypes';

export interface ComparerData {
  left: string;
  right: string;
  description: string;
  /** Réponse courte et citable (40 à 70 mots). */
  answer: string;
  intro: string[];
  rows: { criterion: string; left: string; right: string }[];
  whenLeft: string[];
  whenRight: string[];
  callout: { tone: 'info' | 'warn' | 'tip'; title: string; text: string };
  faq: { q: string; a: string }[];
  links: LinkItem[];
  keywords: string[];
}

const L = (label: string, href: string): LinkItem => ({ label, href });
const BUDGET = L('Combien coûte une application web sur-mesure ?', '/questions/combien-coute-une-application-web-sur-mesure');
const EST = L('Estimer mon budget en 2 minutes', '/offres/estimateur');

import { COMPARER_2 } from './comparer2';
import { COMPARER_3 } from './comparer3';
import { COMPARER_4 } from './comparer4';

export const COMPARER: Record<string, ComparerData> = {
  ...COMPARER_2,
  ...COMPARER_3,
  ...COMPARER_4,
  'application-web-sur-mesure-ou-excel': {
    left: 'Application web sur-mesure', right: 'Excel',
    description: 'Application web sur-mesure ou Excel : quand le tableur suffit, quand il devient un risque, et ce que change une application dédiée (accès, droits, rappels, historique).',
    answer: 'Excel suffit tant qu’une personne tient le fichier et que les erreurs coûtent peu. Une application web sur-mesure devient préférable quand plusieurs personnes saisissent, que des échéances sont oubliées, que les données se recopient d’un fichier à l’autre ou que l’historique et les droits d’accès comptent.',
    intro: ['Excel est l’outil le plus répandu des PME, et à juste titre : rapide à démarrer, souple, gratuit pour qui l’a déjà. Le problème n’est pas l’outil, c’est le moment où le fichier devient l’épine dorsale d’un processus que plusieurs personnes dépendent de lui.', 'La question utile n’est donc pas « Excel ou application ? » mais « à partir de quand le fichier coûte-t-il plus qu’il ne rapporte ? ». Les lignes qui suivent donnent des critères pour répondre avec vos propres chiffres.'],
    rows: [
      { criterion: 'Démarrage', left: 'Quelques semaines, après cadrage', right: 'Immédiat' },
      { criterion: 'Utilisateurs simultanés', left: 'Autant que nécessaire, avec droits par rôle', right: 'Un à la fois, sinon conflits de versions' },
      { criterion: 'Rappels et échéances', left: 'Envoyés automatiquement', right: 'À surveiller soi-même' },
      { criterion: 'Historique des modifications', left: 'Conservé : qui, quoi, quand', right: 'Quasi inexistant' },
      { criterion: 'Contrôle de saisie', left: 'Champs obligatoires, formats, doublons refusés', right: 'Libre, donc erreurs possibles' },
      { criterion: 'Intégration avec d’autres outils', left: 'Connecteurs sur mesure', right: 'Copier-coller ou export manuel' },
      { criterion: 'Coût', left: 'À partir de 5 000 €, puis maintenance facultative', right: 'Gratuit au départ, coût caché en temps de ressaisie' },
    ],
    whenLeft: ['Plus de trois personnes touchent le fichier.', 'Une erreur de saisie a un coût réel (facturation, sécurité, conformité).', 'Vous recopiez des données entre plusieurs fichiers chaque semaine.', 'Vous devez prouver qui a modifié quoi.'],
    whenRight: ['Le fichier est tenu par une seule personne.', 'Le besoin est ponctuel ou encore en exploration.', 'Les données sont peu nombreuses et peu sensibles.', 'Vous voulez d’abord valider la méthode avant d’investir.'],
    callout: { tone: 'tip', title: 'Essayez d’abord un bon modèle', text: 'Un tableur bien conçu (listes déroulantes, formules, alertes) repousse souvent de plusieurs années le besoin d’une application. Nos modèles Excel gratuits servent aussi à découvrir ce qu’il faudrait reprendre un jour.' },
    faq: [
      { q: 'Combien de temps perd-on avec un fichier Excel partagé ?', a: 'Cela dépend de votre situation. L’outil de calcul du coût de la ressaisie estime le temps perdu à partir de vos propres chiffres : nombre de personnes, fréquence et durée.' },
      { q: 'Peut-on migrer progressivement ?', a: 'Oui : on commence par le fichier qui pose le plus de problèmes, on y reprend les données existantes, puis on étend. Le reste du parc de tableurs peut rester en place.' },
    ],
    links: [L('Audit gratuit de dépendance à Excel', '/audit-excel-gratuit'), L('Modèles Excel gratuits', '/modeles'), L('Remplacer un tableur par une application web', '/remplacer'), BUDGET],
    keywords: ['excel ou application sur mesure', 'remplacer excel par une application web', 'limites d’excel en entreprise', 'quand abandonner excel'],
  },
  'application-web-sur-mesure-ou-erp-du-marche': {
    left: 'Application web sur-mesure', right: 'ERP du marché',
    description: 'Application web sur-mesure ou ERP du marché : couverture fonctionnelle, coût de licences, délai de mise en place, personnalisation et dépendance à l’éditeur.',
    answer: 'Un ERP du marché convient quand vos processus sont standards et que vous acceptez de vous adapter à l’outil. Une application web sur-mesure ou un ERP léger sur-mesure convient quand votre cœur de métier est spécifique, que les licences par utilisateur pèsent ou qu’un déploiement lourd est disproportionné.',
    intro: ['Un ERP du marché promet de tout couvrir : comptabilité, achats, stock, ventes. C’est un atout quand vos processus ressemblent à la moyenne. C’est un handicap quand l’essentiel de votre valeur se trouve dans ce qui vous distingue, car l’outil impose sa logique.', 'Entre les deux existe une troisième voie : un ERP léger sur-mesure, qui ne couvre que les modules dont vous avez besoin et se relie à votre comptabilité existante.'],
    rows: [
      { criterion: 'Couverture fonctionnelle', left: 'Exactement votre besoin, rien de plus', right: 'Très large, dont une part inutilisée' },
      { criterion: 'Adaptation à vos processus', left: 'Totale', right: 'Paramétrage, parfois développements coûteux' },
      { criterion: 'Coût récurrent', left: 'Maintenance facultative, 14 à 20 % par an', right: 'Licences par utilisateur, souvent chaque année' },
      { criterion: 'Délai de mise en place', left: 'Quelques semaines à quelques mois par lots', right: 'Souvent plusieurs mois, avec formation' },
      { criterion: 'Conduite du changement', left: 'Interface calquée sur vos habitudes', right: 'Interface générique à apprendre' },
      { criterion: 'Propriété et dépendance', left: 'Code livré', right: 'Dépendance à l’éditeur et à sa feuille de route' },
      { criterion: 'Évolutions', left: 'Demandées à votre prestataire, au rythme voulu', right: 'Selon l’éditeur ou un intégrateur' },
    ],
    whenLeft: ['Votre métier a des règles propres qui ne rentrent pas dans un module standard.', 'Vous n’utilisez qu’une petite partie des fonctions d’un ERP.', 'Le coût des licences, multiplié par les années, dépasse le budget d’un projet.', 'Vous voulez garder la main sur vos données.'],
    whenRight: ['Vos processus sont standards (comptabilité générale, paie).', 'Vous avez besoin de nombreuses fonctions couvertes d’origine.', 'Vous souhaitez un outil éprouvé avec une communauté d’utilisateurs.', 'L’entreprise a les moyens d’un déploiement structuré.'],
    callout: { tone: 'info', title: 'Hybride possible', text: 'Beaucoup d’entreprises gardent leur comptabilité dans un outil du marché et développent sur mesure le suivi métier, relié par un connecteur. C’est souvent le meilleur rapport coût, risque et adéquation.' },
    faq: [
      { q: 'Un ERP léger sur-mesure remplace-t-il un ERP complet ?', a: 'Pas toujours. Il convient aux entreprises qui n’ont besoin que de quelques modules (stock, achats, commandes) bien adaptés. Un besoin très large ou très réglementé peut justifier un ERP du marché.' },
      { q: 'Peut-on relier l’application à notre comptabilité ?', a: 'Oui : les connecteurs comptables coûtent généralement entre 1 200 et 2 500 € chacun, selon l’interface proposée par l’outil.' },
    ],
    links: [L('Qu’est-ce qu’un ERP léger sur-mesure ?', '/questions/qu-est-ce-qu-un-erp-leger-sur-mesure'), L('Sur-mesure ou outil du marché', '/offres/comparatif'), L('Sur-mesure, SaaS ou no-code', '/sur-mesure-saas-no-code-comparatif'), EST],
    keywords: ['erp sur mesure ou erp du marché', 'erp léger sur mesure', 'alternative erp pme', 'sur mesure vs erp'],
  },
  'crm-sur-mesure-ou-crm-du-marche': {
    left: 'CRM sur-mesure', right: 'CRM du marché',
    description: 'CRM sur-mesure ou CRM du marché : coût par utilisateur, adaptation au cycle de vente, intégrations, reporting. Critères de choix et cas où le standard suffit.',
    answer: 'Un CRM du marché suffit quand votre cycle de vente est classique et vos utilisateurs peu nombreux. Un CRM sur-mesure se justifie quand le cycle de vente est spécifique, que l’abonnement par utilisateur devient lourd ou que le CRM doit dialoguer avec des outils internes que le standard ne connaît pas.',
    intro: ['Un CRM est utile seulement s’il est utilisé. Les échecs viennent rarement de l’outil, plus souvent d’une saisie jugée fastidieuse ou d’un outil qui ne reflète pas la façon dont l’équipe vend. Le choix du CRM est donc d’abord un choix d’adéquation.', 'Pour une équipe de quelques personnes à cycle simple, un CRM du marché est presque toujours le bon point de départ. Le sur-mesure prend le relais quand le standard devient une contrainte.'],
    rows: [
      { criterion: 'Adaptation au cycle de vente', left: 'Étapes, champs et règles à votre image', right: 'Paramétrable dans les limites de l’outil' },
      { criterion: 'Coût par utilisateur', left: 'Aucun abonnement par utilisateur', right: 'Mensuel par utilisateur, croît avec l’équipe' },
      { criterion: 'Intégrations internes', left: 'Reliées à vos outils sur mesure', right: 'Connecteurs standards, parfois payants' },
      { criterion: 'Reporting', left: 'Tableaux de bord exactement utiles', right: 'Rapports génériques à composer' },
      { criterion: 'Facilité d’adoption', left: 'Interface réduite à ce que l’équipe utilise', right: 'Nombreuses fonctions, parfois intimidantes' },
      { criterion: 'Données', left: 'Hébergées où vous décidez', right: 'Chez l’éditeur' },
      { criterion: 'Démarrage', left: 'Quelques semaines', right: 'Immédiat' },
    ],
    whenLeft: ['Votre cycle de vente comprend des étapes que les CRM standards ne modélisent pas.', 'Le CRM doit lire ou écrire dans un autre outil interne.', 'L’équipe grandit et le coût par utilisateur pèse.', 'Vous voulez que la saisie soit la plus courte possible.'],
    whenRight: ['Votre équipe commerciale est petite et votre cycle simple.', 'Vous voulez démarrer aujourd’hui.', 'Les besoins standard (contacts, opportunités, tâches) vous suffisent.', 'Vous n’avez pas d’autre outil à relier.'],
    callout: { tone: 'tip', title: 'Commencez par le suivi des affaires', text: 'Si vous hésitez, testez d’abord un modèle de suivi des affaires sur tableur : il révèle les champs vraiment utiles à votre équipe, utiles pour choisir ensuite un outil ou le faire construire.' },
    faq: [
      { q: 'Quel budget pour un CRM sur-mesure ?', a: 'Un CRM sur-mesure se situe généralement entre 5 000 et 20 000 € selon le périmètre, avec une maintenance facultative de 14 à 20 % par an. Le cadrage est gratuit.' },
      { q: 'Peut-on migrer depuis un CRM existant ?', a: 'Oui : les contacts, entreprises et historiques s’importent. La migration est chiffrée après une analyse des données existantes.' },
    ],
    links: [L('Création de CRM sur-mesure', '/creation-crm-sur-mesure'), L('Modèle Excel : suivi des clients et des affaires', '/modeles/suivi-des-clients-et-affaires'), L('Application web pour le directeur commercial', '/pour/directeur-commercial'), EST],
    keywords: ['crm sur mesure ou crm du marché', 'crm sur mesure prix', 'alternative crm abonnement', 'créer son crm'],
  },
  'intranet-sur-mesure-ou-outil-collaboratif': {
    left: 'Intranet sur-mesure', right: 'Outil collaboratif du marché',
    description: 'Intranet sur-mesure ou outil collaboratif du marché : documents, annuaire, processus internes, droits d’accès, coût et adoption par les équipes.',
    answer: 'Un outil collaboratif du marché suffit pour la messagerie, le partage de documents et les projets simples. Un intranet sur-mesure se justifie quand il doit porter vos processus internes (demandes, validations, annuaire, procédures) avec des droits d’accès précis et une interface réduite à ce que les équipes utilisent.',
    intro: ['Beaucoup d’entreprises possèdent déjà un outil collaboratif et se demandent pourquoi l’intranet ne vit pas. La raison est souvent la même : l’outil est généraliste, l’information est éparpillée et personne ne sait où chercher.', 'Un intranet sur-mesure ne remplace pas la messagerie. Il rassemble ce qui est propre à votre organisation : qui fait quoi, quelles demandes passent par où, quelles procédures s’appliquent.'],
    rows: [
      { criterion: 'Processus internes', left: 'Demandes et validations modélisées', right: 'Surtout partage et discussion' },
      { criterion: 'Droits d’accès', left: 'Par rôle, service, site', right: 'Par espace ou équipe' },
      { criterion: 'Annuaire et organigramme', left: 'Intégrés à vos données RH', right: 'Souvent saisis à la main' },
      { criterion: 'Recherche', left: 'Sur vos contenus et vos données', right: 'Dans l’outil seulement' },
      { criterion: 'Coût', left: 'À partir de 5 000 €, sans licence par utilisateur', right: 'Abonnement par utilisateur' },
      { criterion: 'Démarrage', left: 'Quelques semaines', right: 'Immédiat' },
      { criterion: 'Adoption', left: 'Interface aux couleurs et usages de l’entreprise', right: 'Variable selon l’outil et la formation' },
    ],
    whenLeft: ['Vous avez des processus internes à digitaliser (congés, achats, demandes IT).', 'Les droits d’accès doivent suivre l’organisation.', 'Vous voulez un point d’entrée unique vers vos outils.', 'Le coût par utilisateur d’un outil du marché pèse sur un grand effectif.'],
    whenRight: ['Vous cherchez surtout messagerie, visio et partage de fichiers.', 'L’équipe est petite.', 'Vous voulez un outil prêt tout de suite.', 'Vos processus internes sont simples.'],
    callout: { tone: 'info', title: 'Commencer petit', text: 'Un intranet se construit par lots : annuaire et actualités d’abord, puis une première demande (congés, achats), puis les suivantes. On valide l’usage avant d’élargir.' },
    faq: [
      { q: 'Combien coûte un intranet sur-mesure ?', a: 'Entre 5 000 et 20 000 € selon le nombre de modules. Un intranet de départ (annuaire, actualités, une demande) se situe dans le bas de cette fourchette.' },
      { q: 'L’intranet remplace-t-il notre messagerie ?', a: 'Non : il s’appuie dessus. L’intranet organise l’accès à l’information et aux demandes ; la messagerie reste l’outil de discussion.' },
    ],
    links: [L('Qu’est-ce qu’un intranet ?', '/questions/qu-est-ce-qu-un-intranet'), L('Application web pour le DRH', '/pour/directeur-des-ressources-humaines'), L('Sur-mesure, SaaS ou no-code', '/sur-mesure-saas-no-code-comparatif'), EST],
    keywords: ['intranet sur mesure', 'intranet entreprise sur mesure ou outil du marché', 'créer un intranet', 'portail interne entreprise'],
  },
  'freelance-ou-agence': {
    left: 'Freelance', right: 'Agence',
    description: 'Freelance ou agence pour une application web : coût, continuité, compétences, responsabilité et risques. Critères pour choisir selon la taille et l’enjeu du projet.',
    answer: 'Un freelance convient aux projets bien délimités, avec un budget serré et une personne de confiance. Une agence ou un studio convient quand le projet demande plusieurs compétences, une continuité en cas d’absence et un engagement contractuel sur la maintenance. Dans les deux cas, exigez la livraison du code.',
    intro: ['Le choix dépend moins du statut que du risque que vous acceptez. Un freelance expérimenté peut livrer un excellent projet ; le risque est la dépendance à une seule personne. Une agence réduit ce risque, mais peut multiplier les intermédiaires.', 'Un studio de petite taille, où la personne qui vous répond est celle qui développe, est souvent un compromis efficace.'],
    rows: [
      { criterion: 'Coût', left: 'Souvent plus bas, sans frais de structure', right: 'Souvent plus haut, structure et gestion incluses' },
      { criterion: 'Compétences', left: 'Une personne : forte dans son domaine', right: 'Plusieurs profils : développement, design, sécurité' },
      { criterion: 'Continuité', left: 'Dépend d’une seule personne', right: 'Relais possible en cas d’absence' },
      { criterion: 'Interlocuteur', left: 'Direct', right: 'Parfois un chargé de projet intermédiaire' },
      { criterion: 'Maintenance', left: 'À négocier, disponibilité variable', right: 'Souvent contractuelle' },
      { criterion: 'Montée en charge', left: 'Limitée', right: 'Plus facile à renforcer' },
      { criterion: 'Risque contractuel', left: 'Vérifier statut, assurance et propriété du code', right: 'Cadre plus formalisé' },
    ],
    whenLeft: ['Le périmètre est bien délimité et le budget serré.', 'Vous avez confiance en la personne et ses références.', 'Vous pouvez tolérer une dépendance si le code est livré et documenté.', 'Vous gérez vous-même le suivi.'],
    whenRight: ['Le projet demande plusieurs compétences ou une montée en charge.', 'Vous voulez un engagement sur la maintenance.', 'L’outil est critique pour l’activité.', 'Vous préférez un cadre contractuel complet.'],
    callout: { tone: 'warn', title: 'Dans tous les cas', text: 'Exigez par écrit : la propriété du code et de la documentation, un périmètre précis, des livraisons par lots avec démonstration et la possibilité de reprendre le projet ailleurs.' },
    faq: [
      { q: 'Quel interlocuteur chez Trinity Studio ?', a: 'Un studio de petite taille : la personne qui échange avec vous est celle qui réalise le projet. Le code source vous est livré.' },
      { q: 'Quelles références demander ?', a: 'Des réalisations proches de votre secteur ou de votre taille, et si possible un contact client à qui parler.' },
    ],
    links: [L('Comment choisir un prestataire de développement ?', '/questions/comment-choisir-un-prestataire-de-developpement'), L('8 questions à poser au prestataire', '/offres/questions-prestataire'), BUDGET, EST],
    keywords: ['freelance ou agence développement', 'choisir un freelance web', 'agence ou développeur indépendant', 'prestataire application web'],
  },
  'equipe-interne-ou-prestataire': {
    left: 'Équipe interne', right: 'Prestataire externe',
    description: 'Équipe interne ou prestataire externe pour développer une application métier : coûts réels, recrutement, maintenance, flexibilité et connaissance du métier.',
    answer: 'Une équipe interne se justifie quand le développement est continu et au cœur de l’activité. Un prestataire externe est plus adapté quand le besoin est ponctuel, que le recrutement serait long ou que l’entreprise n’a pas de culture technique : on achète un résultat, pas une équipe à encadrer.',
    intro: ['Recruter un développeur semble simple sur le papier. En pratique, il faut le trouver, l’encadrer, lui fournir un environnement, prévoir son remplacement et occuper son temps de façon continue.', 'À l’inverse, un prestataire apporte une expertise immédiate, mais connaît moins votre métier au départ. Les deux modèles peuvent se combiner : prestataire pour construire, interne pour faire vivre.'],
    rows: [
      { criterion: 'Coût', left: 'Salaire chargé toute l’année, encadrement et outils', right: 'Budget par projet, maintenance facultative' },
      { criterion: 'Délai de démarrage', left: 'Recrutement : souvent plusieurs mois', right: 'Après cadrage, quelques semaines' },
      { criterion: 'Connaissance du métier', left: 'Forte, progressive', right: 'À acquérir pendant le cadrage' },
      { criterion: 'Flexibilité', left: 'Charge à occuper même en creux', right: 'Pic de charge sans engagement durable' },
      { criterion: 'Risque de départ', left: 'Perte de savoir si non documenté', right: 'Code et documentation livrés' },
      { criterion: 'Compétences', left: 'Celles de la personne recrutée', right: 'Large selon le prestataire' },
      { criterion: 'Pilotage', left: 'Interne, demande du temps de management', right: 'Par lots et démonstrations' },
    ],
    whenLeft: ['Le développement est continu et stratégique.', 'Vous avez de quoi encadrer et occuper une équipe.', 'La confidentialité l’exige.', 'La connaissance du métier prime.'],
    whenRight: ['Le besoin est borné dans le temps.', 'Vous n’avez pas de culture technique en interne.', 'Vous voulez démarrer vite.', 'Vous préférez un budget connu à l’avance.'],
    callout: { tone: 'tip', title: 'Modèle mixte', text: 'Faire construire l’application par un prestataire qui livre le code et la documentation permet ensuite à une équipe interne, ou à un autre prestataire, de la reprendre.' },
    faq: [
      { q: 'Que se passe-t-il si le prestataire disparaît ?', a: 'Si le code source et la documentation vous sont livrés, un autre développeur peut reprendre le projet. C’est la principale protection à exiger.' },
      { q: 'Peut-on internaliser plus tard ?', a: 'Oui : l’application reste la vôtre. L’internalisation est plus simple quand le code est lisible et documenté.' },
    ],
    links: [L('Comment choisir un prestataire de développement ?', '/questions/comment-choisir-un-prestataire-de-developpement'), L('Application web pour le directeur technique', '/pour/directeur-technique'), BUDGET, EST],
    keywords: ['équipe interne ou prestataire', 'internaliser développement web', 'externaliser application métier', 'recruter un développeur ou prestataire'],
  },
  'forfait-ou-regie': {
    left: 'Prix forfaitaire', right: 'Régie',
    description: 'Prix forfaitaire ou régie pour une application web : visibilité du budget, souplesse, risques de dérive. Quand choisir l’un ou l’autre, et le compromis par lots.',
    answer: 'Le forfait fixe le prix pour un périmètre écrit : vous savez ce que vous payez, mais le périmètre doit être précis. La régie facture le temps passé : plus souple si le besoin évolue, mais le budget peut dériver. Un forfait par lots, avec plafond, combine les deux avantages.',
    intro: ['Ce choix tient à un arbitrage : certitude du prix ou souplesse du périmètre. Plus le besoin est clair, plus le forfait est adapté. Plus il est exploratoire, plus la régie ou le découpage en petits lots se justifie.', 'Chez Trinity Studio, les projets sont chiffrés entre 5 000 et 20 000 € après un cadrage gratuit, avec un budget plafonné et une livraison par lots.'],
    rows: [
      { criterion: 'Visibilité du budget', left: 'Prix connu à l’avance', right: 'Estimation, à confirmer au fil du temps' },
      { criterion: 'Souplesse du périmètre', left: 'Faible : tout changement se chiffre', right: 'Forte : on réoriente librement' },
      { criterion: 'Risque de dérive', left: 'Porté par le prestataire sur le périmètre convenu', right: 'Porté par le client' },
      { criterion: 'Qualité du cadrage', left: 'Indispensable', right: 'Moins critique au départ' },
      { criterion: 'Suivi', left: 'Livrables et jalons', right: 'Temps passé et comptes rendus' },
      { criterion: 'Adapté à', left: 'Besoin clair et stable', right: 'Besoin exploratoire ou évolutif' },
    ],
    whenLeft: ['Le périmètre est écrit et stable.', 'Vous avez un budget à ne pas dépasser.', 'Vous voulez comparer des devis entre prestataires.', 'Vous préférez payer par livrable.'],
    whenRight: ['Le besoin est encore flou.', 'Vous voulez piloter au fil de l’eau.', 'Le périmètre évoluera en cours de route.', 'Vous disposez de quelqu’un pour suivre le temps passé.'],
    callout: { tone: 'tip', title: 'Le compromis par lots', text: 'Découper le projet en lots courts, chacun au forfait, permet de garder un prix connu tout en ajustant le périmètre entre deux lots.' },
    faq: [
      { q: 'Que se passe-t-il si le périmètre change en cours de forfait ?', a: 'La modification est chiffrée et validée avant d’être réalisée. Rien n’est ajouté sans votre accord écrit.' },
      { q: 'Peut-on plafonner une régie ?', a: 'Oui : une régie avec plafond de budget et comptes rendus réguliers limite la dérive.' },
    ],
    links: [L('Que faire si le projet dépasse le budget ?', '/questions/que-faire-si-le-projet-depasse-le-budget'), L('Que comprend le prix d’une application web ?', '/questions/que-comprend-le-prix-d-une-application-web'), BUDGET, EST],
    keywords: ['forfait ou régie développement', 'prix fixe ou temps passé', 'devis forfaitaire application web', 'régie développement web'],
  },
  'prestataire-local-ou-a-distance': {
    left: 'Prestataire local', right: 'Prestataire à distance',
    description: 'Prestataire local ou à distance pour une application web : communication, coût, disponibilité, confiance. Ce qui compte vraiment pour la réussite du projet.',
    answer: 'Pour une application web, la distance compte peu si la communication est bonne : visioconférence, démonstrations régulières et documents partagés suffisent. Un prestataire local rassure et facilite les ateliers sur place ; à distance, le choix s’élargit et le coût peut baisser. L’important est la méthode et les références.',
    intro: ['Une application web se conçoit et se teste à l’écran. Les ateliers de cadrage peuvent se faire en visioconférence, et les livraisons par lots avec démonstration fonctionnent aussi bien à distance que sur place.', 'La proximité reste un avantage quand il faut observer sur place un atelier, un entrepôt ou un chantier pour comprendre le métier. Dans ce cas, une ou deux visites suffisent souvent.'],
    rows: [
      { criterion: 'Ateliers de cadrage', left: 'Sur place, observation du terrain', right: 'En visioconférence, avec écran partagé' },
      { criterion: 'Choix de prestataires', left: 'Limité à la zone', right: 'Toute la France et au-delà' },
      { criterion: 'Coût', left: 'Variable selon la zone', right: 'Souvent plus de choix de tarifs' },
      { criterion: 'Réactivité', left: 'Rencontres rapides possibles', right: 'Échanges planifiés, réponses écrites' },
      { criterion: 'Confiance', left: 'Rassurante pour certains', right: 'Se construit par la régularité des livraisons' },
      { criterion: 'Suivi', left: 'Réunions sur place', right: 'Démonstrations en ligne' },
    ],
    whenLeft: ['Le métier nécessite d’observer le terrain.', 'Vous préférez les rencontres physiques.', 'Votre politique d’achat privilégie le local.', 'Le projet touche beaucoup d’utilisateurs à former sur place.'],
    whenRight: ['Vous cherchez une compétence précise.', 'Vous êtes à l’aise avec la visioconférence.', 'Le métier se comprend par échanges et documents.', 'Vous voulez élargir le choix.'],
    callout: { tone: 'info', title: 'Organisation à distance', text: 'Un cadrage en visioconférence, une démonstration à chaque lot et un point écrit hebdomadaire donnent à distance un suivi aussi net qu’en réunion.' },
    faq: [
      { q: 'Trinity Studio intervient-il partout en France ?', a: 'Oui : les projets se mènent à distance, avec des visites sur place quand le terrain l’exige.' },
      { q: 'Que faire si le prestataire est loin ?', a: 'Prévoir un atelier initial en personne si possible, puis des démonstrations régulières en visioconférence.' },
    ],
    links: [L('Développement sur-mesure près de chez vous', '/ville'), L('8 questions à poser au prestataire', '/offres/questions-prestataire'), BUDGET, EST],
    keywords: ['prestataire local ou à distance', 'développeur web proche de chez moi', 'agence web à distance', 'travailler à distance avec un développeur'],
  },
  'application-web-ou-application-mobile': {
    left: 'Application web', right: 'Application mobile',
    description: 'Application web ou application mobile pour un outil métier : coût, usages sur le terrain, mises à jour, accès hors ligne. Comment choisir et quand combiner.',
    answer: 'Pour un outil métier, l’application web est presque toujours le bon point de départ : un seul développement, accessible depuis tout navigateur, sans passage par les boutiques d’applications. L’application mobile native se justifie pour des fonctions du téléphone très spécifiques ou un usage hors ligne intensif.',
    intro: ['Une application web moderne s’adapte aux écrans d’ordinateur, de tablette et de téléphone. Elle peut même s’installer sur l’écran d’accueil. Dans la plupart des outils métier, cela suffit.', 'Une application mobile native a un coût de développement et de maintenance plus élevé, car elle suppose de suivre plusieurs plateformes et leurs règles de publication.'],
    rows: [
      { criterion: 'Développement', left: 'Un seul, pour tous les appareils', right: 'Souvent un par plateforme' },
      { criterion: 'Déploiement', left: 'Immédiat, par une adresse web', right: 'Publication dans les boutiques, validations' },
      { criterion: 'Mises à jour', left: 'Instantanées pour tous', right: 'Installées par chaque utilisateur' },
      { criterion: 'Fonctions du téléphone', left: 'Appareil photo, localisation, notifications selon navigateur', right: 'Accès le plus complet' },
      { criterion: 'Usage hors ligne', left: 'Possible avec mise en cache', right: 'Plus abouti' },
      { criterion: 'Coût', left: 'À partir de 5 000 €', right: 'Généralement plus élevé' },
      { criterion: 'Accès', left: 'Depuis tout navigateur', right: 'Après installation' },
    ],
    whenLeft: ['Vos utilisateurs ont un ordinateur et parfois un téléphone.', 'Vous voulez déployer vite et à tous.', 'Vos besoins se limitent à saisir, consulter, valider.', 'Vous souhaitez maîtriser le budget.'],
    whenRight: ['Vous avez besoin de fonctions avancées du téléphone.', 'L’usage hors ligne est intensif.', 'L’application sera distribuée au grand public via les boutiques.', 'Les performances graphiques sont critiques.'],
    callout: { tone: 'tip', title: 'Commencez par le web', text: 'Valider l’usage avec une application web adaptée aux mobiles coûte moins cher. Si un besoin natif apparaît ensuite, il sera mieux défini.' },
    faq: [
      { q: 'Une application web fonctionne-t-elle sur téléphone ?', a: 'Oui : elle s’adapte à la taille de l’écran et peut être ajoutée à l’écran d’accueil comme une application.' },
      { q: 'Peut-on passer au natif plus tard ?', a: 'Oui : l’interface de programmation de l’application web peut servir une application mobile ultérieure.' },
    ],
    links: [L('Application web installable ou native', '/comparer/pwa-ou-application-native'), L('Création d’application web', '/creation-application-web'), BUDGET, EST],
    keywords: ['application web ou application mobile', 'web app ou app native', 'outil métier mobile', 'créer application mobile entreprise'],
  },
  'pwa-ou-application-native': {
    left: 'Application web installable (PWA)', right: 'Application native',
    description: 'Application web installable (PWA) ou application native : installation, notifications, hors ligne, coût, publication. Quand la PWA suffit pour un outil métier.',
    answer: 'Une application web installable (PWA) s’ajoute à l’écran d’accueil, fonctionne partiellement hors ligne et peut envoyer des notifications, sans passer par les boutiques. Elle suffit à la plupart des outils métier. Une application native reste préférable pour des fonctions matérielles avancées ou une diffusion grand public.',
    intro: ['Une PWA est une application web enrichie : elle s’installe, se lance en plein écran et conserve certaines données localement. Pour un outil métier, c’est souvent la solution la plus économique.', 'Les capacités varient selon les appareils et les navigateurs. Il faut donc vérifier, avant de choisir, que les fonctions dont vous avez besoin sont disponibles sur les appareils de vos utilisateurs.'],
    rows: [
      { criterion: 'Installation', left: 'Depuis le navigateur, en un geste', right: 'Depuis la boutique d’applications' },
      { criterion: 'Publication', left: 'Aucune validation de boutique', right: 'Soumission, règles et délais' },
      { criterion: 'Notifications', left: 'Selon appareil et navigateur', right: 'Complètes' },
      { criterion: 'Hors ligne', left: 'Partiel, par mise en cache', right: 'Complet' },
      { criterion: 'Fonctions matérielles', left: 'Appareil photo, localisation, selon navigateur', right: 'Accès étendu' },
      { criterion: 'Coût', left: 'Compris dans l’application web', right: 'Développement et maintenance supplémentaires' },
      { criterion: 'Mises à jour', left: 'Immédiates', right: 'À installer' },
    ],
    whenLeft: ['Outil métier interne ou client B2B.', 'Vous voulez éviter les boutiques.', 'Vos besoins hors ligne sont modérés.', 'Le budget compte.'],
    whenRight: ['Fonctions matérielles avancées.', 'Diffusion grand public via les boutiques.', 'Hors ligne complet.', 'Exigences de performance élevées.'],
    callout: { tone: 'warn', title: 'À vérifier avant de choisir', text: 'Testez sur les appareils réels de vos utilisateurs les fonctions dont vous dépendez (notifications, appareil photo, hors ligne), car la prise en charge varie selon les systèmes.' },
    faq: [
      { q: 'Une PWA remplace-t-elle une application native ?', a: 'Pour un outil métier, souvent oui. Pour une application grand public ou très dépendante du matériel, non.' },
      { q: 'Combien coûte une PWA ?', a: 'Elle est comprise dans une application web bien conçue : pas de surcoût important. Les projets se situent entre 5 000 et 20 000 €.' },
    ],
    links: [L('Application web ou application mobile', '/comparer/application-web-ou-application-mobile'), L('Création d’application web', '/creation-application-web'), BUDGET, EST],
    keywords: ['pwa ou application native', 'progressive web app entreprise', 'pwa outil métier', 'application installable sans boutique'],
  },
  'hebergement-france-ou-cloud-international': {
    left: 'Hébergement en France', right: 'Cloud international',
    description: 'Hébergement en France ou cloud international pour une application web : RGPD, souveraineté, performances, coût. Critères de choix pour les données d’une PME.',
    answer: 'Un hébergement en France ou dans l’Union européenne simplifie le respect du RGPD et rassure vos clients. Un cloud international offre plus de services et une présence mondiale, mais impose de vérifier les transferts de données. Pour des données de clients européens, l’hébergement européen est généralement le choix prudent.',
    intro: ['Le lieu d’hébergement ne garantit pas à lui seul la conformité, mais il simplifie l’analyse : pas de transfert hors de l’Union, des interlocuteurs soumis au même droit, un point d’appui pour vos clients exigeants.', 'Un cloud international propose souvent une offre plus large et des tarifs d’échelle. Il convient quand l’audience est mondiale ou quand certains services n’existent pas ailleurs.'],
    rows: [
      { criterion: 'RGPD', left: 'Données dans l’Union : analyse simplifiée', right: 'Transferts hors Union à encadrer' },
      { criterion: 'Exigences clients', left: 'Souvent demandé par les grands comptes', right: 'À justifier' },
      { criterion: 'Services disponibles', left: 'Suffisants pour la plupart des outils métier', right: 'Catalogue très large' },
      { criterion: 'Performances', left: 'Excellentes pour une audience européenne', right: 'Meilleures pour une audience mondiale' },
      { criterion: 'Coût', left: 'Compétitif pour une PME', right: 'Variable, tarification parfois complexe' },
      { criterion: 'Réversibilité', left: 'Données exportables', right: 'Dépend des services utilisés' },
    ],
    whenLeft: ['Données de clients européens.', 'Vos clients exigent un hébergement dans l’Union.', 'Vous êtes une PME ou une ETI européenne.', 'Vous préférez un cadre juridique unique.'],
    whenRight: ['Audience mondiale à servir au plus près.', 'Services spécifiques indisponibles ailleurs.', 'Intégration avec un écosystème déjà en place.', 'Besoin de très forte montée en charge.'],
    callout: { tone: 'warn', title: 'Vérifiez par écrit', text: 'Demandez à votre prestataire où sont hébergées les données, par qui, et comment elles sont sauvegardées et exportées. Pour la conformité, rapprochez-vous de votre conseil.' },
    faq: [
      { q: 'L’hébergement en France rend-il conforme au RGPD ?', a: 'Non : il simplifie l’analyse, mais la conformité dépend aussi des finalités, des durées de conservation, des droits des personnes et de la sécurité.' },
      { q: 'Où héberge Trinity Studio ?', a: 'Le lieu d’hébergement se choisit avec vous lors du cadrage, en fonction de vos exigences et de celles de vos clients.' },
    ],
    links: [L('RGPD et application web métier', '/questions/rgpd-et-application-web-metier'), BUDGET, EST],
    keywords: ['hébergement france ou cloud', 'hébergement données rgpd', 'souveraineté données pme', 'hébergeur européen application web'],
  },
  'reconstruire-ou-faire-evoluer': {
    left: 'Reconstruire', right: 'Faire évoluer l’existant',
    description: 'Reconstruire une application ou faire évoluer l’existant : dette technique, coût, risques, délai. Critères pour décider avant de relancer un projet.',
    answer: 'Faire évoluer l’existant est préférable quand le code est lisible, documenté et que les défauts sont localisés. Reconstruire se justifie quand la technologie est obsolète, que chaque modification coûte de plus en plus cher ou que personne ne maîtrise plus le code. Un audit du code tranche en quelques jours.',
    intro: ['Reconstruire séduit parce que l’on repart propre. Mais c’est un projet entier, avec son lot d’imprévus, et l’ancien outil doit continuer à fonctionner pendant ce temps.', 'Faire évoluer évite la rupture, mais finit par coûter plus cher que reconstruire quand le code a trop vieilli. L’arbitrage se fait sur des faits : qualité du code, coût des évolutions, risques de sécurité.'],
    rows: [
      { criterion: 'Coût immédiat', left: 'Projet complet à financer', right: 'Évolutions au fil de l’eau' },
      { criterion: 'Risque', left: 'Projet à mener, régressions possibles', right: 'Faible si le code est sain' },
      { criterion: 'Délai', left: 'Plusieurs semaines à plusieurs mois', right: 'Évolutions rapides' },
      { criterion: 'Dette technique', left: 'Éliminée', right: 'Conservée' },
      { criterion: 'Sécurité', left: 'Technologies à jour', right: 'Dépend de l’âge des composants' },
      { criterion: 'Coût à long terme', left: 'Maintenance simplifiée', right: 'Croissant si le code vieillit' },
    ],
    whenLeft: ['Technologie abandonnée ou non maintenue.', 'Chaque modification prend des semaines.', 'Plus personne ne comprend le code.', 'Failles de sécurité difficiles à corriger.'],
    whenRight: ['Le code est lisible et documenté.', 'Les défauts sont localisés.', 'Le budget ou le calendrier ne permet pas une reconstruction.', 'L’outil fonctionne bien pour l’essentiel.'],
    callout: { tone: 'tip', title: 'Auditer avant de décider', text: 'Un audit de quelques jours (lisibilité, dépendances obsolètes, tests, sécurité) donne les éléments chiffrés pour choisir sans idée préconçue.' },
    faq: [
      { q: 'Peut-on reconstruire par étapes ?', a: 'Oui : remplacer module par module évite la rupture. Les données existantes sont migrées au fur et à mesure.' },
      { q: 'Combien coûte une migration de données ?', a: 'Cela dépend du volume et de la qualité des données. La migration est chiffrée après une analyse du système existant.' },
    ],
    links: [L('Migration depuis un ancien système', '/migration'), L('Remplacer un outil existant', '/remplacer'), BUDGET, EST],
    keywords: ['refonte ou évolution application', 'reconstruire application métier', 'dette technique décision', 'refonte application existante'],
  },
  'version-minimale-ou-version-complete': {
    left: 'Version minimale', right: 'Version complète',
    description: 'Version minimale ou version complète d’une application web : budget, risques, retours des utilisateurs. Comment découper un projet en lots pour livrer vite et ajuster.',
    answer: 'Démarrer par une version minimale réduit le budget initial, accélère la mise en service et permet d’ajuster selon les retours réels. Une version complète d’emblée se justifie quand le périmètre est clair, réglementé ou que l’outil n’est utile qu’une fois entièrement en place. Un découpage en lots est souvent le bon compromis.',
    intro: ['Une version minimale n’est pas une version bâclée : c’est le plus petit ensemble de fonctions qui apporte déjà de la valeur. Elle sert d’abord à vérifier que l’outil est utilisé.', 'Le risque de la version complète est de construire des fonctions que personne n’utilisera. Le risque de la version minimale est de multiplier les allers-retours si le cadrage a été trop léger.'],
    rows: [
      { criterion: 'Budget initial', left: 'Bas : à partir de 5 000 €', right: 'Plus élevé, jusqu’à 20 000 €' },
      { criterion: 'Délai de mise en service', left: 'Court', right: 'Plus long' },
      { criterion: 'Retours des utilisateurs', left: 'Précoces, orientent la suite', right: 'Tardifs' },
      { criterion: 'Risque de fonctions inutiles', left: 'Faible', right: 'Plus élevé' },
      { criterion: 'Risque d’incohérence', left: 'Si les lots ne sont pas pensés ensemble', right: 'Faible' },
      { criterion: 'Adapté à', left: 'Besoin à valider', right: 'Besoin stable ou réglementé' },
    ],
    whenLeft: ['Vous hésitez sur les usages.', 'Le budget est contraint.', 'Vous voulez gagner du temps tout de suite.', 'Les utilisateurs doivent être associés.'],
    whenRight: ['Le périmètre est écrit et validé.', 'Une exigence réglementaire impose des fonctions précises.', 'L’outil ne vaut que complet.', 'Vous avez un calendrier ferme.'],
    callout: { tone: 'tip', title: 'Le bon compromis', text: 'Planifiez dès le début le projet complet, mais livrez-le par lots : le premier lot apporte déjà de la valeur et les suivants s’ajustent.' },
    faq: [
      { q: 'Comment choisir le contenu du premier lot ?', a: 'Retenez ce qui supprime la tâche la plus pénible ou la plus risquée. C’est ce qui sera adopté le plus vite.' },
      { q: 'Les lots coûtent-ils plus cher au total ?', a: 'Pas nécessairement : la conception d’ensemble est faite une fois, et chaque lot est chiffré.' },
    ],
    links: [L('Que comprend le prix d’une application web ?', '/questions/que-comprend-le-prix-d-une-application-web'), L('Estimateur de budget', '/offres/estimateur'), L('Cahier des charges', '/cahier-des-charges'), BUDGET],
    keywords: ['mvp ou version complète', 'version minimale application web', 'découper un projet en lots', 'livraison par lots développement'],
  },
};
