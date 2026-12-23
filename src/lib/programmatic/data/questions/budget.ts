import type { QuestionData } from '../questions';

export const Q_BUDGET: Record<string, QuestionData> = {
  'combien-coute-une-application-web-sur-mesure': {
    title: 'Combien coûte une application web sur-mesure ?',
    description: 'Une application web sur-mesure coûte de 5 000 à 20 000 € chez Trinity Studio selon le périmètre, la taille de l’entreprise et le nombre d’intégrations.',
    answer: 'Une application web sur-mesure coûte de 5 000 à 20 000 € chez Trinity Studio, jamais au-delà. Le montant dépend de la solution (un micro-CRM tient dans la partie basse, un ERP léger ou un portail patient dans la partie haute), de la taille de l’entreprise et du nombre de systèmes à brancher.',
    sections: [
      { title: 'Ce qui fait varier le prix', paragraphs: ['Quatre éléments pèsent sur le budget. Le type d’application d’abord : un suivi d’affaires simple et un ERP léger n’ont pas la même ampleur. Le nombre d’utilisateurs et de rôles ensuite, qui détermine les droits et la charge de test. Les intégrations, comptabilité, messagerie, ERP existant, qui se chiffrent entre 1 200 et 2 500 € chacune. Enfin la reprise de données : un historique propre s’importe vite, un historique désordonné demande du nettoyage.', 'Ces paramètres sont ceux du modèle de chiffrage publié par Trinity Studio. Les pages de prix du site appliquent le même calcul, ce qui permet d’obtenir une estimation avant tout échange.'] },
      { title: 'Pourquoi un plafond à 20 000 €', paragraphs: ['Le studio limite ses projets à 20 000 €. Ce plafond oblige à découper : un premier lot livre le flux le plus utile, les suivants s’ajoutent si le premier tient ses promesses. Il évite les projets interminables dont le budget dérive, et permet à un dirigeant de décider sans comité.'] },
    ],
    table: { title: 'Repères par type d’application', head: ['Type d’application', 'Budget de référence', 'Délai type'], rows: [['Micro-CRM', '5 000 à 8 000 €', '4 à 8 semaines'], ['Application métier', '5 000 à 10 000 €', '8 à 16 semaines'], ['CRM B2B', '10 000 à 18 000 €', '6 à 14 semaines'], ['Portail client B2B', '10 000 à 18 000 €', '8 à 18 semaines'], ['ERP léger', '8 000 à 20 000 €', '16 à 36 semaines']], note: 'Fourchettes de base issues du modèle de chiffrage publié, avant ajustement par la taille de l’entreprise et les intégrations.' },
    callout: { tone: 'tip', title: 'À retenir', text: 'Demandez toujours ce qui est compris dans le prix : code source, documentation, hébergement, formation, reprise des données. Deux devis de même montant peuvent couvrir des périmètres très différents.' },
    faq: [
      { q: 'Le prix inclut-il la maintenance ?', a: 'Non : la maintenance est un abonnement distinct, estimé entre 14 et 20 % du budget initial par an selon la solution. Elle est facultative, car le code source vous est livré.' },
      { q: 'Peut-on obtenir un prix sans rendez-vous ?', a: 'Oui : l’estimateur en ligne donne une fourchette en deux minutes, puis le cadrage gratuit la confirme.' },
    ],
    links: [{ label: 'Prix par type d’application', href: '/cout' }, { label: 'Offres de 5 000 à 20 000 €', href: '/offres' }, { label: 'Calculateur de retour sur investissement', href: '/offres/calculateur-roi' }],
    keywords: ['prix application web sur mesure', 'combien coûte une application métier', 'budget développement sur mesure PME', 'tarif application web 2026'],
  },
  'que-comprend-le-prix-d-une-application-web': {
    description: 'Ce que comprend et ne comprend pas le prix d’une application web sur-mesure : code source, documentation, hébergement, formation, reprise de données, maintenance.',
    answer: 'Le prix d’une application web sur-mesure chez Trinity Studio comprend la conception, le développement, les tests, le code source, la documentation et la formation de l’équipe. L’hébergement, la maintenance, les abonnements tiers et les évolutions décidées après la livraison se chiffrent à part.',
    sections: [
      { title: 'Ce qui est compris', paragraphs: ['Le prix couvre le cadrage, la conception des écrans, le développement par lots avec une démonstration toutes les deux semaines, les tests, la mise en production et la formation courte des utilisateurs. Le code source et la documentation sont livrés : l’application vous appartient.', 'La reprise des données de départ (import depuis un tableur ou un outil actuel) est incluse dans un périmètre convenu au cadrage.'] },
      { title: 'Ce qui est à part', paragraphs: ['Quatre postes se facturent séparément. L’hébergement, car il dépend de l’usage. La maintenance, facultative. Les services tiers (envoi de SMS, signature électronique, plateforme de paiement) facturés par leurs éditeurs. Enfin toute évolution demandée après la livraison, qui fait l’objet d’un nouveau chiffrage.'] },
    ],
    list: { title: 'Questions à poser avant de signer', items: ['Le code source est-il livré, et sous quelle licence ?', 'Qui héberge l’application, et où ?', 'Que se passe-t-il si je souhaite changer de prestataire ?', 'Quelle est la durée de garantie après la livraison ?', 'Les évolutions sont-elles au forfait ou au temps passé ?'], ordered: true },
    callout: { tone: 'warn', title: 'Piège courant', text: 'Un prix bas qui exclut le code source ou la documentation vous rend dépendant du prestataire. Comparez les périmètres avant de comparer les montants.' },
    faq: [
      { q: 'La formation est-elle incluse ?', a: 'Oui, une formation courte sur des cas réels de votre équipe est comprise à la livraison. Une formation plus complète peut être ajoutée.' },
      { q: 'Existe-t-il des frais cachés ?', a: 'Les postes à part sont listés dans le devis. Les abonnements tiers sont facturés directement par leurs éditeurs, à vos conditions.' },
    ],
    links: [{ label: 'Questions à poser au prestataire', href: '/offres/questions-prestataire' }, { label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }, { label: 'Prix par type d’application', href: '/cout' }],
    keywords: ['ce que comprend le prix application web', 'devis développement sur mesure comprendre', 'code source livré application', 'maintenance application web prix'],
  },
  'combien-coute-la-maintenance-d-une-application-web': {
    description: 'La maintenance d’une application web sur-mesure coûte de 14 à 20 % du budget initial par an : ce qu’elle couvre, ce qu’elle ne couvre pas, quand l’éviter.',
    answer: 'La maintenance d’une application web sur-mesure coûte entre 14 et 20 % du budget initial par an selon la solution. Elle couvre les corrections, les mises à jour de sécurité, la surveillance et le support. Elle est facultative chez Trinity Studio, puisque le code source est livré.',
    sections: [
      { title: 'Ce que couvre la maintenance', paragraphs: ['On distingue trois choses. La maintenance corrective traite les anomalies. La maintenance de sécurité applique les mises à jour des composants et surveille les failles connues. La maintenance d’exploitation assure la sauvegarde, la surveillance et le support aux utilisateurs.', 'Les évolutions fonctionnelles, c’est-à-dire de nouvelles fonctions, ne sont pas de la maintenance : elles se chiffrent à part, au forfait ou au temps passé.'] },
      { title: 'Faut-il la souscrire ?', paragraphs: ['Oui si personne en interne ne peut suivre les mises à jour de sécurité. Non si votre équipe technique maîtrise la pile utilisée et dispose de la documentation livrée. Dans les deux cas, ne pas maintenir une application finit par coûter plus cher que de la maintenir : les composants vieillissent, les failles s’accumulent et les mises à jour deviennent des chantiers.'] },
    ],
    callout: { tone: 'tip', title: 'À retenir', text: 'Sur un projet de 10 000 €, comptez environ 1 400 à 2 000 € par an. La maintenance se résilie à tout moment, sans perdre le code ni les données.' },
    faq: [
      { q: 'La maintenance est-elle obligatoire ?', a: 'Non. Le code source et la documentation sont livrés : vous pouvez maintenir en interne ou confier la maintenance à un autre prestataire.' },
      { q: 'Qu’advient-il des correctifs pendant la garantie ?', a: 'Les anomalies de réalisation sont corrigées pendant la période de garantie convenue au contrat, sans surcoût.' },
    ],
    links: [{ label: 'Prix par type d’application', href: '/cout' }, { label: 'Propriété du code source', href: '/questions/qui-est-proprietaire-du-code-source' }, { label: 'Offres de 5 000 à 20 000 €', href: '/offres' }],
    keywords: ['maintenance application web prix', 'tjm maintenance application sur mesure', 'coût annuel application métier', 'maintenance corrective évolutive'],
  },
  'que-faire-si-le-projet-depasse-le-budget': {
    description: 'Comment éviter et traiter un dépassement de budget sur un projet d’application web : périmètre, lots, validation, plafond.',
    answer: 'Un dépassement de budget se prévient par le découpage en lots, un périmètre écrit et une validation à chaque étape. Si une demande sort du périmètre, elle est chiffrée avant d’être réalisée. Chez Trinity Studio, le plafond de 20 000 € par projet oblige à prioriser.',
    sections: [
      { title: 'D’où viennent les dépassements', paragraphs: ['Presque toujours de la même source : un périmètre flou au départ, qui se précise en cours de route par des demandes « simples ». Prises une à une, elles semblent anodines ; ensemble, elles doublent la charge. L’autre cause fréquente est la découverte tardive d’une intégration plus complexe que prévu.'] },
      { title: 'Comment les éviter', paragraphs: ['Trois pratiques réduisent le risque. Écrire le périmètre du premier lot, avec ce qui n’en fait pas partie. Livrer par sprints de deux semaines avec démonstration, pour corriger tôt. Exiger un chiffrage écrit avant toute demande hors périmètre. Si le budget est atteint, deux options : retirer des fonctions du lot ou lancer un second lot séparé.'] },
    ],
    list: { title: 'Réflexes à adopter', items: ['Fixer un budget maximal avant le démarrage', 'Classer les fonctions : indispensable, utile, plus tard', 'Valider chaque démonstration par écrit', 'Garder une marge pour les imprévus d’intégration'] },
    callout: { tone: 'warn', title: 'À éviter', text: 'N’acceptez pas un projet « au temps passé » sans plafond ni point d’étape : le coût final devient imprévisible.' },
    faq: [
      { q: 'Un forfait protège-t-il toujours ?', a: 'Il protège du dépassement si le périmètre est écrit. Sans périmètre précis, il se traduit par des litiges sur ce qui était inclus.' },
      { q: 'Peut-on arrêter le projet en cours de route ?', a: 'Oui : chaque lot livre un résultat utilisable et le code source est remis. Vous ne perdez pas ce qui a été livré.' },
    ],
    links: [{ label: 'Générateur de cahier des charges', href: '/offres/cahier-des-charges' }, { label: 'Offres de 5 000 à 20 000 €', href: '/offres' }, { label: 'Questions à poser au prestataire', href: '/offres/questions-prestataire' }],
    keywords: ['dépassement budget projet informatique', 'maîtriser budget application sur mesure', 'périmètre projet web', 'forfait ou régie'],
  },
  'comment-mesurer-le-retour-sur-investissement': {
    description: 'Comment mesurer le retour sur investissement d’une application web sur-mesure : temps gagné, erreurs évitées, licences supprimées, méthode et pièges.',
    answer: 'Le retour sur investissement d’une application sur-mesure se mesure en comparant, avant et après, le temps passé, les erreurs corrigées et les licences supprimées au budget du projet. La méthode exige de mesurer l’état initial avant de lancer le projet.',
    sections: [
      { title: 'Les trois gains mesurables', paragraphs: ['Le temps d’abord : heures passées chaque semaine à ressaisir, relancer, rassembler. Les erreurs ensuite : reprises, avoirs, retards de livraison. Les coûts directs enfin : licences ou abonnements remplacés. Chacun se convertit en euros avec un coût horaire chargé, à partir de mesures simples faites pendant deux semaines.', 'Les gains indirects (rapidité de réponse aux clients, moindre dépendance à une personne) sont réels mais difficiles à chiffrer. Il vaut mieux ne pas les compter que de les inventer.'] },
      { title: 'La méthode en quatre temps', paragraphs: ['Mesurer l’état initial. Fixer une hypothèse prudente de gain, par exemple 50 à 70 % du temps. Calculer le délai de retour : budget divisé par gain mensuel. Mesurer à nouveau trois mois après la mise en service et comparer.'] },
    ],
    callout: { tone: 'tip', title: 'Outil gratuit', text: 'Le calculateur du coût de la ressaisie et le calculateur du coût des tâches manuelles permettent de chiffrer l’état initial en quelques minutes, sans e-mail.' },
    faq: [
      { q: 'Quel délai de retour est raisonnable ?', a: 'Cela dépend du flux concerné. Un flux qui occupe plusieurs personnes chaque semaine se rembourse plus vite qu’un flux occasionnel. Le calculateur montre le délai pour trois niveaux de budget.' },
      { q: 'Les gains sont-ils garantis ?', a: 'Non, et aucun prestataire sérieux ne devrait les garantir sans mesure. Ils se constatent après la mise en service.' },
    ],
    links: [{ label: 'Calculateur du coût de la ressaisie', href: '/calculateur-cout-ressaisie' }, { label: 'Coût des tâches manuelles', href: '/calculateur-temps-perdu-taches-manuelles' }, { label: 'Calculateur de ROI', href: '/offres/calculateur-roi' }],
    keywords: ['roi application sur mesure', 'retour sur investissement outil de gestion', 'calcul gain automatisation', 'mesurer temps gagné'],
  },
  'internaliser-ou-externaliser-le-developpement': {
    description: 'Internaliser ou externaliser le développement d’une application métier : coûts, délais, compétences, risques, quand chaque option se justifie.',
    answer: 'Externaliser se justifie quand le besoin est ponctuel, que l’entreprise n’a pas d’équipe technique et que le budget est limité. Internaliser se justifie quand l’application évolue en permanence et que l’entreprise peut recruter et garder des développeurs. Beaucoup d’entreprises combinent les deux.',
    sections: [
      { title: 'Ce que coûte une équipe interne', paragraphs: ['Recruter un développeur, c’est un salaire chargé, mais aussi un recrutement long, une dépendance à une personne, du management technique et une gestion de la sécurité. Pour une application métier de taille modeste, ces coûts fixes dépassent souvent le budget d’un projet externalisé.'] },
      { title: 'Ce que coûte l’externalisation', paragraphs: ['Un prestataire apporte une équipe complète pour la durée du projet, mais exige un cadrage soigné et un transfert de connaissances. Le risque principal est la dépendance : d’où l’importance de la livraison du code source et de la documentation, qui permet de reprendre en interne ou de changer de prestataire.'] },
    ],
    table: { title: 'Comparaison rapide', head: ['Critère', 'Interne', 'Externalisé'], rows: [['Démarrage', 'Plusieurs mois (recrutement)', 'Quelques semaines'], ['Coût fixe', 'Oui, permanent', 'Non, par projet'], ['Dépendance', 'À une ou deux personnes', 'Au prestataire, limitée par le code livré'], ['Évolutions continues', 'Très adapté', 'Par lots successifs'], ['Compétences variées', 'Difficile à réunir', 'Équipe complète à la demande']] },
    callout: { tone: 'info', title: 'Option intermédiaire', text: 'Faire développer par un studio, puis reprendre la maintenance en interne grâce au code et à la documentation livrés, est une voie courante pour les PME.' },
    faq: [
      { q: 'À partir de quand recruter un développeur ?', a: 'Quand le volume d’évolutions justifie un poste à temps plein de façon durable, et que l’entreprise sait l’encadrer. Avant, un prestataire par lots est en général plus économique.' },
      { q: 'Comment éviter la dépendance au prestataire ?', a: 'En exigeant le code source, la documentation et un plan de réversibilité dès le contrat.' },
    ],
    links: [{ label: 'Freelance, agence ou no-code ?', href: '/offres/freelance-agence-no-code' }, { label: 'Questions à poser au prestataire', href: '/offres/questions-prestataire' }, { label: 'Propriété du code source', href: '/questions/qui-est-proprietaire-du-code-source' }],
    keywords: ['internaliser ou externaliser développement', 'recruter développeur ou prestataire', 'coût équipe technique PME', 'dépendance prestataire informatique'],
  },
};
