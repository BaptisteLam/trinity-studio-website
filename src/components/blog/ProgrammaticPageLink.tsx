import { Link } from 'react-router-dom';
import { Boxes, ArrowRight } from 'lucide-react';

/**
 * CTA contextuel en fin d'article → silo high-ticket /solutions/.
 *
 * AVANT : ce bloc pointait vers les anciennes pages /creation-site-web (désormais
 * noindex, hors-stratégie) → il gaspillait l'autorité du blog (sain, qui ranke)
 * et orientait le lecteur vers une offre abandonnée.
 *
 * MAINTENANT : il fait remonter l'autorité du blog vers le pilier /solutions/
 * correspondant (cluster thématique → accélère l'indexation du silo neuf) et
 * oriente le lecteur vers l'offre money. Mapping explicite article → pilier ;
 * à défaut, lien vers le pilier national « développement sur-mesure ».
 */
const BLOG_TO_SOLUTION: Record<string, { slug: string; label: string }> = {
  'espace-client-b2b-sur-mesure-prix-roi': { slug: 'portail-client-b2b', label: 'Portail / espace client B2B sur-mesure' },
  'portail-client-extranet-b2b-sur-mesure': { slug: 'portail-client-b2b', label: 'Portail client & extranet B2B sur-mesure' },
  'crm-sur-mesure-vs-saas-cout-roi-2026': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'intranet-entreprise-sur-mesure-roi-sharepoint': { slug: 'intranet-entreprise', label: "Intranet d'entreprise sur-mesure" },
  'application-metier-sur-mesure-vs-saas': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'remplacer-excel-application-web-sur-mesure': { slug: 'application-metier', label: 'Application web sur-mesure (remplacer Excel)' },
  'remplacer-excel-back-office-sur-mesure': { slug: 'application-metier', label: 'Back-office sur-mesure' },
  'refonte-application-web-legacy-modernisation-application-metier': { slug: 'application-metier', label: 'Modernisation d\'application métier' },
  'cout-application-web-sur-mesure-2026': { slug: 'application-metier', label: 'Application web sur-mesure' },
  'tma-cout-total-possession-application-sur-mesure': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'chatbot-ia-interne-rag-assistant-souverain': { slug: 'chatbot-ia-entreprise', label: "Chatbot IA d'entreprise (RAG souverain)" },
  'agent-ia-souverainete-donnees-rgpd-ai-act': { slug: 'chatbot-ia-entreprise', label: "Agent IA d'entreprise souverain" },
  'automatiser-business-ia-2026-pme': { slug: 'chatbot-ia-entreprise', label: "Automatisation & IA d'entreprise" },
  'automatisation-processus-metier-sur-mesure-workflow-api': { slug: 'outil-automatisation-metier', label: 'Automatisation de processus métier' },
  'integration-erp-connecteurs-api-interoperabilite-si': { slug: 'outil-automatisation-metier', label: 'Intégration ERP & API' },
  'creer-saas-2026-cout-stack-mvp': { slug: 'saas-startup', label: 'Développement de SaaS / MVP' },
  'developper-son-saas-lancer-application-web-rentable': { slug: 'saas-startup', label: 'Développement de SaaS' },
  'landing-saas-ne-convertit-pas': { slug: 'saas-startup', label: 'Plateforme SaaS sur-mesure' },
  'tableau-de-bord-decisionnel-bi-sur-mesure-pme': { slug: 'dashboard-bi', label: 'Tableau de bord BI sur-mesure' },
  'application-mobile-metier-sur-mesure-terrain': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'ecommerce-b2b-sur-mesure-vs-shopify-prestashop': { slug: 'marketplace-sur-mesure', label: 'E-commerce B2B sur-mesure' },
  'marketplace-multi-vendeurs-sur-mesure': { slug: 'marketplace-sur-mesure', label: 'Marketplace multi-vendeurs sur-mesure' },
  'cout-intranet-entreprise-sur-mesure-2026': { slug: 'intranet-entreprise', label: "Intranet d'entreprise sur-mesure" },
  'developpement-odoo-sur-mesure-vs-configuration': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-sur-mesure-cabinet-comptable-expert-comptable': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'sirh-sur-mesure-vs-payfit-lucca': { slug: 'plateforme-rh', label: 'SIRH / plateforme RH sur-mesure' },
  'application-web-logistique-wms-sur-mesure-cout-roi': { slug: 'application-logistique', label: 'Application web logistique / WMS sur-mesure' },
  'portail-patient-sur-mesure-e-sante-hds-rgpd': { slug: 'portail-patient-sante', label: 'Portail patient & e-santé sur-mesure' },
  'configurateur-cpq-sur-mesure-devis-complexes': { slug: 'configurateur-cpq', label: 'Configurateur CPQ sur-mesure' },
  'plateforme-elearning-lms-sur-mesure-vs-moodle': { slug: 'plateforme-elearning', label: 'Plateforme e-learning / LMS sur-mesure' },
  'application-web-gestion-projet-sur-mesure-esn-agences': { slug: 'application-gestion-projet', label: 'Application web de gestion de projet sur-mesure' },
  'ged-sur-mesure-gestion-documentaire-pme-eti': { slug: 'gestion-documentaire-ged', label: 'GED sur-mesure' },
  'application-web-sur-mesure-moins-de-10000-euros': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'prix-crm-sur-mesure-pme-2026': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'erp-sur-mesure-pme-prix-quand-odoo-ne-suffit-plus': { slug: 'erp-sur-mesure', label: 'ERP sur-mesure' },
  'plateforme-reservation-sur-mesure-prise-rendez-vous': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'agents-ia-pme-cas-usage-rentables': { slug: 'chatbot-ia-entreprise', label: 'Agent IA d\'entreprise' },
  'application-web-chantier-btp-sur-mesure-prix-fonctionnalites': { slug: 'application-chantier-btp', label: 'Application web de chantier BTP sur-mesure' },
  'facture-electronique-2026-application-web-facturation-sur-mesure': { slug: 'application-facturation', label: 'Application web de facturation sur-mesure' },
  'application-web-gestion-commerciale-sur-mesure-devis-commandes-stocks': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-sav-ticketing-sur-mesure-garanties-retours': { slug: 'application-sav-ticketing', label: 'Application web de SAV sur-mesure' },
  'extranet-revendeurs-partenaires-sur-mesure': { slug: 'extranet-partenaires', label: 'Extranet partenaires sur-mesure' },
  'plateforme-abonnement-saas-facturation-recurrente': { slug: 'plateforme-saas-abonnement', label: 'Plateforme SaaS par abonnement' },
  'devis-developpement-application-web-lire-comparer': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'propriete-code-source-reversibilite-application-web-sur-mesure': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'hebergement-application-metier-france-cout': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'application-web-gestion-interventions-techniciens-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-gestion-stock-sur-mesure-pme': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale' },
  'cahier-des-charges-application-web-sur-mesure-modele': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'application-web-location-materiel-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'freelance-agence-studio-developpement-application-web-sur-mesure': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'gmao-sur-mesure-application-web-maintenance-pme': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'portail-fournisseurs-sur-mesure-achats': { slug: 'extranet-partenaires', label: 'Extranet partenaires sur-mesure' },
  'application-web-organisme-formation-qualiopi-sur-mesure': { slug: 'plateforme-elearning', label: 'Plateforme e-learning sur-mesure' },
  'application-web-planning-equipes-sur-mesure': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'application-web-gestion-locative-sur-mesure': { slug: 'portail-client-b2b', label: 'Portail client B2B sur-mesure' },
  'application-web-gestion-flotte-vehicules-sur-mesure': { slug: 'application-metier', label: 'Application métier sur-mesure' },
  'application-web-suivi-production-atelier-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-qualite-tracabilite-non-conformites-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-gestion-adherents-federation-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-tms-gestion-transport-tournees-sur-mesure': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-prise-de-commande-commerciaux-terrain': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-recrutement-ats-sur-mesure': { slug: 'plateforme-rh', label: 'Plateforme RH sur-mesure' },
  'application-web-gestion-reseau-franchise-sur-mesure': { slug: 'extranet-partenaires', label: 'Extranet partenaires sur-mesure' },
  'application-web-courtage-assurance-sur-mesure': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'automatiser-traitement-factures-fournisseurs': { slug: 'outil-automatisation-metier', label: 'Outil d\'automatisation métier' },
  'application-web-cabinet-avocats-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'lims-application-web-gestion-laboratoire-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-gestion-evenements-billetterie-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-gestion-bureau-etudes-architecte-sur-mesure': { slug: 'application-gestion-projet', label: 'Application web de gestion de projet sur-mesure' },
  'application-web-entreprise-proprete-services-multi-sites': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-restaurants-multi-sites-cuisine-centrale': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-cooperative-agricole-negoce-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-aide-a-domicile-planning-pointage-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-gestion-contrats-echeances-sur-mesure': { slug: 'outil-automatisation-metier', label: 'Automatisation de processus métier' },
  'application-web-gestion-ecole-privee-enseignement-superieur': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-agence-interim-travail-temporaire-sur-mesure': { slug: 'plateforme-rh', label: 'Plateforme RH sur-mesure' },
  'application-web-agence-immobiliere-transaction-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-reservation-camping-village-vacances-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-salle-de-sport-club-abonnements-reservations': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-imprimerie-signaletique-devis-bat-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-garage-atelier-reparation-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-grossiste-distributeur-b2b-sur-mesure': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-collecte-gestion-dechets-bennes-sur-mesure': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-syndic-copropriete-extranet-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-securite-privee-gardiennage-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-installateur-photovoltaique-pompe-a-chaleur': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-hotel-independant-reservation-directe': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-paysagiste-espaces-verts-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-auto-ecole-reservation-lecons-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-diagnostiqueur-immobilier-expertise-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-traiteur-evenementiel-devis-production': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-demenagement-devis-volume-planning': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'crm-donateurs-association-fondation-sur-mesure': { slug: 'crm-b2b-sur-mesure', label: 'CRM sur-mesure' },
  'application-web-creche-micro-creche-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-agence-voyage-receptif-devis-circuits': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-menuiserie-fabricant-sur-mesure-configurateur': { slug: 'configurateur-cpq', label: 'Configurateur CPQ sur-mesure' },
  'application-web-domaine-viticole-negoce-vins-sur-mesure': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-clinique-veterinaire-rendez-vous-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-ambulance-transport-sanitaire-regulation': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-conciergerie-location-saisonniere-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-pompes-funebres-devis-obseques-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-port-de-plaisance-marina-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-boulangerie-patisserie-multi-boutiques': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-centre-equestre-poney-club-reservation': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-geometre-expert-topographie-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-fleuriste-multi-boutiques-livraison': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-blanchisserie-industrielle-tracabilite-linge': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-centre-de-sante-maison-de-sante-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-autocariste-transport-voyageurs-sur-mesure': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-coworking-centre-affaires-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-loueur-vehicules-location-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-ecole-musique-danse-inscriptions-planning': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-pisciniste-construction-entretien-piscines': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-opticien-reseau-magasins-optique': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-cabinet-expertise-sinistres-assurance': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-maintenance-securite-incendie-extincteurs': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-laboratoire-prothese-dentaire-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-producteur-maraicher-vente-directe-paniers': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-brasserie-artisanale-brassins-futs': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-plombier-chauffagiste-depannage-entretien': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-ascensoriste-maintenance-ascenseurs-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-magasin-velo-atelier-cycles-sur-mesure': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-entreprise-electricite-devis-chantiers-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-assainissement-vidange-curage-tournees': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-cuisiniste-agenceur-devis-pose-sur-mesure': { slug: 'configurateur-cpq', label: 'Configurateur CPQ sur-mesure' },
  'application-web-institut-beaute-spa-reservation-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-centre-controle-technique-rendez-vous-flottes': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-pressing-laverie-collecte-domicile-sur-mesure': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-transitaire-commissionnaire-douane-sur-mesure': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-bureau-controle-organisme-inspection-rapports': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'crm-conseiller-gestion-patrimoine-cgp-sur-mesure': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'application-web-agence-traduction-projets-traducteurs': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-concessionnaire-materiel-agricole-sur-mesure': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-installateur-alarme-videosurveillance-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-portage-salarial-consultants-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-prestataire-logistique-e-commerce-sur-mesure': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-carrosserie-sinistres-atelier-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-centre-loisirs-indoor-reservation-anniversaires': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-pme-agroalimentaire-tracabilite-lots-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-metier-sur-mesure-par-secteur-guide': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-cabinet-kinesitherapie-paramedical-rendez-vous': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'devis-en-ligne-atelier-usinage-impression-3d-sur-mesure': { slug: 'configurateur-cpq', label: 'Configurateur CPQ sur-mesure' },
  'application-web-residence-services-seniors-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-organisateur-courses-inscriptions-dossards': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-couvreur-charpentier-devis-chantiers-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-constructeur-maisons-individuelles-configurateur': { slug: 'configurateur-cpq', label: 'Configurateur CPQ sur-mesure' },
  'application-web-negoce-materiaux-scierie-sur-mesure': { slug: 'application-gestion-commerciale', label: 'Application web de gestion commerciale sur-mesure' },
  'application-web-installateur-bornes-recharge-irve-sur-mesure': { slug: 'application-mobile-metier', label: 'Application mobile métier' },
  'application-web-terrassement-travaux-publics-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-deratisation-desinsectisation-rapports-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-infogerance-maintenance-informatique-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-self-stockage-garde-meuble-reservation': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-golf-reservation-departs-abonnements': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-taxi-vtc-reservation-dispatch-sur-mesure': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-reparateur-electromenager-sav-multimarque': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-ramoneur-installateur-poeles-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-esat-entreprise-adaptee-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-maitre-oeuvre-economiste-construction': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-cfa-centre-formation-apprentis-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-fabricant-cosmetiques-faconnier-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-echafaudage-location-montage-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-frigoriste-climaticien-maintenance-fluides': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-desamiantage-depollution-chantiers-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-lieu-reception-domaine-mariage-reservation': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-vitrier-miroitier-devis-pose-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-distillerie-spiritueux-chai-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-pepiniere-horticulteur-stocks-commandes': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-agence-evenementielle-seminaires-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-transport-frigorifique-temperature-dirigee': { slug: 'application-logistique', label: 'Application web logistique sur-mesure' },
  'application-web-toilettage-pension-animaux-reservation': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'application-web-cordiste-travaux-hauteur-sur-mesure': { slug: 'application-gestion-metier', label: 'Application web de gestion métier sur-mesure' },
  'application-web-parc-loisirs-indoor-escape-game-reservation': { slug: 'plateforme-reservation', label: 'Plateforme de réservation sur-mesure' },
  'crm-sur-mesure-pme-industrielle-commerciaux-terrain': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'intranet-reseau-magasins-multi-sites-sur-mesure': { slug: 'intranet-entreprise', label: 'Intranet d\'entreprise sur-mesure' },
  'erp-sur-mesure-sous-traitant-industriel-usinage': { slug: 'erp-sur-mesure', label: 'ERP sur-mesure' },
  'transformer-expertise-saas-vertical-metier': { slug: 'saas-startup', label: 'Plateforme SaaS sur-mesure' },
  'intranet-collectivite-mairie-agents-sur-mesure': { slug: 'intranet-entreprise', label: 'Intranet d\'entreprise sur-mesure' },
  'crm-sur-mesure-cabinet-conseil-missions-staffing': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'saas-marque-blanche-revendre-application-partenaires': { slug: 'saas-startup', label: 'Plateforme SaaS sur-mesure' },
  'erp-sur-mesure-maintenance-multitechnique-contrats': { slug: 'erp-sur-mesure', label: 'ERP sur-mesure' },
  'intranet-clinique-etablissement-sante-sur-mesure': { slug: 'intranet-entreprise', label: 'Intranet d\'entreprise sur-mesure' },
  'crm-sur-mesure-agents-commerciaux-multicartes': { slug: 'crm-b2b-sur-mesure', label: 'CRM B2B sur-mesure' },
  'saas-facturation-usage-credits-paliers': { slug: 'saas-startup', label: 'Plateforme SaaS sur-mesure' },
  'erp-sur-mesure-pme-agroalimentaire-tracabilite': { slug: 'erp-sur-mesure', label: 'ERP sur-mesure' },
  'barometre-prix-application-web-sur-mesure-2026': { slug: 'application-metier', label: 'Application métier sur-mesure' },
};

