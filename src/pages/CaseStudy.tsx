import { useParams, Navigate, Link } from 'react-router-dom';
import {
  ArrowRight,
  TrendingUp,
  Layers,
  CheckCircle2,
  Quote,
  Calendar,
  Wallet,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { getCaseStudy } from '@/data/caseStudies';

const ORIGIN = 'https://trinitystudio.fr';

const CaseStudy = () => {
  const { slug } = useParams<{ slug: string }>();
  const cs = slug ? getCaseStudy(slug) : undefined;

  if (!cs) return <Navigate to="/portfolio" replace />;

  const canonicalUrl = `${ORIGIN}/cas-client/${cs.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: cs.title,
    description: cs.metaDescription,
    author: { '@type': 'Organization', name: 'Trinity Studio', '@id': `${ORIGIN}/#organization` },
    publisher: { '@type': 'Organization', name: 'Trinity Studio', '@id': `${ORIGIN}/#organization` },
    mainEntityOfPage: canonicalUrl,
    about: cs.sector,
  };

  return (
    <div className="min-h-screen">
      <SEOHead
        title={cs.metaTitle}
        description={cs.metaDescription}
        keywords={`étude de cas ${cs.typeLabel}, ${cs.sector}, développement sur-mesure, ${cs.title}`}
        canonicalUrl={canonicalUrl}
        ogType="article"
        breadcrumbs={[
          { name: 'Accueil', url: `${ORIGIN}/` },
          { name: 'Cas clients', url: `${ORIGIN}/cas-client/${cs.slug}` },
          { name: cs.typeLabel, url: canonicalUrl },
        ]}
        structuredData={[articleSchema]}
      />
      <Header />

      <main>
        {/* Hero */}
        <section className="py-20 lg:py-28 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="mb-6">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-muted-foreground hover:text-primary transition-colors text-sm">Accueil</Link></BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbLink asChild><Link to="/developpement-sur-mesure" className="text-muted-foreground hover:text-primary transition-colors text-sm">Cas clients</Link></BreadcrumbLink></BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem><BreadcrumbPage className="text-sm">{cs.typeLabel}</BreadcrumbPage></BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
            </div>

            <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5 border border-primary/20">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              {cs.typeLabel} · {cs.sector}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6" style={{ letterSpacing: '-0.02em', lineHeight: 1.08 }}>
              {cs.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed max-w-3xl">{cs.tagline}</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-2"><Layers className="w-4 h-4 text-primary" /><span>{cs.clientSize}</span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /><span>Livré en <strong className="text-primary">{cs.duration}</strong></span></div>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-muted-foreground/40" />
              <div className="flex items-center gap-2"><Wallet className="w-4 h-4 text-primary" /><span>Budget <strong className="text-primary">{cs.budgetRange}</strong></span></div>
            </div>
          </div>
        </section>

        {/* Résultats */}
        <section className="py-12 border-y border-border/40 bg-gray-950/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {cs.results.map((r) => (
                <div key={r.label} className="text-center">
                  <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400 mb-1">{r.value}</p>
                  <p className="text-sm text-muted-foreground">{r.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Défi + Solution */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-14 items-start">
              <div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">Le défi</span>
                <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                  {cs.challenge.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
              <div>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-full mb-5">La solution</span>
                <div className="space-y-4 text-muted-foreground leading-relaxed text-sm">
                  {cs.solution.map((p, i) => <p key={i}>{p}</p>)}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Fonctionnalités + Stack */}
        <section className="py-20 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <div className="grid lg:grid-cols-2 gap-14">
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Ce qu'on a livré</h2>
                <ul className="space-y-3">
                  {cs.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Stack technique</h2>
                <div className="flex flex-wrap gap-2 mb-8">
                  {cs.stack.map((s) => (
                    <span key={s} className="px-3 py-1.5 rounded-lg border border-border/60 bg-card/40 text-sm font-medium">{s}</span>
                  ))}
                </div>
                <div className="border border-border/60 rounded-xl p-5 bg-card/40 text-sm text-muted-foreground">
                  <p><strong className="text-foreground">Code source livré</strong> · hébergement France / RGPD · pas de vendor lock-in.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Déroulé */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
            <h2 className="text-2xl sm:text-3xl font-bold mb-10 text-center" style={{ letterSpacing: '-0.02em' }}>Le déroulé du projet</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {cs.phases.map((p, i) => (
                <div key={p.title} className="border border-border/60 rounded-xl p-5 bg-card/40">
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm mb-3">{i + 1}</span>
                  <p className="font-semibold text-foreground mb-1 text-sm">{p.title}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Verbatim */}
        <section className="py-20 bg-gray-950/50">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
            <Quote className="w-10 h-10 text-primary/40 mx-auto mb-6" />
            <blockquote className="text-xl sm:text-2xl font-medium leading-relaxed mb-6">« {cs.quote} »</blockquote>
            <p className="text-sm text-muted-foreground flex items-center justify-center gap-2"><TrendingUp className="w-4 h-4 text-primary" />{cs.quoteAuthor}</p>
          </div>
        </section>

        {/* CTA cadrage */}
        <section className="py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold mb-6" style={{ letterSpacing: '-0.02em' }}>Un projet {cs.typeLabel.toLowerCase()} en tête ?</h2>
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">Réservez un appel de cadrage de 30 minutes. On évalue la faisabilité, le scope et le budget — sans engagement.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="btn-trinity-hero">
                <Link to="/booking">Réserver un appel de cadrage <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to={cs.relatedService.href}>{cs.relatedService.label}</Link>
              </Button>
            </div>
            <p className="mt-10 text-sm text-muted-foreground">
              Voir aussi : <Link to="/developpement-sur-mesure" className="text-primary hover:underline">développement sur-mesure</Link>
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CaseStudy;
