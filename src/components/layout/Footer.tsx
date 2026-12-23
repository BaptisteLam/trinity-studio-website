import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HomeBlog from '@/components/sections/HomeBlog';
import { ENTERPRISE_SOLUTIONS_LITE as ENTERPRISE_SOLUTIONS } from '@/data/seoEnterpriseSolutionsLite';
import hubs from '@/data/programmatic/hubs.json';

const Footer = () => {
  return (
    <>
      {/* Derniers articles du blog */}
      <div className="bg-white">
        <HomeBlog />
      </div>

      <footer className="bg-white border-t border-[color:var(--ts-line)]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
          {/* Solutions d’application web entreprise */}
          <nav aria-label="Solutions B2B" className="mb-12 pb-10" style={{ borderBottom: '1px solid rgba(11,16,32,0.06)' }}>
            <div className="text-xs uppercase font-medium mb-4 text-[color:var(--ts-muted)]" style={{ letterSpacing: '0.08em' }}>
              Solutions sur-mesure
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              <Link
                to="/solutions"
                className="text-sm font-medium text-[color:var(--ts-blue)] hover:underline transition-colors"
                title="Toutes nos solutions d’application web B2B"
              >
                Toutes les solutions
              </Link>
              {ENTERPRISE_SOLUTIONS.map((s) => (
                <Link
                  key={s.slug}
                  to={`/solutions/${s.slug}`}
                  className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors"
                  title={s.name}
                >
                  {s.shortName}
                </Link>
              ))}
            </div>
          </nav>

          {/* Guides et outils d'aide à la décision (pages programmatiques v2) */}
          <nav aria-label="Ressources" className="mb-12 pb-10" style={{ borderBottom: '1px solid rgba(11,16,32,0.06)' }}>
            <div className="text-xs uppercase font-medium mb-4 text-[color:var(--ts-muted)]" style={{ letterSpacing: '0.08em' }}>
              Guides et prix
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2">
              {[
                ['/offres/estimateur', 'Estimer mon budget en 2 minutes'],
                ['/offres', 'Offres de 5 000 à 20 000 €'],
                ['/offres/diagnostic', 'Un outil sur-mesure est-il fait pour moi ?'],
                ['/offres/calculateur-roi', 'Combien me coûte le temps perdu ?'],
                ['/offres/comparatif', 'Sur-mesure ou outil du marché ?'],
                ['/offres/cahier-des-charges', 'Générateur de cahier des charges'],
                ['/offres/questions-prestataire', '8 questions à poser au prestataire'],
                ['/offres/freelance-agence-no-code', 'Freelance, agence ou no-code ?'],
                ['/metiers', 'Outils par métier'],
                ['/remplacer', 'Remplacer Excel ou Access'],
                ['/automatiser', 'Automatiser vos tâches de gestion'],
                ['/pour', 'Outils par fonction'],
                ['/questions', 'Questions fréquentes'],
                ['/modeles', 'Modèles Excel gratuits'],
                ['/comparer', 'Comparer avant de choisir'],
                ['/checklists', 'Checklists projet web'],
                ['/cout', 'Prix d’un outil sur-mesure'],
                ['/cahier-des-charges', 'Modèles de cahier des charges'],
                ['/alternative', 'Alternatives aux outils SaaS'],
                ['/integrations', 'Intégrations ERP, CRM, paie'],
                ['/migration', 'Quitter Excel, Access ou un outil no-code'],
                ['/tarifs-developpeur', 'Tarifs des développeurs'],
                ['/expertise', 'Technologies'],
                ['/secteurs', 'Outils par secteur'],
                ['/ville', 'Développement par ville'],
                ['/glossaire', 'Glossaire'],
              ]
                // Un guide n'est lié que si sa famille de pages existe (jamais de lien vers un 404).
                // Les pages /offres et /metiers sont toujours générées : seuls les index à données facultatives sont filtrés.
                .filter(([to]) => to.startsWith('/offres') || to === '/metiers' || to === '/remplacer' || to === '/automatiser' || to === '/pour' || to === '/questions' || to === '/modeles' || to === '/comparer' || to === '/checklists' || (hubs as Record<string, boolean>)[to.slice(1)])
                .map(([to, label]) => (
                <Link key={to} to={to} className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">
                  {label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-8 mb-12">
            {/* Brand */}
            <div style={{ backgroundColor: 'white', padding: 24, borderRadius: 16 }}>
              <div className="flex items-center gap-2.5 mb-6">
                <img src="/logo.png" alt="Trinity Studio" className="h-8 w-auto" width={120} height={32} />
              </div>
              <p className="text-sm leading-relaxed text-[color:var(--ts-ink-2)]" style={{ maxWidth: 360 }}>
                Studio de développement sur-mesure. CRM, SaaS, applications web et intégrations IA pour PME, ETI et startups.
              </p>
              <a
                href="mailto:contact@trinitystudio.fr"
                className="inline-flex items-center gap-2 mt-5 text-sm font-medium"
                style={{ color: '#0B5FFF', textDecoration: 'none' }}
              >
                contact@trinitystudio.fr
                <ArrowRight className="w-3 h-3" />
              </a>
            </div>

            {/* Studio */}
            <div>
              <div className="text-xs uppercase font-medium mb-3 text-[color:var(--ts-muted)]" style={{ letterSpacing: '0.08em' }}>
                Studio
              </div>
              <div className="flex flex-col gap-2">
                <Link to="/services" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Offres</Link>
                <Link to="/about" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Méthode</Link>
                <Link to="/portfolio" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Portfolio</Link>
                <Link to="/booking" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Réserver un appel de 30 min</Link>
                <Link to="/#cas-clients" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Études de cas</Link>
                <Link to="/#faq" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">FAQ</Link>
              </div>
            </div>

            {/* Services */}
            <div>
              <div className="text-xs uppercase font-medium mb-3 text-[color:var(--ts-muted)]" style={{ letterSpacing: '0.08em' }}>
                Services
              </div>
              <div className="flex flex-col gap-2">
                <Link to="/developpement-sur-mesure" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Développement sur-mesure</Link>
                <Link to="/creation-application-web" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Application web métier</Link>
                <Link to="/creation-saas" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Création SaaS</Link>
                <Link to="/sur-mesure-ou-saas" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Sur-mesure ou SaaS ?</Link>
                <Link to="/calculateur-cout-ressaisie" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Coût de la ressaisie</Link>
                <Link to="/calculateur-penalites-retard-paiement" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Pénalités de retard</Link>
                <Link to="/calculateur-taux-de-marge-coefficient" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Taux de marge et coefficient</Link>
                <Link to="/calculateur-cout-horaire-salarie" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Coût horaire chargé</Link>
                <Link to="/calculateur-stock-de-securite" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Stock de sécurité</Link>
                <Link to="/calculateur-cout-erreurs-de-saisie" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Coût des erreurs de saisie</Link>
                <Link to="/calculateur-delai-moyen-de-paiement-clients" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Délai de paiement clients</Link>
                <Link to="/calculateur-rotation-du-stock" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Rotation du stock</Link>
                <Link to="/calculateur-rentabilite-projet" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Rentabilité d’un projet</Link>
                <Link to="/calculateur-cout-absenteisme" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Coût de l’absentéisme</Link>
                <Link to="/calculateur-temps-perdu-taches-manuelles" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Coût des tâches manuelles</Link>
                <Link to="/audit-dependances-personnes-cles" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Dépendances aux personnes clés</Link>
                <Link to="/audit-facture-electronique" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Prêt pour la facture électronique ?</Link>
                <Link to="/audit-excel-gratuit" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Audit Excel gratuit</Link>
                <Link to="/trinity-studio-en-bref" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Trinity Studio en bref</Link>
                <Link to="/facture-electronique-pme-2027" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Facture électronique 2027</Link>
                <Link to="/creation-crm-sur-mesure" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">CRM sur-mesure</Link>
                <Link to="/solutions" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">Solutions entreprise</Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="text-xs uppercase font-medium mb-3 text-[color:var(--ts-muted)]" style={{ letterSpacing: '0.08em' }}>
                Contact
              </div>
              <div className="flex flex-col gap-2">
                <a href="mailto:contact@trinitystudio.fr" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">contact@trinitystudio.fr</a>
                <a href="https://www.linkedin.com/company/trinity-studio-fr" target="_blank" rel="noopener noreferrer" className="py-1 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] transition-colors">LinkedIn</a>
                <span className="text-sm text-[color:var(--ts-ink-2)]">Paris · France</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-6" style={{ borderTop: '1px solid rgba(11,16,32,0.06)' }}>
            <div className="text-xs text-[color:var(--ts-muted)]">© {new Date().getFullYear()} Trinity Studio · Tous droits réservés</div>
            <div className="flex gap-4 text-xs text-[color:var(--ts-muted)]">
              <Link to="/politique-de-confidentialite" className="hover:text-[color:var(--ts-ink-2)] transition-colors">Politique de confidentialité</Link>
              <Link to="/cgv" className="hover:text-[color:var(--ts-ink-2)] transition-colors">CGV</Link>
              <Link to="/mentions-legales" className="hover:text-[color:var(--ts-ink-2)] transition-colors">Mentions légales</Link>
            </div>
          </div>

          {/* Giant editorial wordmark */}
          <div
            aria-hidden
            className="ts-serif select-none text-center"
            style={{
              marginTop: 60,
              fontSize: 'clamp(80px, 18vw, 240px)',
              lineHeight: 0.85,
              letterSpacing: '-0.04em',
              background: 'linear-gradient(180deg, rgba(11,95,255,0.25), rgba(34,211,238,0.05))',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            Trinity Studio.
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
