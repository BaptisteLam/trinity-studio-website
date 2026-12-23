/**
 * Trinity Studio — Section « Solutions entreprise » de la home.
 *
 * Objectif SEO : la home (page la plus autoritaire) doit nourrir le silo money
 * /solutions/ par un maillage éditorial vers les 12 piliers B2B, en plus du
 * menu. Repositionne aussi la home vers le high-ticket (outils d'entreprise
 * sur-mesure) à côté de l'offre site web.
 */
import { Link } from 'react-router-dom';
import { ArrowRight, Boxes } from 'lucide-react';
import { ENTERPRISE_SOLUTIONS_LITE as ENTERPRISE_SOLUTIONS } from '@/data/seoEnterpriseSolutionsLite';

const HomeSolutions = () => {
  return (
    <section className="py-16 lg:py-24" style={{ background: 'linear-gradient(180deg, transparent, var(--ts-bg-2))' }}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <div className="ts-eyebrow" style={{ marginBottom: 20 }}>
            <span className="ts-dot" /><Boxes className="w-3.5 h-3.5" />Solutions entreprise
          </div>
          <h2 style={{ fontSize: 'clamp(28px, 3.8vw, 44px)', fontWeight: 600, letterSpacing: '-0.025em', color: 'var(--ts-ink)', lineHeight: 1.1, marginBottom: 14 }}>
            Vos outils d'entreprise sur-mesure
          </h2>
          <p style={{ fontSize: 17, color: 'var(--ts-ink-2)', lineHeight: 1.65, maxWidth: 720 }}>
            Pour les PME et ETI, nous développons des outils métier qui vous appartiennent — CRM, intranet,
            application web, SaaS — intégrés à votre SI, hébergés en France, sans licence par utilisateur.
            Découvrez nos solutions B2B sur-mesure.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
          {ENTERPRISE_SOLUTIONS.map((s) => (
            <Link
              key={s.slug}
              to={`/solutions/${s.slug}`}
              className="ts-glass-soft block"
              style={{ borderRadius: 16, padding: '18px 20px' }}
            >
              <div className="flex items-center justify-between gap-3">
                <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--ts-ink)' }}>{s.shortName}</span>
                <ArrowRight className="w-4 h-4 flex-shrink-0" style={{ color: 'var(--ts-blue)' }} />
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10">
          <Link to="/solutions" className="ts-btn ts-btn-primary">
            Toutes nos solutions entreprise <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeSolutions;
