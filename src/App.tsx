import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { lazy, Suspense } from "react";
import Home from "./pages/Home";
import { AppChrome } from "./AppChrome";


// Lazy load non-critical pages
const Services = lazy(() => import("./pages/Services"));
const Portfolio = lazy(() => import("./pages/Portfolio"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Booking = lazy(() => import("./pages/Booking"));
const PrivacyPolicy = lazy(() => import("./pages/PrivacyPolicy"));
const TermsOfService = lazy(() => import("./pages/TermsOfService"));
const MentionsLegales = lazy(() => import("./pages/MentionsLegales"));
const ThankYou = lazy(() => import("./pages/ThankYou"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Blog = lazy(() => import("./pages/Blog"));
const Article1 = lazy(() => import("./pages/blog/Article1"));
const Article2 = lazy(() => import("./pages/blog/Article2"));
const Article3 = lazy(() => import("./pages/blog/Article3"));
const Article4 = lazy(() => import("./pages/blog/Article4"));
const Article5 = lazy(() => import("./pages/blog/Article5"));
const Article6 = lazy(() => import("./pages/blog/Article6"));
const Article7 = lazy(() => import("./pages/blog/Article7"));
const Article8 = lazy(() => import("./pages/blog/Article8"));
const Article9 = lazy(() => import("./pages/blog/Article9"));
const Article10 = lazy(() => import("./pages/blog/Article10"));
const Article11 = lazy(() => import("./pages/blog/Article11"));
const Article12 = lazy(() => import("./pages/blog/Article12"));
const Article13 = lazy(() => import("./pages/blog/Article13"));
const Article14 = lazy(() => import("./pages/blog/Article14"));
const Article15 = lazy(() => import("./pages/blog/Article15"));
const Article16 = lazy(() => import("./pages/blog/Article16"));
const Article17 = lazy(() => import("./pages/blog/Article17"));
const Article18 = lazy(() => import("./pages/blog/Article18"));
const Article19 = lazy(() => import("./pages/blog/Article19"));
const Article20 = lazy(() => import("./pages/blog/Article20"));
const Article21 = lazy(() => import("./pages/blog/Article21"));
const Article22 = lazy(() => import("./pages/blog/Article22"));
const Article23 = lazy(() => import("./pages/blog/Article23"));
const Article24 = lazy(() => import("./pages/blog/Article24"));
const Article25 = lazy(() => import("./pages/blog/Article25"));
const Article26 = lazy(() => import("./pages/blog/Article26"));
const Article27 = lazy(() => import("./pages/blog/Article27"));
const Article28 = lazy(() => import("./pages/blog/Article28"));
const Article29 = lazy(() => import("./pages/blog/Article29"));
const Article30 = lazy(() => import("./pages/blog/Article30"));
const Article31 = lazy(() => import("./pages/blog/Article31"));
const Article32 = lazy(() => import("./pages/blog/Article32"));
const Article33 = lazy(() => import("./pages/blog/Article33"));
const Article34 = lazy(() => import("./pages/blog/Article34"));
const Article35 = lazy(() => import("./pages/blog/Article35"));
const Article36 = lazy(() => import("./pages/blog/Article36"));
const Article37 = lazy(() => import("./pages/blog/Article37"));
const Article38 = lazy(() => import("./pages/blog/Article38"));
const Article39 = lazy(() => import("./pages/blog/Article39"));
const Article40 = lazy(() => import("./pages/blog/Article40"));
const Article41 = lazy(() => import("./pages/blog/Article41"));
const Article42 = lazy(() => import("./pages/blog/Article42"));
const Article43 = lazy(() => import("./pages/blog/Article43"));
const Article44 = lazy(() => import("./pages/blog/Article44"));
const Article45 = lazy(() => import("./pages/blog/Article45"));
const Article46 = lazy(() => import("./pages/blog/Article46"));
const Article47 = lazy(() => import("./pages/blog/Article47"));
const Article48 = lazy(() => import("./pages/blog/Article48"));
const Article49 = lazy(() => import("./pages/blog/Article49"));
const Article50 = lazy(() => import("./pages/blog/Article50"));
const Article51 = lazy(() => import("./pages/blog/Article51"));
const Article52 = lazy(() => import("./pages/blog/Article52"));
const Article53 = lazy(() => import("./pages/blog/Article53"));
const Article54 = lazy(() => import("./pages/blog/Article54"));
const Article55 = lazy(() => import("./pages/blog/Article55"));
const Article56 = lazy(() => import("./pages/blog/Article56"));
const Article57 = lazy(() => import("./pages/blog/Article57"));
const Article58 = lazy(() => import("./pages/blog/Article58"));
const Article59 = lazy(() => import("./pages/blog/Article59"));
const Article60 = lazy(() => import("./pages/blog/Article60"));
const Article61 = lazy(() => import("./pages/blog/Article61"));
const Article62 = lazy(() => import("./pages/blog/Article62"));
const Article63 = lazy(() => import("./pages/blog/Article63"));
const Article64 = lazy(() => import("./pages/blog/Article64"));
const Article65 = lazy(() => import("./pages/blog/Article65"));
const Article66 = lazy(() => import("./pages/blog/Article66"));
const Article67 = lazy(() => import("./pages/blog/Article67"));
const Article68 = lazy(() => import("./pages/blog/Article68"));
const Article69 = lazy(() => import("./pages/blog/Article69"));
const Article70 = lazy(() => import("./pages/blog/Article70"));
const Article71 = lazy(() => import("./pages/blog/Article71"));
const Article72 = lazy(() => import("./pages/blog/Article72"));
const Article73 = lazy(() => import("./pages/blog/Article73"));
const Article74 = lazy(() => import("./pages/blog/Article74"));
const Article75 = lazy(() => import("./pages/blog/Article75"));
const Article76 = lazy(() => import("./pages/blog/Article76"));
const Article77 = lazy(() => import("./pages/blog/Article77"));
const Article78 = lazy(() => import("./pages/blog/Article78"));
const Article79 = lazy(() => import("./pages/blog/Article79"));
const Article80 = lazy(() => import("./pages/blog/Article80"));
const Article81 = lazy(() => import("./pages/blog/Article81"));
const Article82 = lazy(() => import("./pages/blog/Article82"));
const Article83 = lazy(() => import("./pages/blog/Article83"));
const Article84 = lazy(() => import("./pages/blog/Article84"));
const Article85 = lazy(() => import("./pages/blog/Article85"));
const Article86 = lazy(() => import("./pages/blog/Article86"));
const Article87 = lazy(() => import("./pages/blog/Article87"));
const Article88 = lazy(() => import("./pages/blog/Article88"));
const Article89 = lazy(() => import("./pages/blog/Article89"));
const Article90 = lazy(() => import("./pages/blog/Article90"));
const Article91 = lazy(() => import("./pages/blog/Article91"));
const Article92 = lazy(() => import("./pages/blog/Article92"));
const Article93 = lazy(() => import("./pages/blog/Article93"));
const Article94 = lazy(() => import("./pages/blog/Article94"));
const Article95 = lazy(() => import("./pages/blog/Article95"));
const Article96 = lazy(() => import("./pages/blog/Article96"));
const Article97 = lazy(() => import("./pages/blog/Article97"));
const Article98 = lazy(() => import("./pages/blog/Article98"));
const Article99 = lazy(() => import("./pages/blog/Article99"));
const Article100 = lazy(() => import("./pages/blog/Article100"));
const Article101 = lazy(() => import("./pages/blog/Article101"));
const Article102 = lazy(() => import("./pages/blog/Article102"));
const Article103 = lazy(() => import("./pages/blog/Article103"));
const Article104 = lazy(() => import("./pages/blog/Article104"));
const Article105 = lazy(() => import("./pages/blog/Article105"));
const Article106 = lazy(() => import("./pages/blog/Article106"));
const Article107 = lazy(() => import("./pages/blog/Article107"));
const Article108 = lazy(() => import("./pages/blog/Article108"));
const Article109 = lazy(() => import("./pages/blog/Article109"));
const Article110 = lazy(() => import("./pages/blog/Article110"));
const Article111 = lazy(() => import("./pages/blog/Article111"));
const Article112 = lazy(() => import("./pages/blog/Article112"));
const Article113 = lazy(() => import("./pages/blog/Article113"));
const Article114 = lazy(() => import("./pages/blog/Article114"));
const Article115 = lazy(() => import("./pages/blog/Article115"));
const Article116 = lazy(() => import("./pages/blog/Article116"));
const Article117 = lazy(() => import("./pages/blog/Article117"));
const Article118 = lazy(() => import("./pages/blog/Article118"));
const Article119 = lazy(() => import("./pages/blog/Article119"));
const Article120 = lazy(() => import("./pages/blog/Article120"));
const Article121 = lazy(() => import("./pages/blog/Article121"));
const Article122 = lazy(() => import("./pages/blog/Article122"));
const Article123 = lazy(() => import("./pages/blog/Article123"));
const Article124 = lazy(() => import("./pages/blog/Article124"));
const Article125 = lazy(() => import("./pages/blog/Article125"));
const Article126 = lazy(() => import("./pages/blog/Article126"));
const Article127 = lazy(() => import("./pages/blog/Article127"));
const Article128 = lazy(() => import("./pages/blog/Article128"));
const Article129 = lazy(() => import("./pages/blog/Article129"));
const Article130 = lazy(() => import("./pages/blog/Article130"));
const Article131 = lazy(() => import("./pages/blog/Article131"));
const Article132 = lazy(() => import("./pages/blog/Article132"));
const Article133 = lazy(() => import("./pages/blog/Article133"));
const Article134 = lazy(() => import("./pages/blog/Article134"));
const Article135 = lazy(() => import("./pages/blog/Article135"));
const Article136 = lazy(() => import("./pages/blog/Article136"));
const Article137 = lazy(() => import("./pages/blog/Article137"));
const Article138 = lazy(() => import("./pages/blog/Article138"));
const Article139 = lazy(() => import("./pages/blog/Article139"));
const Article140 = lazy(() => import("./pages/blog/Article140"));
const Article141 = lazy(() => import("./pages/blog/Article141"));
const Article142 = lazy(() => import("./pages/blog/Article142"));
const Article143 = lazy(() => import("./pages/blog/Article143"));
const Article144 = lazy(() => import("./pages/blog/Article144"));
const Article145 = lazy(() => import("./pages/blog/Article145"));
const Article146 = lazy(() => import("./pages/blog/Article146"));
const Article147 = lazy(() => import("./pages/blog/Article147"));
const Article148 = lazy(() => import("./pages/blog/Article148"));
const Article149 = lazy(() => import("./pages/blog/Article149"));
const Article150 = lazy(() => import("./pages/blog/Article150"));
const Article151 = lazy(() => import("./pages/blog/Article151"));
const Article152 = lazy(() => import("./pages/blog/Article152"));
const Article153 = lazy(() => import("./pages/blog/Article153"));
const Article154 = lazy(() => import("./pages/blog/Article154"));
const Article155 = lazy(() => import("./pages/blog/Article155"));
const Article156 = lazy(() => import("./pages/blog/Article156"));
const Article157 = lazy(() => import("./pages/blog/Article157"));
const Article158 = lazy(() => import("./pages/blog/Article158"));
const Article159 = lazy(() => import("./pages/blog/Article159"));
const Article160 = lazy(() => import("./pages/blog/Article160"));
const Article161 = lazy(() => import("./pages/blog/Article161"));
const Article162 = lazy(() => import("./pages/blog/Article162"));
const Article163 = lazy(() => import("./pages/blog/Article163"));
const Article164 = lazy(() => import("./pages/blog/Article164"));
const Article165 = lazy(() => import("./pages/blog/Article165"));
const Article166 = lazy(() => import("./pages/blog/Article166"));
const Article167 = lazy(() => import("./pages/blog/Article167"));
const Article168 = lazy(() => import("./pages/blog/Article168"));
const Article169 = lazy(() => import("./pages/blog/Article169"));
const Article170 = lazy(() => import("./pages/blog/Article170"));
const Article171 = lazy(() => import("./pages/blog/Article171"));
const Article172 = lazy(() => import("./pages/blog/Article172"));
const Article173 = lazy(() => import("./pages/blog/Article173"));
const Article174 = lazy(() => import("./pages/blog/Article174"));
const Article175 = lazy(() => import("./pages/blog/Article175"));
const Article176 = lazy(() => import("./pages/blog/Article176"));
const Article177 = lazy(() => import("./pages/blog/Article177"));
const Article178 = lazy(() => import("./pages/blog/Article178"));
const Article179 = lazy(() => import("./pages/blog/Article179"));
const Article180 = lazy(() => import("./pages/blog/Article180"));
const Article181 = lazy(() => import("./pages/blog/Article181"));
const Article182 = lazy(() => import("./pages/blog/Article182"));
const Article183 = lazy(() => import("./pages/blog/Article183"));
const Article184 = lazy(() => import("./pages/blog/Article184"));
const Article185 = lazy(() => import("./pages/blog/Article185"));
const Article186 = lazy(() => import("./pages/blog/Article186"));
const Article187 = lazy(() => import("./pages/blog/Article187"));
const Article188 = lazy(() => import("./pages/blog/Article188"));
const Article189 = lazy(() => import("./pages/blog/Article189"));
const Article190 = lazy(() => import("./pages/blog/Article190"));
const Article191 = lazy(() => import("./pages/blog/Article191"));
const Article192 = lazy(() => import("./pages/blog/Article192"));
const Article193 = lazy(() => import("./pages/blog/Article193"));
const Article194 = lazy(() => import("./pages/blog/Article194"));
const Article195 = lazy(() => import("./pages/blog/Article195"));
const Article196 = lazy(() => import("./pages/blog/Article196"));
const Article197 = lazy(() => import("./pages/blog/Article197"));
const Article198 = lazy(() => import("./pages/blog/Article198"));
const Article199 = lazy(() => import("./pages/blog/Article199"));
const Article200 = lazy(() => import("./pages/blog/Article200"));
const Article201 = lazy(() => import("./pages/blog/Article201"));
const Article202 = lazy(() => import("./pages/blog/Article202"));
const Article203 = lazy(() => import("./pages/blog/Article203"));
const Article204 = lazy(() => import("./pages/blog/Article204"));
const Article205 = lazy(() => import("./pages/blog/Article205"));
const Article206 = lazy(() => import("./pages/blog/Article206"));
const Article207 = lazy(() => import("./pages/blog/Article207"));
const Article208 = lazy(() => import("./pages/blog/Article208"));
const Article209 = lazy(() => import("./pages/blog/Article209"));
const Article210 = lazy(() => import("./pages/blog/Article210"));
const Article211 = lazy(() => import("./pages/blog/Article211"));
const Article212 = lazy(() => import("./pages/blog/Article212"));
const Article213 = lazy(() => import("./pages/blog/Article213"));
const Article214 = lazy(() => import("./pages/blog/Article214"));
const Article215 = lazy(() => import("./pages/blog/Article215"));
const Article216 = lazy(() => import("./pages/blog/Article216"));
const Article217 = lazy(() => import("./pages/blog/Article217"));
const Article218 = lazy(() => import("./pages/blog/Article218"));
const Article219 = lazy(() => import("./pages/blog/Article219"));
const Article220 = lazy(() => import("./pages/blog/Article220"));
const Article221 = lazy(() => import("./pages/blog/Article221"));
const Article222 = lazy(() => import("./pages/blog/Article222"));
const Article223 = lazy(() => import("./pages/blog/Article223"));
const Article224 = lazy(() => import("./pages/blog/Article224"));
const Article225 = lazy(() => import("./pages/blog/Article225"));
const Article226 = lazy(() => import("./pages/blog/Article226"));
const Article227 = lazy(() => import("./pages/blog/Article227"));
const Article228 = lazy(() => import("./pages/blog/Article228"));
const Article229 = lazy(() => import("./pages/blog/Article229"));
const Article230 = lazy(() => import("./pages/blog/Article230"));
const Article231 = lazy(() => import("./pages/blog/Article231"));
const Article232 = lazy(() => import("./pages/blog/Article232"));
const Article233 = lazy(() => import("./pages/blog/Article233"));
const Article234 = lazy(() => import("./pages/blog/Article234"));
const Article235 = lazy(() => import("./pages/blog/Article235"));
const Article236 = lazy(() => import("./pages/blog/Article236"));
const Article237 = lazy(() => import("./pages/blog/Article237"));
const Article238 = lazy(() => import("./pages/blog/Article238"));
const Article239 = lazy(() => import("./pages/blog/Article239"));
const Article240 = lazy(() => import("./pages/blog/Article240"));
const Article241 = lazy(() => import("./pages/blog/Article241"));
const Article242 = lazy(() => import("./pages/blog/Article242"));
const Article243 = lazy(() => import("./pages/blog/Article243"));
const Article244 = lazy(() => import("./pages/blog/Article244"));
const Article245 = lazy(() => import("./pages/blog/Article245"));
const BlogCategory = lazy(() => import("./pages/BlogCategory"));
const SolutionRoute = lazy(() => import("./pages/solution/SolutionRoute"));
const ProgrammaticRoute = lazy(() => import("./pages/programmatic/ProgrammaticRoute"));
const SolutionsIndex = lazy(() => import("./pages/solution/SolutionsIndex"));
const Unsubscribe = lazy(() => import("./pages/Unsubscribe"));
const Admin = lazy(() => import("./pages/Admin"));
// Piliers « site web » retirés (pivot juin 2026) : AgenceWebFrance,
// RefonteSiteWeb, CreationSiteEcommerce, SiteWebEntreprise. Leurs routes
// redirigent désormais vers /developpement-sur-mesure (cf. <Navigate> + _redirects).
const CreationApplicationWeb = lazy(() => import("./pages/CreationApplicationWeb"));
const CreationSaaS = lazy(() => import("./pages/CreationSaaS"));
const CreationCRM = lazy(() => import("./pages/CreationCRM"));
const DeveloppementSurMesure = lazy(() => import("./pages/DeveloppementSurMesure"));
const FactureElectronique = lazy(() => import("./pages/FactureElectronique"));
const TrinityStudioEnBref = lazy(() => import("./pages/TrinityStudioEnBref"));
const AuditExcel = lazy(() => import("./pages/AuditExcel"));
const AuditFactureElectronique = lazy(() => import("./pages/AuditFactureElectronique"));
const CalculateurRessaisie = lazy(() => import("./pages/CalculateurRessaisie"));
const SurMesureOuSaas = lazy(() => import("./pages/SurMesureOuSaas"));
const CalculateurPenalitesRetard = lazy(() => import("./pages/CalculateurPenalitesRetard"));
const CalculateurDelaiPaiementClients = lazy(() => import("./pages/CalculateurDelaiPaiementClients"));
const CalculateurRotationStock = lazy(() => import("./pages/CalculateurRotationStock"));
const CalculateurRentabiliteProjet = lazy(() => import("./pages/CalculateurRentabiliteProjet"));
const CalculateurAbsenteisme = lazy(() => import("./pages/CalculateurAbsenteisme"));
const CalculateurMargeCoefficient = lazy(() => import("./pages/CalculateurMargeCoefficient"));
const CalculateurCoutHoraire = lazy(() => import("./pages/CalculateurCoutHoraire"));
const CalculateurStockSecurite = lazy(() => import("./pages/CalculateurStockSecurite"));
const CalculateurCoutErreursSaisie = lazy(() => import("./pages/CalculateurCoutErreursSaisie"));
const CalculateurTempsPerdu = lazy(() => import("./pages/CalculateurTempsPerdu"));
const AuditDependancesPersonnesCles = lazy(() => import("./pages/AuditDependancesPersonnesCles"));
const ChiffresClesPmeEti = lazy(() => import("./pages/ChiffresClesPmeEti"));
const ComparatifSurMesure = lazy(() => import("./pages/ComparatifSurMesure"));
const CaseStudy = lazy(() => import("./pages/CaseStudy"));
// Sprint 4 — Outils interactifs (calculateurs)
// Phase 4 — EN pages
const HomeEn = lazy(() => import("./pages/en/HomeEn"));
const ServicesEn = lazy(() => import("./pages/en/ServicesEn"));
const AboutEn = lazy(() => import("./pages/en/AboutEn"));
const BlogEn = lazy(() => import("./pages/en/BlogEn"));
const Article1En = lazy(() => import("./pages/en/Article1En"));
const Article2En = lazy(() => import("./pages/en/Article2En"));
const Article5En = lazy(() => import("./pages/en/Article5En"));

/**
 * ── SILO B2B « Solutions d’application web entreprise » ──────────────────────────
 * Nouveau silo isolé sous /solutions/ (intranet, CRM, portail B2B, BI,
 * application métier, logistique, RH, SaaS, IA). Projets high-ticket, intent
 * « outil / plateforme entreprise » → 0 cannibalisation avec l'existant
 * (préfixe /solutions/ dédié). ~5,5k pages réparties sur 7 familles d'intent.
 * Toutes les routes pointent vers le composant lazy <SolutionPage /> → 0 bloat.
 */
/**
 * ── Marchés francophones internationaux (Suisse, Belgique, Québec) ──────────
 * Extension géo du silo /solutions/ : hub national + villes francophones, en
 * contenu LOCALISÉ (devise, conformité, hébergement). URLs dans le même espace
 * /solutions/[solution]-[geo] (slugs géo disjoints des villes FR). ~850 pages
 * indexées ciblant un intent géographique distinct des pages FR.
 */
const App = () => (
  <AppChrome Router={BrowserRouter}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/merci" element={<ThankYou />} />
            <Route path="/politique-de-confidentialite" element={<PrivacyPolicy />} />
            <Route path="/cgv" element={<TermsOfService />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/categorie/:slug" element={<BlogCategory />} />
            <Route path="/blog/comment-creer-site-web-professionnel" element={<Article1 />} />
            <Route path="/blog/combien-coute-site-web" element={<Article2 />} />
            <Route path="/blog/site-web-qui-rapporte-clients" element={<Article3 />} />
            <Route path="/blog/10-erreurs-fatales-site-web" element={<Article4 />} />
            <Route path="/blog/freelance-obtenir-premiers-clients" element={<Article5 />} />
            <Route path="/blog/modeles-sites-web-rentables-2026" element={<Article6 />} />
            <Route path="/blog/10-questions-avant-creer-site-web" element={<Article7 />} />
            <Route path="/blog/erreurs-apres-lancement-site-web" element={<Article8 />} />
            <Route path="/blog/meilleurs-outils-creer-site-web-2026" element={<Article9 />} />
            <Route path="/blog/guide-seo-sites-2026" element={<Article10 />} />
            <Route path="/blog/webflow-vs-wordpress-vs-framer-2026" element={<Article11 />} />
            <Route path="/blog/comment-configurer-wordpress-seo-2026" element={<Article12 />} />
            <Route path="/blog/freelance-web-designer-salaire-2026-france" element={<Article13 />} />
            <Route path="/blog/dropshipping-2026-reussir-taux-succes" element={<Article14 />} />
            <Route path="/blog/vitesse-site-web-impact-revenue-2026" element={<Article15 />} />
            <Route path="/blog/3-secondes-site-web-2026" element={<Article16 />} />
            <Route path="/blog/ia-creation-site-web-2026" element={<Article17 />} />
            <Route path="/blog/combien-coute-vraiment-site-web-2026" element={<Article18 />} />
            <Route path="/blog/refonte-site-web-2026-rentable" element={<Article19 />} />
            <Route path="/blog/agence-web-paris-2026-guide-honnete" element={<Article20 />} />
            <Route path="/blog/creer-saas-2026-cout-stack-mvp" element={<Article21 />} />
            <Route path="/blog/landing-page-conversion-2026-structure" element={<Article22 />} />
            <Route path="/blog/automatiser-business-ia-2026-pme" element={<Article23 />} />
            <Route path="/blog/remplacer-excel-application-web-sur-mesure" element={<Article24 />} />
            <Route path="/blog/espace-client-b2b-sur-mesure-prix-roi" element={<Article25 />} />
            <Route path="/blog/calculateur-simulateur-en-ligne-leads" element={<Article26 />} />
            <Route path="/blog/cahier-des-charges-refonte-site-web-eti" element={<Article27 />} />
            <Route path="/blog/eaa-rgaa-wcag-accessibilite-eti-2026" element={<Article28 />} />
            <Route path="/blog/nis2-refonte-site-corporate-dsi" element={<Article29 />} />
            <Route path="/blog/refonte-site-carriere-eti-talents" element={<Article30 />} />
            <Route path="/blog/headless-composable-mach-eti-multisite" element={<Article31 />} />
            <Route path="/blog/site-industriel-perdre-appels-offres" element={<Article32 />} />
            <Route path="/blog/landing-saas-ne-convertit-pas" element={<Article33 />} />
            <Route path="/blog/site-cabinet-conseil-avocat-expert-comptable-qui-ne-rassure-pas" element={<Article34 />} />
            <Route path="/blog/site-web-bilingue-industrie-alsace-bas-rhin" element={<Article35 />} />
            <Route path="/blog/site-web-sous-traitant-aeronautique-toulouse-occitanie" element={<Article36 />} />
            <Route path="/blog/site-web-chateau-negoce-bordeaux-premium" element={<Article37 />} />
            <Route path="/blog/agroalimentaire-breton-niche-seo-agence-web-2026" element={<Article38 />} />
            <Route path="/blog/tourisme-hotellerie-bretagne-eaa-conformite-2026" element={<Article39 />} />
            <Route path="/blog/industrie-navale-b2b-technique-bretagne-agence-web-2026" element={<Article40 />} />
            <Route path="/blog/refonte-site-web-industrie-manufacturing-eti-2026" element={<Article41 />} />
            <Route path="/blog/refonte-site-web-banque-assurance-finance-2026" element={<Article42 />} />
            <Route path="/blog/refonte-site-web-cabinet-conseil-services-b2b-2026" element={<Article43 />} />
            <Route path="/blog/strategie-digitale-pme-aeronautique-toulouse-occitanie-2026" element={<Article44 />} />
            <Route path="/blog/creer-site-web-professionnel-2026-guide-tendances-erreurs" element={<Article45 />} />
            <Route path="/blog/dropshipping-2026-strategies-gagnantes-guide-complet" element={<Article46 />} />
            <Route path="/blog/landing-pages-2026-optimisation-conversion-leviers" element={<Article47 />} />
            <Route path="/blog/cout-site-web-professionnel-2026-tarifs-facteurs-roi" element={<Article48 />} />
            <Route path="/blog/creer-site-web-entreprise-2026-guide-complet" element={<Article49 />} />
            <Route path="/blog/site-web-ingenierie-aeronautique-guide-complet-2026" element={<Article50 />} />
            <Route path="/blog/creer-site-web-rennes-nantes-seo-local-2026" element={<Article51 />} />
            <Route path="/blog/site-internet-cgp-ile-de-france" element={<Article52 />} />
            <Route path="/blog/site-web-conciergerie-luxe-cote-azur" element={<Article53 />} />
            <Route path="/blog/site-web-architecte-chalet-haute-savoie" element={<Article54 />} />
            <Route path="/blog/site-internet-courtier-grands-crus-bordeaux" element={<Article55 />} />
            <Route path="/blog/site-internet-avocat-affaires-lille" element={<Article56 />} />
            <Route path="/blog/site-internet-expert-comptable-sante-nantes" element={<Article57 />} />
            <Route path="/blog/site-web-chirurgie-esthetique-strasbourg" element={<Article58 />} />
            <Route path="/blog/site-internet-domaine-viticole-loire" element={<Article59 />} />
            <Route path="/blog/site-web-promoteur-immobilier-bretagne" element={<Article60 />} />
            <Route path="/blog/site-internet-haras-normandie" element={<Article61 />} />
            <Route path="/blog/crm-sur-mesure-vs-saas-cout-roi-2026" element={<Article62 />} />
            <Route path="/blog/intranet-entreprise-sur-mesure-roi-sharepoint" element={<Article63 />} />
            <Route path="/blog/application-metier-sur-mesure-vs-saas" element={<Article64 />} />
            <Route path="/blog/chatbot-ia-interne-rag-assistant-souverain" element={<Article65 />} />
            <Route path="/blog/portail-client-extranet-b2b-sur-mesure" element={<Article66 />} />
            <Route path="/blog/no-code-vs-developpement-sur-mesure-quand-basculer" element={<Article67 />} />
            <Route path="/blog/agent-ia-souverainete-donnees-rgpd-ai-act" element={<Article68 />} />
            <Route path="/blog/cout-application-web-sur-mesure-2026" element={<Article69 />} />
            <Route path="/blog/choisir-agence-developpement-web-sur-mesure" element={<Article70 />} />
            <Route path="/blog/transformation-digitale-pme-eti-investissements-2026" element={<Article71 />} />
            <Route path="/blog/refonte-application-web-legacy-modernisation-application-metier" element={<Article72 />} />
            <Route path="/blog/automatisation-processus-metier-sur-mesure-workflow-api" element={<Article73 />} />
            <Route path="/blog/developper-son-saas-lancer-application-web-rentable" element={<Article74 />} />
            <Route path="/blog/integration-erp-connecteurs-api-interoperabilite-si" element={<Article75 />} />
            <Route path="/blog/tableau-de-bord-decisionnel-bi-sur-mesure-pme" element={<Article76 />} />
            <Route path="/blog/application-mobile-metier-sur-mesure-terrain" element={<Article77 />} />
            <Route path="/blog/ecommerce-b2b-sur-mesure-vs-shopify-prestashop" element={<Article78 />} />
            <Route path="/blog/marketplace-multi-vendeurs-sur-mesure" element={<Article79 />} />
            <Route path="/blog/remplacer-excel-back-office-sur-mesure" element={<Article80 />} />
            <Route path="/blog/tma-cout-total-possession-application-sur-mesure" element={<Article81 />} />
            <Route path="/blog/cout-intranet-entreprise-sur-mesure-2026" element={<Article82 />} />
            <Route path="/blog/developpement-odoo-sur-mesure-vs-configuration" element={<Article83 />} />
            <Route path="/blog/application-web-sur-mesure-cabinet-comptable-expert-comptable" element={<Article84 />} />
            <Route path="/blog/sirh-sur-mesure-vs-payfit-lucca" element={<Article85 />} />
            <Route path="/blog/application-web-logistique-wms-sur-mesure-cout-roi" element={<Article86 />} />
            <Route path="/blog/portail-patient-sur-mesure-e-sante-hds-rgpd" element={<Article87 />} />
            <Route path="/blog/configurateur-cpq-sur-mesure-devis-complexes" element={<Article88 />} />
            <Route path="/blog/plateforme-elearning-lms-sur-mesure-vs-moodle" element={<Article89 />} />
            <Route path="/blog/application-web-gestion-projet-sur-mesure-esn-agences" element={<Article90 />} />
            <Route path="/blog/ged-sur-mesure-gestion-documentaire-pme-eti" element={<Article91 />} />
            <Route path="/blog/application-web-sur-mesure-moins-de-10000-euros" element={<Article92 />} />
            <Route path="/blog/prix-crm-sur-mesure-pme-2026" element={<Article93 />} />
            <Route path="/blog/erp-sur-mesure-pme-prix-quand-odoo-ne-suffit-plus" element={<Article94 />} />
            <Route path="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous" element={<Article95 />} />
            <Route path="/blog/agents-ia-pme-cas-usage-rentables" element={<Article96 />} />
            <Route path="/blog/application-web-chantier-btp-sur-mesure-prix-fonctionnalites" element={<Article97 />} />
            <Route path="/blog/facture-electronique-2026-application-web-facturation-sur-mesure" element={<Article98 />} />
            <Route path="/blog/application-web-gestion-commerciale-sur-mesure-devis-commandes-stocks" element={<Article99 />} />
            <Route path="/blog/application-web-sav-ticketing-sur-mesure-garanties-retours" element={<Article100 />} />
            <Route path="/blog/extranet-revendeurs-partenaires-sur-mesure" element={<Article101 />} />
            <Route path="/blog/plateforme-abonnement-saas-facturation-recurrente" element={<Article102 />} />
            <Route path="/blog/devis-developpement-application-web-lire-comparer" element={<Article103 />} />
            <Route path="/blog/propriete-code-source-reversibilite-application-web-sur-mesure" element={<Article104 />} />
            <Route path="/blog/hebergement-application-metier-france-cout" element={<Article105 />} />
            <Route path="/blog/application-web-gestion-interventions-techniciens-sur-mesure" element={<Article106 />} />
            <Route path="/blog/application-web-gestion-stock-sur-mesure-pme" element={<Article107 />} />
            <Route path="/blog/cahier-des-charges-application-web-sur-mesure-modele" element={<Article108 />} />
            <Route path="/blog/application-web-location-materiel-sur-mesure" element={<Article109 />} />
            <Route path="/blog/freelance-agence-studio-developpement-application-web-sur-mesure" element={<Article110 />} />
            <Route path="/blog/gmao-sur-mesure-application-web-maintenance-pme" element={<Article111 />} />
            <Route path="/blog/portail-fournisseurs-sur-mesure-achats" element={<Article112 />} />
            <Route path="/blog/application-web-organisme-formation-qualiopi-sur-mesure" element={<Article113 />} />
            <Route path="/blog/application-web-planning-equipes-sur-mesure" element={<Article114 />} />
            <Route path="/blog/application-web-gestion-locative-sur-mesure" element={<Article115 />} />
            <Route path="/blog/application-web-gestion-flotte-vehicules-sur-mesure" element={<Article116 />} />
            <Route path="/blog/application-web-suivi-production-atelier-sur-mesure" element={<Article117 />} />
            <Route path="/blog/application-web-qualite-tracabilite-non-conformites-sur-mesure" element={<Article118 />} />
            <Route path="/blog/application-web-gestion-adherents-federation-sur-mesure" element={<Article119 />} />
            <Route path="/blog/application-web-tms-gestion-transport-tournees-sur-mesure" element={<Article120 />} />
            <Route path="/blog/application-prise-de-commande-commerciaux-terrain" element={<Article121 />} />
            <Route path="/blog/application-web-recrutement-ats-sur-mesure" element={<Article122 />} />
            <Route path="/blog/application-web-gestion-reseau-franchise-sur-mesure" element={<Article123 />} />
            <Route path="/blog/application-web-courtage-assurance-sur-mesure" element={<Article124 />} />
            <Route path="/blog/automatiser-traitement-factures-fournisseurs" element={<Article125 />} />
            <Route path="/blog/application-web-cabinet-avocats-sur-mesure" element={<Article126 />} />
            <Route path="/blog/lims-application-web-gestion-laboratoire-sur-mesure" element={<Article127 />} />
            <Route path="/blog/application-web-gestion-evenements-billetterie-sur-mesure" element={<Article128 />} />
            <Route path="/blog/application-web-gestion-bureau-etudes-architecte-sur-mesure" element={<Article129 />} />
            <Route path="/blog/application-web-entreprise-proprete-services-multi-sites" element={<Article130 />} />
            <Route path="/blog/application-web-restaurants-multi-sites-cuisine-centrale" element={<Article131 />} />
            <Route path="/blog/application-web-cooperative-agricole-negoce-sur-mesure" element={<Article132 />} />
            <Route path="/blog/application-web-aide-a-domicile-planning-pointage-sur-mesure" element={<Article133 />} />
            <Route path="/blog/application-web-gestion-contrats-echeances-sur-mesure" element={<Article134 />} />
            <Route path="/blog/application-web-gestion-ecole-privee-enseignement-superieur" element={<Article135 />} />
            <Route path="/blog/application-web-agence-interim-travail-temporaire-sur-mesure" element={<Article136 />} />
            <Route path="/blog/application-web-agence-immobiliere-transaction-sur-mesure" element={<Article137 />} />
            <Route path="/blog/application-web-reservation-camping-village-vacances-sur-mesure" element={<Article138 />} />
            <Route path="/blog/application-web-salle-de-sport-club-abonnements-reservations" element={<Article139 />} />
            <Route path="/blog/application-web-imprimerie-signaletique-devis-bat-sur-mesure" element={<Article140 />} />
            <Route path="/blog/application-web-garage-atelier-reparation-sur-mesure" element={<Article141 />} />
            <Route path="/blog/application-web-grossiste-distributeur-b2b-sur-mesure" element={<Article142 />} />
            <Route path="/blog/application-web-collecte-gestion-dechets-bennes-sur-mesure" element={<Article143 />} />
            <Route path="/blog/application-web-syndic-copropriete-extranet-sur-mesure" element={<Article144 />} />
            <Route path="/blog/application-web-securite-privee-gardiennage-sur-mesure" element={<Article145 />} />
            <Route path="/blog/application-web-installateur-photovoltaique-pompe-a-chaleur" element={<Article146 />} />
            <Route path="/blog/application-web-hotel-independant-reservation-directe" element={<Article147 />} />
            <Route path="/blog/application-web-paysagiste-espaces-verts-sur-mesure" element={<Article148 />} />
            <Route path="/blog/application-web-auto-ecole-reservation-lecons-sur-mesure" element={<Article149 />} />
            <Route path="/blog/application-web-diagnostiqueur-immobilier-expertise-sur-mesure" element={<Article150 />} />
            <Route path="/blog/application-web-traiteur-evenementiel-devis-production" element={<Article151 />} />
            <Route path="/blog/application-web-demenagement-devis-volume-planning" element={<Article152 />} />
            <Route path="/blog/crm-donateurs-association-fondation-sur-mesure" element={<Article153 />} />
            <Route path="/blog/application-web-creche-micro-creche-sur-mesure" element={<Article154 />} />
            <Route path="/blog/application-web-agence-voyage-receptif-devis-circuits" element={<Article155 />} />
            <Route path="/blog/application-web-menuiserie-fabricant-sur-mesure-configurateur" element={<Article156 />} />
            <Route path="/blog/application-web-domaine-viticole-negoce-vins-sur-mesure" element={<Article157 />} />
            <Route path="/blog/application-web-clinique-veterinaire-rendez-vous-sur-mesure" element={<Article158 />} />
            <Route path="/blog/application-web-ambulance-transport-sanitaire-regulation" element={<Article159 />} />
            <Route path="/blog/application-web-conciergerie-location-saisonniere-sur-mesure" element={<Article160 />} />
            <Route path="/blog/application-web-pompes-funebres-devis-obseques-sur-mesure" element={<Article161 />} />
            <Route path="/blog/application-web-port-de-plaisance-marina-sur-mesure" element={<Article162 />} />
            <Route path="/blog/application-web-boulangerie-patisserie-multi-boutiques" element={<Article163 />} />
            <Route path="/blog/application-web-centre-equestre-poney-club-reservation" element={<Article164 />} />
            <Route path="/blog/application-web-geometre-expert-topographie-sur-mesure" element={<Article165 />} />
            <Route path="/blog/application-web-fleuriste-multi-boutiques-livraison" element={<Article166 />} />
            <Route path="/blog/application-web-blanchisserie-industrielle-tracabilite-linge" element={<Article167 />} />
            <Route path="/blog/application-web-centre-de-sante-maison-de-sante-sur-mesure" element={<Article168 />} />
            <Route path="/blog/application-web-autocariste-transport-voyageurs-sur-mesure" element={<Article169 />} />
            <Route path="/blog/application-web-coworking-centre-affaires-sur-mesure" element={<Article170 />} />
            <Route path="/blog/application-web-loueur-vehicules-location-sur-mesure" element={<Article171 />} />
            <Route path="/blog/application-web-ecole-musique-danse-inscriptions-planning" element={<Article172 />} />
            <Route path="/blog/application-web-pisciniste-construction-entretien-piscines" element={<Article173 />} />
            <Route path="/blog/application-web-opticien-reseau-magasins-optique" element={<Article174 />} />
            <Route path="/blog/application-web-cabinet-expertise-sinistres-assurance" element={<Article175 />} />
            <Route path="/blog/application-web-maintenance-securite-incendie-extincteurs" element={<Article176 />} />
            <Route path="/blog/application-web-laboratoire-prothese-dentaire-sur-mesure" element={<Article177 />} />
            <Route path="/blog/application-web-producteur-maraicher-vente-directe-paniers" element={<Article178 />} />
            <Route path="/blog/application-web-brasserie-artisanale-brassins-futs" element={<Article179 />} />
            <Route path="/blog/application-web-plombier-chauffagiste-depannage-entretien" element={<Article180 />} />
            <Route path="/blog/application-web-ascensoriste-maintenance-ascenseurs-sur-mesure" element={<Article181 />} />
            <Route path="/blog/application-web-magasin-velo-atelier-cycles-sur-mesure" element={<Article182 />} />
            <Route path="/blog/application-web-entreprise-electricite-devis-chantiers-sur-mesure" element={<Article183 />} />
            <Route path="/blog/application-web-assainissement-vidange-curage-tournees" element={<Article184 />} />
            <Route path="/blog/application-web-cuisiniste-agenceur-devis-pose-sur-mesure" element={<Article185 />} />
            <Route path="/blog/application-web-institut-beaute-spa-reservation-sur-mesure" element={<Article186 />} />
            <Route path="/blog/application-web-centre-controle-technique-rendez-vous-flottes" element={<Article187 />} />
            <Route path="/blog/application-web-pressing-laverie-collecte-domicile-sur-mesure" element={<Article188 />} />
            <Route path="/blog/application-web-transitaire-commissionnaire-douane-sur-mesure" element={<Article189 />} />
            <Route path="/blog/application-web-bureau-controle-organisme-inspection-rapports" element={<Article190 />} />
            <Route path="/blog/crm-conseiller-gestion-patrimoine-cgp-sur-mesure" element={<Article191 />} />
            <Route path="/blog/application-web-agence-traduction-projets-traducteurs" element={<Article192 />} />
            <Route path="/blog/application-web-concessionnaire-materiel-agricole-sur-mesure" element={<Article193 />} />
            <Route path="/blog/application-web-installateur-alarme-videosurveillance-sur-mesure" element={<Article194 />} />
            <Route path="/blog/application-web-portage-salarial-consultants-sur-mesure" element={<Article195 />} />
            <Route path="/blog/application-web-prestataire-logistique-e-commerce-sur-mesure" element={<Article196 />} />
            <Route path="/blog/application-web-carrosserie-sinistres-atelier-sur-mesure" element={<Article197 />} />
            <Route path="/blog/application-web-centre-loisirs-indoor-reservation-anniversaires" element={<Article198 />} />
            <Route path="/blog/application-web-pme-agroalimentaire-tracabilite-lots-sur-mesure" element={<Article199 />} />
            <Route path="/blog/application-web-metier-sur-mesure-par-secteur-guide" element={<Article200 />} />
            <Route path="/blog/application-web-cabinet-kinesitherapie-paramedical-rendez-vous" element={<Article201 />} />
            <Route path="/blog/devis-en-ligne-atelier-usinage-impression-3d-sur-mesure" element={<Article202 />} />
            <Route path="/blog/application-web-residence-services-seniors-sur-mesure" element={<Article203 />} />
            <Route path="/blog/application-web-organisateur-courses-inscriptions-dossards" element={<Article204 />} />
            <Route path="/blog/application-web-couvreur-charpentier-devis-chantiers-sur-mesure" element={<Article205 />} />
            <Route path="/blog/application-web-constructeur-maisons-individuelles-configurateur" element={<Article206 />} />
            <Route path="/blog/application-web-negoce-materiaux-scierie-sur-mesure" element={<Article207 />} />
            <Route path="/blog/application-web-installateur-bornes-recharge-irve-sur-mesure" element={<Article208 />} />
            <Route path="/blog/application-web-terrassement-travaux-publics-sur-mesure" element={<Article209 />} />
            <Route path="/blog/application-web-deratisation-desinsectisation-rapports-sur-mesure" element={<Article210 />} />
            <Route path="/blog/application-web-infogerance-maintenance-informatique-sur-mesure" element={<Article211 />} />
            <Route path="/blog/application-web-self-stockage-garde-meuble-reservation" element={<Article212 />} />
            <Route path="/blog/application-web-golf-reservation-departs-abonnements" element={<Article213 />} />
            <Route path="/blog/application-web-taxi-vtc-reservation-dispatch-sur-mesure" element={<Article214 />} />
            <Route path="/blog/application-web-reparateur-electromenager-sav-multimarque" element={<Article215 />} />
            <Route path="/blog/application-web-ramoneur-installateur-poeles-sur-mesure" element={<Article216 />} />
            <Route path="/blog/application-web-esat-entreprise-adaptee-sur-mesure" element={<Article217 />} />
            <Route path="/blog/application-web-maitre-oeuvre-economiste-construction" element={<Article218 />} />
            <Route path="/blog/application-web-cfa-centre-formation-apprentis-sur-mesure" element={<Article219 />} />
            <Route path="/blog/application-web-fabricant-cosmetiques-faconnier-sur-mesure" element={<Article220 />} />
            <Route path="/blog/application-web-echafaudage-location-montage-sur-mesure" element={<Article221 />} />
            <Route path="/blog/application-web-frigoriste-climaticien-maintenance-fluides" element={<Article222 />} />
            <Route path="/blog/application-web-desamiantage-depollution-chantiers-sur-mesure" element={<Article223 />} />
            <Route path="/blog/application-web-lieu-reception-domaine-mariage-reservation" element={<Article224 />} />
            <Route path="/blog/application-web-vitrier-miroitier-devis-pose-sur-mesure" element={<Article225 />} />
            <Route path="/blog/application-web-distillerie-spiritueux-chai-sur-mesure" element={<Article226 />} />
            <Route path="/blog/application-web-pepiniere-horticulteur-stocks-commandes" element={<Article227 />} />
            <Route path="/blog/application-web-agence-evenementielle-seminaires-sur-mesure" element={<Article228 />} />
            <Route path="/blog/application-web-transport-frigorifique-temperature-dirigee" element={<Article229 />} />
            <Route path="/blog/application-web-toilettage-pension-animaux-reservation" element={<Article230 />} />
            <Route path="/blog/application-web-cordiste-travaux-hauteur-sur-mesure" element={<Article231 />} />
            <Route path="/blog/application-web-parc-loisirs-indoor-escape-game-reservation" element={<Article232 />} />
            <Route path="/blog/crm-sur-mesure-pme-industrielle-commerciaux-terrain" element={<Article233 />} />
            <Route path="/blog/intranet-reseau-magasins-multi-sites-sur-mesure" element={<Article234 />} />
            <Route path="/blog/erp-sur-mesure-sous-traitant-industriel-usinage" element={<Article235 />} />
            <Route path="/blog/transformer-expertise-saas-vertical-metier" element={<Article236 />} />
            <Route path="/blog/intranet-collectivite-mairie-agents-sur-mesure" element={<Article237 />} />
            <Route path="/blog/crm-sur-mesure-cabinet-conseil-missions-staffing" element={<Article238 />} />
            <Route path="/blog/saas-marque-blanche-revendre-application-partenaires" element={<Article239 />} />
            <Route path="/blog/erp-sur-mesure-maintenance-multitechnique-contrats" element={<Article240 />} />
            <Route path="/blog/intranet-clinique-etablissement-sante-sur-mesure" element={<Article241 />} />
            <Route path="/blog/crm-sur-mesure-agents-commerciaux-multicartes" element={<Article242 />} />
            <Route path="/blog/saas-facturation-usage-credits-paliers" element={<Article243 />} />
            <Route path="/blog/erp-sur-mesure-pme-agroalimentaire-tracabilite" element={<Article244 />} />
            <Route path="/blog/barometre-prix-application-web-sur-mesure-2026" element={<Article245 />} />
            {/* ── SILO B2B /solutions/ — piliers + hubs pays (le reste : routes génériques ci-dessous) ──
                Préfixe dédié → 0 cannibalisation avec le reste du site. */}
            <Route path="/solutions" element={<SolutionsIndex />} />
            {/* Piliers nationaux et hubs pays /solutions/[solution][-pays] : résolus dans SolutionRoute (lazy). */}
            <Route path="/solutions/:slug" element={<SolutionRoute />} />
            {/* ── SEO programmatique v2 (~30 000 pages) ─────────────────────────
                Une route générique par famille : le chemin est résolu par
                lib/programmatic/enumerate.mjs (source unique des URLs valides),
                le contenu vient du JSON embarqué au prérendu ou est construit à
                la demande. AUCUNE énumération de routes dans ce fichier. */}
            {["solutions", "cout", "alternative", "integrations", "migration", "conformite", "glossaire", "tarifs-developpeur", "cahier-des-charges", "expertise", "processus", "secteurs", "ville", "offres", "metiers", "remplacer", "automatiser", "pour", "questions", "modeles", "comparer", "checklists"].map((root) => (
              <Route key={`prog-${root}`} path={`/${root}/*`} element={<ProgrammaticRoute />} />
            ))}
            {/* Phase 4 — Routes EN */}
            <Route path="/en" element={<HomeEn />} />
            <Route path="/en/" element={<HomeEn />} />
            <Route path="/en/services" element={<ServicesEn />} />
            <Route path="/en/about" element={<AboutEn />} />
            <Route path="/en/blog" element={<BlogEn />} />
            <Route path="/en/blog/how-to-create-professional-website" element={<Article1En />} />
            <Route path="/en/blog/how-much-does-website-cost" element={<Article2En />} />
            <Route path="/en/blog/how-to-get-first-freelance-clients" element={<Article5En />} />
            {/* Sprint 4 — Outils interactifs */}
            {/* Anciens piliers « site web » → 301/redirect vers le dev sur-mesure
                (pivot juin 2026). Le 301 edge est dans public/_redirects ; ce
                <Navigate> couvre la navigation client-side interne. */}
            <Route path="/agence-web-france" element={<Navigate to="/developpement-sur-mesure" replace />} />
            <Route path="/refonte-site-web" element={<Navigate to="/developpement-sur-mesure" replace />} />
            <Route path="/creation-site-ecommerce" element={<Navigate to="/developpement-sur-mesure" replace />} />
            <Route path="/site-web-entreprise" element={<Navigate to="/developpement-sur-mesure" replace />} />
            <Route path="/creation-application-web" element={<CreationApplicationWeb />} />
            <Route path="/creation-saas" element={<CreationSaaS />} />
            <Route path="/creation-crm-sur-mesure" element={<CreationCRM />} />
            {/* Tunnel high-ticket — pilier dev sur-mesure + études de cas */}
            <Route path="/developpement-sur-mesure" element={<DeveloppementSurMesure />} />
            <Route path="/facture-electronique-pme-2027" element={<FactureElectronique />} />
            <Route path="/trinity-studio-en-bref" element={<TrinityStudioEnBref />} />
            <Route path="/audit-excel-gratuit" element={<AuditExcel />} />
            <Route path="/audit-facture-electronique" element={<AuditFactureElectronique />} />
            <Route path="/calculateur-cout-ressaisie" element={<CalculateurRessaisie />} />
            <Route path="/calculateur-penalites-retard-paiement" element={<CalculateurPenalitesRetard />} />
            <Route path="/calculateur-delai-moyen-de-paiement-clients" element={<CalculateurDelaiPaiementClients />} />
            <Route path="/calculateur-rotation-du-stock" element={<CalculateurRotationStock />} />
            <Route path="/calculateur-rentabilite-projet" element={<CalculateurRentabiliteProjet />} />
            <Route path="/calculateur-cout-absenteisme" element={<CalculateurAbsenteisme />} />
            <Route path="/calculateur-taux-de-marge-coefficient" element={<CalculateurMargeCoefficient />} />
            <Route path="/calculateur-cout-horaire-salarie" element={<CalculateurCoutHoraire />} />
            <Route path="/calculateur-stock-de-securite" element={<CalculateurStockSecurite />} />
            <Route path="/calculateur-cout-erreurs-de-saisie" element={<CalculateurCoutErreursSaisie />} />
            <Route path="/calculateur-temps-perdu-taches-manuelles" element={<CalculateurTempsPerdu />} />
            <Route path="/audit-dependances-personnes-cles" element={<AuditDependancesPersonnesCles />} />
            <Route path="/sur-mesure-ou-saas" element={<SurMesureOuSaas />} />
            <Route path="/chiffres-cles-pme-eti-2026" element={<ChiffresClesPmeEti />} />
            <Route path="/sur-mesure-saas-no-code-comparatif" element={<ComparatifSurMesure />} />
            <Route path="/cas-client/:slug" element={<CaseStudy />} />
            <Route path="/unsubscribe" element={<Unsubscribe />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/careers" element={<Navigate to="/contact" replace />} />
            <Route path="/nous-rejoindre" element={<Navigate to="/contact" replace />} />
            {/* Anciennes familles « site web » (villes, secteurs, niches, tarifs, FAQ ville,
                use cases, budgets) : retirées en septembre 2026. En production, la Pages
                Function répond 410 ou 301 (src/lib/programmatic/edge.mjs). */}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
  </AppChrome>
);

export default App;
