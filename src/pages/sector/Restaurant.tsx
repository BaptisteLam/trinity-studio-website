import SectorLandingPage, { SectorData } from '@/components/sector/SectorLandingPage';

const restaurantData: SectorData = {
  slug: "restaurant",
  sectorName: "Restauration & Hôtellerie",
  sectorNameShort: "Restaurant",
  metaTitle: "Création site web Restaurant & Hôtellerie | Trinity Studio",
  metaDescription: "Site web professionnel pour restaurant, hôtel, bar, brasserie. Réservation en ligne, menu digital, SEO local. Cas clients réels. Devis gratuit.",
  metaKeywords: "site web restaurant, créer site restaurant, site internet hôtel, menu digital restaurant, réservation en ligne restaurant, agence web restauration",
  heroStat: "88% des clients consultent le site ou le menu en ligne d'un restaurant avant de s'y rendre. Sans site web, vous perdez 9 clients potentiels sur 10.",
  introText: [
    "La restauration en France, c'est plus de 200 000 établissements et un secteur ultra-concurrentiel. Pourtant, près de 40% des restaurants n'ont pas de site web digne de ce nom : ils dépendent de plateformes comme TripAdvisor, Google Maps ou Uber Eats, qui prennent des commissions de 15 à 35% sur chaque commande. Avoir votre propre site, c'est reprendre le contrôle de votre image et de vos marges.",
    "Un site web pour un restaurant, ce n'est pas juste un menu en PDF. C'est un outil de réservation directe (sans commission), un menu interactif avec photos des plats, un système de click & collect qui vous libère des plateformes, et une vitrine qui transmet l'ambiance de votre établissement mieux que n'importe quel avis en ligne.",
    "Trinity Studio connaît les contraintes de la restauration : peu de temps, besoin de résultats rapides, et un budget maîtrisé. Nous créons des sites qui se mettent à jour aussi facilement qu'un post Instagram — changez le plat du jour en 30 secondes depuis votre téléphone, ajoutez une soirée spéciale, modifiez vos horaires d'ouverture.",
    "Que vous soyez restaurant gastronomique, brasserie de quartier, bar à cocktails, food truck, traiteur ou hôtel-restaurant, nous adaptons le site à votre positionnement. Le résultat : plus de réservations directes, moins de commissions aux plateformes, et une identité en ligne qui reflète vraiment votre cuisine."
  ],
  caseStudies: [
    {
      name: "Bistrot Le Petit Marcel",
      city: "Paris 11ème",
      description: "Bistrot de quartier réputé pour sa cuisine de marché, Le Petit Marcel dépendait à 70% de LaFourchette pour ses réservations, payant 2€ par couvert. Nous avons créé un site avec réservation directe intégrée, menu du jour actualisable en 1 clic et galerie food photography professionnelle.",
      results: [
        "Réservations directes : de 30% à 75% du total en 3 mois",
        "Économie de 1 800€/mois en commissions plateforme",
        "Position 1 sur 'restaurant marché Paris 11'",
        "Taux de remplissage +25% le midi grâce au menu du jour en ligne"
      ],
      testimonial: {
        quote: "Je payais 2€ par couvert à LaFourchette. Aujourd'hui, 75% de mes réservations passent par mon site. Le site de Trinity Studio s'est remboursé en 2 semaines.",
        author: "Marcel Dupont, chef propriétaire"
      }
    },
    {
      name: "Hôtel-Restaurant La Bastide",
      city: "Aix-en-Provence",
      description: "Hôtel-restaurant de charme en Provence, La Bastide avait un site vieillissant qui ne reflétait pas le standing de l'établissement. Nous avons refondu le site avec photos immersives, moteur de réservation chambre + table, et une stratégie SEO ciblant le tourisme provençal.",
      results: [
        "+180% de réservations directes (vs Booking.com)",
        "15% d'économie sur les commissions OTA",
        "Position 1 sur 'hôtel restaurant Aix-en-Provence'",
        "Temps de visite moyen : 4min30 (vs 45sec avant refonte)"
      ],
      testimonial: {
        quote: "Notre ancien site faisait fuir les clients. Celui de Trinity Studio donne envie de réserver immédiatement. Et on garde nos marges au lieu de nourrir Booking.",
        author: "Sophie Leclerc, directrice"
      }
    },
    {
      name: "Koï Ramen Bar",
      city: "Lyon",
      description: "Restaurant japonais tendance dans le Vieux Lyon, Koï Ramen avait une forte présence Instagram mais aucun site propre. Nous avons créé un site avec commande click & collect intégrée, menu interactif multilingue (FR/EN/JP) et programme de fidélité digital.",
      results: [
        "Click & collect : 40 commandes/semaine (nouveau canal, 0 commission)",
        "+65% de followers Instagram grâce au site (trafic croisé)",
        "Programme fidélité : 450 inscrits en 2 mois",
        "Position 1 sur 'ramen Lyon' et 'restaurant japonais Vieux Lyon'"
      ],
      testimonial: {
        quote: "Le click & collect a créé un nouveau canal de vente qu'on n'avait pas. 40 commandes par semaine sans passer par Uber Eats. Et le programme fidélité fait revenir les clients.",
        author: "Yuki Tanaka, fondateur"
      }
    }
  ],
  whyChooseIntro: "La restauration nécessite un site qui donne envie, qui convertit en réservation et qui vous libère des commissions plateforme. Trinity Studio maîtrise ces trois leviers.",
  advantages: [
    "Réservation directe intégrée : système de réservation en temps réel sans commission, avec confirmation SMS automatique. Vos clients réservent en 30 secondes, vous gardez 100% de vos marges.",
    "Menu digital interactif : photos des plats, allergènes, prix actualisables en 1 clic depuis votre téléphone. Fini le PDF illisible ou le menu jamais à jour.",
    "Click & collect & livraison : commande en ligne directe, sans passer par Uber Eats ou Deliveroo. Zéro commission, intégration avec votre caisse.",
    "SEO local & Google Maps : apparaissez en premier quand un client cherche 'restaurant + type de cuisine + quartier'. Fiche Google optimisée et avis mis en avant."
  ],
  aiUseCase: "Chatbot IA de réservation et recommandation. Le chatbot suggère des plats selon les préférences (allergies, régime), prend les réservations 24/7 et répond aux questions fréquentes (horaires, parking, menus enfants). Il peut aussi gérer les commandes click & collect en dehors des heures d'ouverture.",
  features: [
    {
      title: "Réservation en ligne",
      description: "Module de réservation temps réel avec gestion des créneaux, confirmation SMS/email automatique, rappel J-1 et liste d'attente intelligente. Zéro commission, 100% sous votre contrôle.",
      icon: "smartphone"
    },
    {
      title: "Menu digital & galerie",
      description: "Menu interactif avec photos haute qualité de chaque plat, filtres allergènes, prix actualisables instantanément. Plat du jour modifiable en 30 secondes depuis votre téléphone.",
      icon: "camera"
    },
    {
      title: "Click & Collect",
      description: "Système de commande en ligne avec paiement sécurisé, choix du créneau de retrait et notification quand la commande est prête. Alternative gratuite aux plateformes de livraison.",
      icon: "filetext"
    },
    {
      title: "Avis & Programme fidélité",
      description: "Intégration de vos avis Google et TripAdvisor, programme de fidélité digital avec QR code. Transformez vos clients occasionnels en habitués.",
      icon: "message"
    }
  ],
  faq: [
    {
      question: "Combien coûte un site web pour un restaurant ?",
      answer: "Un site vitrine restaurant avec menu digital et réservation en ligne coûte à partir de 500€ chez Trinity Studio, livré en 3 jours. Le module click & collect est proposé en option. Les agences spécialisées restauration facturent entre 2 000€ et 8 000€ pour des prestations similaires. Devis gratuit et sans engagement."
    },
    {
      question: "Combien de réservations directes sont générées ?",
      answer: "Nos clients restaurateurs passent en moyenne de 30% à 70% de réservations directes (vs plateforme) dans les 3 premiers mois. Le Petit Marcel est passé de 30% à 75%, économisant 1 800€/mois en commissions. Le retour sur investissement est atteint en 2 à 4 semaines pour la plupart des restaurants."
    },
    {
      question: "Puis-je modifier le menu moi-même facilement ?",
      answer: "Oui, le système est conçu pour que vous puissiez changer le plat du jour, les prix et les photos en 30 secondes depuis votre smartphone. Aucune compétence technique requise. Nous vous formons en 15 minutes à la prise en main."
    },
    {
      question: "Le site fonctionne-t-il sur mobile ?",
      answer: "Oui, 100% responsive et optimisé mobile-first. C'est essentiel : 82% des recherches 'restaurant + ville' se font sur smartphone. Le site charge en moins de 2 secondes, avec bouton de réservation et numéro de téléphone cliquable toujours visible."
    },
    {
      question: "Intégrez-vous de l'IA pour la restauration ?",
      answer: "Oui, nous proposons un chatbot IA de réservation et recommandation. Il prend les réservations 24/7, suggère des plats selon les préférences alimentaires, et répond aux questions fréquentes (horaires, parking, menus enfants). Certains clients voient +20% de réservations grâce au chatbot."
    }
  ],
  ctaText: "Demandez un devis gratuit en 5 minutes. Site livré en 3 jours, avec réservation en ligne et menu digital inclus.",
  crossLinks: [
    { label: "Site web Hôtellerie", href: "/coach/creation-site-web" },
    { label: "Site web Photographe", href: "/photographe/creation-site-web" },
    { label: "Site web Artisan", href: "/artisan/creation-site-web" }
  ]
};

const RestaurantPage = () => <SectorLandingPage sector={restaurantData} />;
export default RestaurantPage;
