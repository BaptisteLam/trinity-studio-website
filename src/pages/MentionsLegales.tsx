import { Link } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { LEGAL } from '@/data/legal';

/** Mentions légales (LCEN). Les champs non renseignés dans src/data/legal.ts ne sont pas affichés. */
const MentionsLegales = () => {
  const editor: [string, string][] = (
    [
      ['Nom commercial', LEGAL.brand],
      ['Raison sociale', LEGAL.legalName],
      ['Forme juridique', LEGAL.legalForm],
      ['SIRET', LEGAL.siret],
      ['RCS', LEGAL.rcs],
      ['N° de TVA intracommunautaire', LEGAL.vatNumber],
      ['Siège social', LEGAL.address],
      ['E-mail', LEGAL.email],
      ['Téléphone', LEGAL.phone],
    ] as [string, string][]
  ).filter(([, v]) => v);
  return (
    <div className="min-h-screen">
      <SEOHead
        title="Mentions légales | Trinity Studio"
        description="Mentions légales du site trinitystudio.fr : éditeur, directeur de la publication, hébergeur, propriété intellectuelle et données personnelles."
        canonicalUrl="https://trinitystudio.fr/mentions-legales"
        exactTitle
      />
      <Header />
      <main className="pt-28 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-10 text-muted-foreground leading-relaxed">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground">Mentions légales</h1>
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">Éditeur du site</h2>
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-x-4 gap-y-2">
              {editor.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="font-medium text-foreground">{k}</dt>
                  <dd className="sm:col-span-2">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">Directeur de la publication</h2>
            <p>{LEGAL.publicationDirector}, fondateur de {LEGAL.brand}.</p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">Hébergement</h2>
            <p>
              Le site est hébergé par {LEGAL.host.name}, {LEGAL.host.address} —{' '}
              <a href={LEGAL.host.url} rel="noopener noreferrer" target="_blank" className="underline">{LEGAL.host.url.replace('https://', '')}</a>.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">Propriété intellectuelle</h2>
            <p>
              Les textes, visuels, données chiffrées et éléments graphiques de ce site sont la propriété de {LEGAL.brand}, sauf mention contraire.
              Leur reproduction est autorisée pour un usage de citation, avec mention de la source et un lien vers la page concernée.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-semibold mb-3 text-foreground">Données personnelles et cookies</h2>
            <p>
              Les informations transmises via les formulaires servent uniquement à répondre à votre demande. Pour connaître vos droits (accès, rectification,
              suppression) et la façon de les exercer, consultez la <Link to="/politique-de-confidentialite" className="underline">politique de confidentialité</Link>.
              Les conditions applicables aux prestations figurent dans les <Link to="/cgv" className="underline">conditions générales de vente</Link>.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default MentionsLegales;
