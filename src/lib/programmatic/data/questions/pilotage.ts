import type { QuestionData } from '../questions';

const EST = { label: 'Estimer mon budget en 2 minutes', href: '/offres/estimateur' };

export const Q_PILOTAGE: Record<string, QuestionData> = {
  'mon-developpeur-est-parti-que-faire': {
    description: 'Votre développeur ou prestataire est parti et l’application continue de tourner : quoi récupérer, comment évaluer l’état du code, qui peut reprendre.',
    answer: 'Si votre développeur est parti, récupérez sans attendre les accès (code, hébergement, domaine, services tiers), faites une sauvegarde complète, puis demandez un audit court du code à un autre prestataire. Selon l’état, vous ferez évoluer l’existant ou le reconstruirez. Ne touchez à rien qui fonctionne avant d’avoir sauvegardé.',
    sections: [
      { title: 'Les trois urgences', paragraphs: ['Les accès : à qui appartiennent l’hébergement, le nom de domaine, le dépôt de code, les services externes ? Si ces éléments sont au nom de la personne partie, régularisez-les. Les sauvegardes : existent-elles, sont-elles récentes et restaurables ? La documentation : y a-t-il quelque chose d’écrit sur le fonctionnement ?'] },
      { title: 'Ensuite', paragraphs: ['Un audit de quelques jours évalue la lisibilité du code, les dépendances obsolètes, la sécurité et les tests. Il chiffre deux options : faire évoluer l’existant ou reconstruire. Vous décidez avec des chiffres, pas dans l’urgence.'] },
    ],
    callout: { tone: 'tip', title: 'Pour que cela ne se reproduise pas', text: 'Exigez le code, la documentation et les accès à votre nom dans tout contrat de développement, et faites vérifier la restauration des sauvegardes.' },
    faq: [
      { q: 'Peut-on reprendre sans le code source ?', a: 'Très difficilement. Sans code, il faut reconstruire à partir du comportement observé et des données.' },
      { q: 'Combien de temps pour reprendre la main ?', a: 'Quelques jours d’audit, puis un plan par lots selon l’état de l’application.' },
    ],
    links: [{ label: 'Checklist : reprise d’une application existante', href: '/checklists/reprise-d-une-application-existante' }, { label: 'Reprendre l’application d’un autre prestataire', href: '/questions/peut-on-reprendre-l-application-d-un-autre-prestataire' }, { label: 'Audit des personnes clés', href: '/audit-dependances-personnes-cles' }],
    keywords: ['développeur parti que faire', 'reprendre une application sans développeur', 'application orpheline', 'prestataire disparu'],
  },
  'comment-savoir-si-mon-outil-est-devenu-trop-limite': {
    description: 'Comment savoir si votre outil actuel est devenu trop limité : ressaisie, contournements, erreurs, lenteur, personnes clés. Cinq signes et que faire ensuite.',
    answer: 'Votre outil est devenu trop limité quand les équipes le contournent avec des fichiers, ressaisissent les mêmes données, passent du temps à vérifier des chiffres, dépendent d’une personne qui seule le comprend, ou que chaque évolution demandée est refusée ou très coûteuse. Plusieurs de ces signes à la fois justifient d’étudier un remplacement.',
    sections: [
      { title: 'Cinq signes à repérer', paragraphs: ['Des fichiers parallèles apparaissent. Les mêmes informations sont saisies à plusieurs endroits. Les chiffres diffèrent selon la source. Une seule personne sait faire certaines opérations. Les demandes d’évolution restent sans réponse ou sont chiffrées hors de proportion.'] },
      { title: 'Que faire ensuite', paragraphs: ['Chiffrez le coût du contournement (temps, erreurs, affaires manquées), comparez-le au budget d’un remplacement ou d’une extension, et commencez par le point le plus coûteux plutôt que par un grand projet.'] },
    ],
    callout: { tone: 'tip', title: 'Mesurez', text: 'Les calculateurs du coût de la ressaisie et du temps perdu transforment ces signes en euros à partir de vos propres chiffres.' },
    faq: [
      { q: 'Faut-il tout remplacer ?', a: 'Non : on remplace d’abord le maillon qui coûte le plus et on relie le reste.' },
      { q: 'Qui peut le dire objectivement ?', a: 'Les utilisateurs au quotidien, avec un regard extérieur pour chiffrer.' },
    ],
    links: [{ label: 'Calculateur du coût de la ressaisie', href: '/calculateur-cout-ressaisie' }, { label: 'Audit gratuit de dépendance à Excel', href: '/audit-excel-gratuit' }, { label: 'Outil du marché mal adapté', href: '/remplacer/outil-du-marche-mal-adapte' }],
    keywords: ['outil trop limité', 'changer d’outil de gestion', 'signes qu’il faut changer d’outil', 'quand remplacer son outil'],
  },
  'faut-il-un-chef-de-projet-cote-client': {
    description: 'Faut-il un chef de projet côté client pour développer une application web ? Rôle, temps nécessaire, décisions à prendre, choix de la personne.',
    answer: 'Oui : même avec un prestataire, il faut une personne côté client qui connaît le métier, tranche les questions, réunit les utilisateurs et valide les livraisons. Elle consacre en général quelques heures par semaine. Sans référent, les décisions traînent et le projet dérive.',
    sections: [
      { title: 'Son rôle', paragraphs: ['Répondre aux questions du prestataire, arbitrer entre deux options, mobiliser les utilisateurs pour les démonstrations, valider chaque lot et signaler les écarts. Ce n’est pas un poste technique mais un poste de décision.'] },
      { title: 'Qui choisir', paragraphs: ['Une personne qui connaît bien le processus, a l’autorité pour décider et le temps de s’y consacrer. Idéalement, un suppléant est identifié pour les absences.'] },
    ],
    callout: { tone: 'info', title: 'Charge typique', text: 'Comptez quelques heures par semaine pendant le projet, davantage lors du cadrage et de la recette.' },
    faq: [
      { q: 'Et si personne n’a le temps ?', a: 'Le projet est à décaler ou à réduire : un projet sans référent côté client prend du retard.' },
      { q: 'Le prestataire peut-il jouer ce rôle ?', a: 'Il conduit la réalisation, mais les décisions métier restent chez vous.' },
    ],
    links: [{ label: 'Comment se passe un projet chez Trinity Studio', href: '/questions/comment-se-passe-un-projet-chez-trinity-studio' }, { label: 'Application web pour le directeur de projet', href: '/pour/directeur-de-projet' }, { label: 'Préparer un atelier de cadrage', href: '/checklists/preparer-un-atelier-de-cadrage' }],
    keywords: ['chef de projet côté client', 'référent projet application', 'rôle du client dans un projet web', 'maîtrise d’ouvrage'],
  },
  'peut-on-tester-l-application-avant-de-payer': {
    description: 'Peut-on tester l’application avant de payer ? Démonstrations par lots, environnement de test, recette, paiement échelonné : comment limiter le risque.',
    answer: 'Oui : un projet bien mené se livre par lots avec démonstration, sur un environnement de test que vous utilisez avant la mise en production. La recette permet de vérifier ce qui est livré. Un paiement échelonné suivant les livraisons limite le risque : vous ne payez le solde qu’après validation.',
    sections: [
      { title: 'Comment ça marche', paragraphs: ['Chaque lot est présenté en démonstration, puis déposé sur un environnement de test où les futurs utilisateurs l’essaient avec des cas réels. Les anomalies sont corrigées avant la bascule.'] },
      { title: 'Les garde-fous contractuels', paragraphs: ['Un périmètre écrit, des critères de recette, un paiement par jalons et une période de garantie après livraison. La propriété du code et la possibilité de reprendre ailleurs complètent la protection.'] },
    ],
    callout: { tone: 'tip', title: 'À demander', text: 'Un accès à l’environnement de test dès le premier lot, avec un jeu de données réaliste.' },
    faq: [
      { q: 'Peut-on arrêter après un lot ?', a: 'Oui si le contrat est découpé par lots : vous conservez ce qui est livré et payé.' },
      { q: 'La recette est-elle obligatoire ?', a: 'Elle est fortement recommandée : elle fixe ce qui est considéré comme terminé.' },
    ],
    links: [{ label: 'Checklist : recette d’une application web', href: '/checklists/recette-d-une-application-web' }, { label: 'Checklist : avant de signer un devis', href: '/checklists/avant-de-signer-un-devis-de-developpement' }, { label: 'Version minimale ou complète', href: '/comparer/version-minimale-ou-version-complete' }],
    keywords: ['tester avant de payer', 'environnement de test application', 'paiement par jalons développement', 'recette application'],
  },
  'quelles-garanties-apres-la-livraison': {
    description: 'Quelles garanties après la livraison d’une application web : correction des anomalies, période de garantie, maintenance, support, documentation.',
    answer: 'Après la livraison, une application web s’accompagne d’une période de garantie pendant laquelle les anomalies de la version livrée sont corrigées sans frais, de la documentation et du code source. Au-delà, la maintenance facultative (14 à 20 % du budget par an) couvre mises à jour, sécurité, support et petites évolutions.',
    sections: [
      { title: 'Ce que couvre la garantie', paragraphs: ['Les défauts de la version livrée par rapport au périmètre convenu. Elle ne couvre pas les évolutions nouvelles ni les pannes dues à des changements extérieurs (service tiers modifié, par exemple).'] },
      { title: 'Après la garantie', paragraphs: ['La maintenance prend le relais : mises à jour de sécurité, surveillance, correction, assistance. Elle est facultative, mais utile pour tout outil dont l’activité dépend.'] },
    ],
    callout: { tone: 'info', title: 'À écrire dans le contrat', text: 'La durée de la garantie, les délais de correction et ce qui est inclus ou non.' },
    faq: [
      { q: 'La garantie est-elle légale ou contractuelle ?', a: 'Elle est surtout contractuelle : lisez les conditions et faites-les relire par votre conseil si besoin.' },
      { q: 'Que se passe-t-il pour une panne grave ?', a: 'Elle est traitée selon les délais prévus au contrat de maintenance, d’où l’intérêt d’un SLA.' },
    ],
    links: [{ label: 'Combien coûte la maintenance ?', href: '/questions/combien-coute-la-maintenance-d-une-application-web' }, { label: 'Qu’est-ce qu’un SLA ?', href: '/questions/qu-est-ce-qu-un-sla' }, { label: 'Maintenance ou sans maintenance', href: '/comparer/maintenance-ou-sans-maintenance' }],
    keywords: ['garantie application web', 'garantie après livraison développement', 'support après livraison', 'correction des anomalies'],
  },
  'comment-eviter-qu-un-projet-derape': {
    description: 'Comment éviter qu’un projet d’application web dérape en budget et en délai : périmètre écrit, lots, référent, démonstrations, gestion des changements.',
    answer: 'Pour éviter la dérive, écrivez le périmètre, découpez en lots courts avec démonstration à chacun, désignez un référent côté client, validez par écrit chaque changement avec son coût, et plafonnez le budget. Les dérives viennent presque toujours de demandes ajoutées en cours de route sans arbitrage.',
    sections: [
      { title: 'Les causes habituelles', paragraphs: ['Un périmètre flou, des décisions tardives, des utilisateurs absents jusqu’à la recette, des demandes ajoutées « en passant », des intégrations sous-estimées.'] },
      { title: 'Les parades', paragraphs: ['Un cadrage précis, des lots courts, une liste des demandes classées par priorité, un comité de décision léger et un budget plafonné. Chaque ajout est chiffré avant d’être accepté.'] },
    ],
    callout: { tone: 'tip', title: 'La règle d’or', text: 'Pour ajouter une fonction, on en retire une ou on accepte un lot de plus. Rien n’est gratuit, mais tout est visible.' },
    faq: [
      { q: 'Que faire si le budget est déjà dépassé ?', a: 'Reprendre la liste des fonctions, couper l’accessoire et livrer l’essentiel avant d’engager la suite.' },
      { q: 'Un forfait protège-t-il de la dérive ?', a: 'Il la limite sur le périmètre convenu ; les ajouts restent à chiffrer.' },
    ],
    links: [{ label: 'Que faire si le projet dépasse le budget ?', href: '/questions/que-faire-si-le-projet-depasse-le-budget' }, { label: 'Prix forfaitaire ou régie', href: '/comparer/forfait-ou-regie' }, { label: 'Faut-il un chef de projet côté client ?', href: '/questions/faut-il-un-chef-de-projet-cote-client' }],
    keywords: ['projet qui dérape', 'dépassement de budget développement', 'maîtriser un projet web', 'gestion du périmètre'],
  },
  'comment-proteger-la-confidentialite-de-ses-donnees-avec-un-prestataire': {
    description: 'Comment protéger la confidentialité de ses données avec un prestataire : clause de confidentialité, accès limités, environnement de test anonymisé, sous-traitants.',
    answer: 'Protégez vos données en signant une clause de confidentialité, en limitant et en traçant les accès du prestataire, en utilisant des données anonymisées pour les tests, en encadrant ses sous-traitants et en prévoyant la suppression des copies en fin de mission. Pour les données personnelles, un contrat de sous-traitance RGPD est nécessaire.',
    sections: [
      { title: 'Les protections contractuelles', paragraphs: ['Clause de confidentialité, engagement sur le lieu d’hébergement, liste des sous-traitants autorisés, obligations en cas d’incident, restitution et suppression des données en fin de contrat.'] },
      { title: 'Les protections pratiques', paragraphs: ['Des comptes nominatifs avec droits limités, des données anonymisées pour le développement et les tests, un journal des accès et la révocation des accès à la fin de la mission.'] },
    ],
    callout: { tone: 'warn', title: 'Données personnelles', text: 'Un prestataire qui traite des données personnelles pour votre compte est un sous-traitant au sens du RGPD : un contrat dédié est requis. Faites-le valider par votre conseil.' },
    faq: [
      { q: 'Peut-on tester avec de vraies données ?', a: 'Mieux vaut éviter : utilisez des données anonymisées ou fictives, sauf nécessité encadrée.' },
      { q: 'Que faire des accès à la fin ?', a: 'Les révoquer et changer les mots de passe et clés partagés.' },
    ],
    links: [{ label: 'Checklist : RGPD d’une application web', href: '/checklists/rgpd-application-web' }, { label: 'Checklist : fin de contrat avec un prestataire', href: '/checklists/fin-de-contrat-avec-un-prestataire' }, { label: 'RGPD et application web métier', href: '/questions/rgpd-et-application-web-metier' }],
    keywords: ['confidentialité des données prestataire', 'sous-traitant rgpd développement', 'clause de confidentialité', 'protéger ses données'],
  },
  'comment-convaincre-sa-direction-d-investir-dans-un-outil': {
    description: 'Comment convaincre sa direction d’investir dans un outil sur-mesure : chiffrer le coût actuel, le gain attendu, le risque, un premier lot limité.',
    answer: 'Pour convaincre une direction, chiffrez le coût de la situation actuelle (temps perdu, erreurs, affaires manquées, dépendances), présentez un premier lot limité avec budget plafonné, indiquez le gain attendu et comment il sera mesuré, et décrivez le risque de ne rien faire. Un dossier court avec des chiffres vaut mieux qu’un long argumentaire.',
    sections: [
      { title: 'Les éléments d’un dossier solide', paragraphs: ['Le problème décrit par un cas concret, son coût estimé (heures par semaine multipliées par un taux horaire, erreurs, retards de paiement), l’option proposée et son budget, le calendrier par lots et les indicateurs de réussite.'] },
      { title: 'Réduire le risque perçu', paragraphs: ['Proposez un premier lot de 5 000 € environ, une démonstration à chaque étape et un code livré. La direction décide plus facilement quand le premier pas est modeste et réversible.'] },
    ],
    callout: { tone: 'tip', title: 'Des chiffres rapides', text: 'Les calculateurs gratuits de ressaisie, de temps perdu et de pénalités de retard produisent des chiffres présentables en quelques minutes.' },
    faq: [
      { q: 'Quel retour sur investissement attendre ?', a: 'Il dépend de votre situation ; mesurez-le avec vos données avant de vous engager.' },
      { q: 'Faut-il un appel d’offres ?', a: 'Pour un projet de 5 000 à 20 000 €, comparer deux ou trois devis suffit généralement.' },
    ],
    links: [{ label: 'Comment mesurer le retour sur investissement', href: '/questions/comment-mesurer-le-retour-sur-investissement' }, { label: 'Calculateur du temps perdu', href: '/calculateur-temps-perdu-taches-manuelles' }, { label: 'Investir maintenant ou attendre', href: '/comparer/investir-maintenant-ou-attendre' }],
    keywords: ['convaincre la direction investir outil', 'business case application', 'justifier un investissement informatique', 'dossier de décision'],
  },
  'quelle-difference-entre-maquette-prototype-et-mvp': {
    description: 'Quelle différence entre maquette, prototype et MVP ? Définitions, usages, ordre logique, coût et ce que chacun permet de valider.',
    answer: 'Une maquette est un dessin des écrans, sans fonctionnement. Un prototype est une maquette cliquable qui simule le parcours. Un MVP est une première version réellement utilisable, limitée aux fonctions essentielles. La maquette valide l’ergonomie, le prototype le parcours, le MVP l’usage réel.',
    sections: [
      { title: 'Quand utiliser chacun', paragraphs: ['La maquette aide à se mettre d’accord sur les écrans. Le prototype permet de faire essayer le parcours par des utilisateurs avant de coder. Le MVP livre de la valeur et fournit des retours sur l’usage réel.'] },
      { title: 'Ne pas tout faire', paragraphs: ['Pour un outil interne, on passe souvent directement de croquis à un premier lot fonctionnel. Les étapes intermédiaires se justifient quand les écrans sont complexes ou les utilisateurs nombreux.'] },
    ],
    table: { title: 'Repères', head: ['Étape', 'Fonctionne ?', 'Sert à valider'], rows: [['Maquette', 'Non', 'La disposition des écrans'], ['Prototype', 'Simulé', 'Le parcours utilisateur'], ['MVP', 'Oui, version minimale', 'L’usage réel']] },
    callout: { tone: 'info', title: 'Notre approche', text: 'Un premier lot fonctionnel, livré en quelques semaines, remplace souvent maquette et prototype pour un outil interne.' },
    faq: [
      { q: 'Le MVP est-il jetable ?', a: 'Non : il est la base de l’application finale, enrichie lot après lot.' },
      { q: 'Faut-il payer la maquette à part ?', a: 'Cela dépend du prestataire ; elle est souvent incluse dans le cadrage.' },
    ],
    links: [{ label: 'Qu’est-ce qu’un MVP ?', href: '/questions/qu-est-ce-qu-un-mvp' }, { label: 'Version minimale ou complète', href: '/comparer/version-minimale-ou-version-complete' }, { label: 'Préparer un atelier de cadrage', href: '/checklists/preparer-un-atelier-de-cadrage' }],
    keywords: ['maquette prototype mvp', 'différence prototype mvp', 'maquette application web', 'prototype cliquable'],
  },
  'comment-migrer-sans-interrompre-l-activite': {
    description: 'Comment migrer vers un nouvel outil sans interrompre l’activité : bascule progressive, période de double saisie limitée, retour arrière, communication.',
    answer: 'Pour migrer sans interrompre l’activité, procédez par étapes : migrer d’abord un périmètre limité, faire fonctionner l’ancien et le nouvel outil en parallèle sur une courte période, basculer en dehors des pics, prévoir un retour arrière et conserver l’ancien outil en lecture seule. La communication aux équipes est aussi importante que la technique.',
    sections: [
      { title: 'La bascule progressive', paragraphs: ['On commence par une équipe ou un type de dossier. Les retours servent à corriger avant d’étendre. La période de double saisie doit rester courte, sinon elle fatigue les équipes.'] },
      { title: 'Le jour de la bascule', paragraphs: ['Sauvegarde complète, import final contrôlé, comptes testés, responsable désigné, plan de retour arrière prêt. L’ancien outil passe en lecture seule pendant quelques semaines.'] },
    ],
    callout: { tone: 'tip', title: 'Choisir le moment', text: 'Évitez les périodes de clôture ou de forte activité. Un creux d’activité réduit le risque.' },
    faq: [
      { q: 'Combien de temps dure la double saisie ?', a: 'Quelques jours à deux semaines au plus, selon la taille.' },
      { q: 'Peut-on revenir en arrière ?', a: 'Oui si un plan de retour est prévu et testé avant la bascule.' },
    ],
    links: [{ label: 'Checklist : mise en production', href: '/checklists/mise-en-production-application-web' }, { label: 'Checklist : migration de données', href: '/checklists/migration-de-donnees' }, { label: 'Former les équipes à un nouvel outil', href: '/questions/comment-former-les-equipes-a-un-nouvel-outil' }],
    keywords: ['migrer sans interruption', 'bascule vers un nouvel outil', 'double saisie migration', 'plan de retour arrière'],
  },
  'comment-choisir-les-premieres-fonctions-d-une-application': {
    description: 'Comment choisir les premières fonctions d’une application métier : classer par valeur et effort, partir de la tâche la plus pénible, éviter le « tout dès le départ ».',
    answer: 'Pour choisir les premières fonctions, listez tout ce que vous voudriez, puis classez chaque fonction par valeur pour l’activité et par effort de réalisation. Retenez les fonctions à forte valeur et effort modéré, en commençant par la tâche la plus pénible ou la plus risquée. Le reste constitue les lots suivants.',
    sections: [
      { title: 'Une méthode simple', paragraphs: ['Pour chaque fonction, posez trois questions : que perd-on si elle n’existe pas ? combien de personnes en bénéficient ? est-elle une condition de la suivante ? Les réponses ordonnent naturellement les lots.'] },
      { title: 'Les pièges', paragraphs: ['Vouloir reproduire à l’identique l’ancien outil, ajouter des fonctions pour satisfaire chacun, ou retarder le premier lot en attendant la perfection.'] },
    ],
    callout: { tone: 'tip', title: 'Test final', text: 'Si le premier lot ne supprime pas une tâche pénible que tout le monde connaît, il est mal choisi.' },
    faq: [
      { q: 'Qui décide des priorités ?', a: 'Le référent côté client, après avoir consulté les utilisateurs.' },
      { q: 'Peut-on changer d’avis entre deux lots ?', a: 'Oui, c’est l’intérêt d’une livraison par lots.' },
    ],
    links: [{ label: 'Qu’est-ce qu’un MVP ?', href: '/questions/qu-est-ce-qu-un-mvp' }, { label: 'Automatiser une tâche de gestion', href: '/automatiser' }, { label: 'Cahier des charges d’une application web', href: '/checklists/cahier-des-charges-application-web' }],
    keywords: ['premières fonctions application', 'prioriser les fonctions', 'premier lot application métier', 'roadmap application'],
  },
  'comment-mesurer-l-adoption-d-un-nouvel-outil': {
    description: 'Comment mesurer l’adoption d’un nouvel outil : taux d’utilisation, fichiers parallèles, délais, satisfaction, indicateurs de départ et d’arrivée.',
    answer: 'Mesurez l’adoption par le taux d’utilisateurs actifs, la disparition des fichiers parallèles, les délais de traitement avant et après, le nombre d’erreurs et la satisfaction des utilisateurs à un mois. Fixez ces indicateurs avant la mise en service pour pouvoir comparer, et partagez les résultats avec les équipes.',
    sections: [
      { title: 'Les indicateurs utiles', paragraphs: ['Utilisateurs actifs par semaine, nombre de dossiers traités dans l’outil par rapport à l’extérieur, temps moyen d’une opération, erreurs ou reprises, questions adressées au support.'] },
      { title: 'Que faire des résultats', paragraphs: ['Si l’usage est faible, comprendre pourquoi (fonction manquante, lourdeur, manque de formation) avant d’imposer. Les améliorations rapides montrent aux équipes qu’elles sont écoutées.'] },
    ],
    callout: { tone: 'info', title: 'Fixer l’état de départ', text: 'Relevez les chiffres avant la mise en service : sans mesure de départ, le gain reste une impression.' },
    faq: [
      { q: 'À quelle fréquence mesurer ?', a: 'Chaque semaine le premier mois, puis chaque mois.' },
      { q: 'Quel taux d’adoption viser ?', a: 'Celui où plus aucun dossier ne passe par l’ancien circuit.' },
    ],
    links: [{ label: 'Checklist : conduite du changement', href: '/checklists/conduite-du-changement-nouvel-outil' }, { label: 'Comment mesurer le retour sur investissement', href: '/questions/comment-mesurer-le-retour-sur-investissement' }, { label: 'Former les équipes à un nouvel outil', href: '/questions/comment-former-les-equipes-a-un-nouvel-outil' }],
    keywords: ['mesurer l’adoption outil', 'indicateurs d’adoption', 'taux d’utilisation application', 'suivre l’usage d’un outil'],
  },
  'qu-est-ce-que-l-hebergement-d-une-application-et-combien-ca-coute': {
    description: 'Qu’est-ce que l’hébergement d’une application web et combien coûte-t-il ? Rôle, types, sauvegardes, localisation et repères de coût pour une PME.',
    answer: 'L’hébergement est le serveur qui fait tourner votre application et conserve ses données. Il fournit aussi les sauvegardes, la sécurité de base et les performances. Pour un outil de PME, le coût est généralement modeste comparé au développement ; il dépend du volume de données, du niveau de disponibilité et de la localisation choisie.',
    sections: [
      { title: 'Ce qu’il comprend', paragraphs: ['Un serveur ou un service en ligne, le stockage des données, des sauvegardes automatiques, un certificat de sécurité, une surveillance. Le prestataire peut s’en charger pour vous ou vous accompagner dans le choix d’un hébergeur à votre nom.'] },
      { title: 'Ce qui fait varier le prix', paragraphs: ['Le volume de données, le trafic, le niveau de disponibilité attendu, la redondance et la localisation. Pour un outil interne, des offres sobres suffisent généralement ; un outil critique justifie un niveau supérieur.'] },
    ],
    callout: { tone: 'tip', title: 'À votre nom', text: 'Demandez que l’hébergement et le nom de domaine soient ouverts à votre nom : vous gardez la maîtrise en cas de changement de prestataire.' },
    faq: [
      { q: 'Où héberger ses données ?', a: 'Pour des clients européens, en France ou dans l’Union simplifie la conformité.' },
      { q: 'Les sauvegardes sont-elles comprises ?', a: 'Elles doivent l’être et leur restauration doit être testée régulièrement.' },
    ],
    links: [{ label: 'Où héberger une application web ?', href: '/questions/ou-heberger-une-application-web' }, { label: 'Hébergement en France ou cloud international', href: '/comparer/hebergement-france-ou-cloud-international' }, { label: 'Checklist : sécurité', href: '/checklists/securite-application-web-metier' }],
    keywords: ['hébergement application web prix', 'coût hébergement application', 'hébergement application métier', 'sauvegardes hébergement'],
  },
  'comment-fonctionne-l-authentification-a-deux-facteurs': {
    description: 'Comment fonctionne l’authentification à deux facteurs ? Principe, formes (application, message, clé), avantages et mise en place dans une application métier.',
    answer: 'L’authentification à deux facteurs demande deux preuves d’identité : quelque chose que l’on sait (mot de passe) et quelque chose que l’on possède (téléphone, clé de sécurité). Même si le mot de passe est volé, l’accès reste bloqué. Elle est recommandée pour tout compte donnant accès à des données sensibles.',
    sections: [
      { title: 'Les formes courantes', paragraphs: ['Un code temporaire généré par une application sur téléphone, un message avec un code, ou une clé physique. L’application de génération de codes et la clé offrent généralement plus de sécurité que le message.'] },
      { title: 'Dans une application métier', paragraphs: ['On l’active pour les administrateurs et les profils qui voient des données sensibles, puis on l’étend selon le risque. Le confort d’usage compte : un code demandé une fois par appareil et par période limite la gêne.'] },
    ],
    callout: { tone: 'tip', title: 'Prévoir la perte', text: 'Définissez la procédure si un utilisateur perd son second facteur : vérification d’identité et réinitialisation par un administrateur.' },
    faq: [
      { q: 'Est-ce obligatoire ?', a: 'Pas toujours, mais c’est une bonne pratique. Certaines réglementations ou clients l’exigent.' },
      { q: 'Cela complique-t-il l’usage ?', a: 'Légèrement, mais bien conçue elle reste fluide.' },
    ],
    links: [{ label: 'Qu’est-ce que l’authentification unique ?', href: '/questions/qu-est-ce-que-l-authentification-unique' }, { label: 'Comment sécuriser une application web métier', href: '/questions/comment-securiser-une-application-web-metier' }, { label: 'Checklist : sécurité', href: '/checklists/securite-application-web-metier' }],
    keywords: ['authentification à deux facteurs', 'double authentification entreprise', 'mfa application', 'sécuriser les comptes'],
  },
};