interface ProgrammaticPageLinkProps {
  region?: string;
  sector?: string;
  articleSlug?: string;
}

export function ProgrammaticPageLink({ region, sector, articleSlug }: ProgrammaticPageLinkProps) {
  const sol = articleSlug ? BLOG_TO_SOLUTION[articleSlug] : undefined;

  // N'afficher que sur les articles à intention business (mappés vers un pilier,
  // ou avec un secteur/région B2B détecté) — pas de CTA hors-sujet.
  if (!sol && !region && !sector) return null;

  const href = sol ? `/solutions/${sol.slug}` : '/developpement-sur-mesure';
  const headline = sol
    ? sol.label
    : 'Développement d\'applications web sur-mesure pour PME & ETI';
  const sub = sol
    ? `Trinity Studio développe votre ${sol.label.toLowerCase()} : cadrage, code source livré, hébergement France, conformité RGPD. Devis détaillé sous 24h.`
    : 'Application métier, SaaS, CRM, intranet, portail B2B : Trinity Studio conçoit l\'application web sur-mesure qui épouse vos process. Devis sous 24h.';

  return (
    <div className="my-10 p-6 rounded-2xl border border-primary/25 bg-primary/5">
      <div className="flex items-start gap-3">
        <span className="mt-0.5 shrink-0 flex items-center justify-center w-9 h-9 rounded-full bg-primary/15 text-primary">
          <Boxes className="h-4 w-4" />
        </span>
        <div className="flex-1">
          <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-1">
            La solution Trinity Studio
          </p>
          <h3 className="text-base font-bold text-foreground mb-1">{headline}</h3>
          <p className="text-sm text-muted-foreground mb-3">{sub}</p>
          <Link
            to={href}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
          >
            Découvrir cette solution <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
