import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import { PriceScope } from '@/components/blog/PriceScope';
import heroImage from '@/assets/blog/article57-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web sur-mesure pour un cabinet de kinésithérapie ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web sur-mesure pour cabinet de kinésithérapie ou centre paramédical (rendez-vous en ligne, séries de séances, planning des praticiens et des salles, rappels et liste d'attente, espace patient) coûte entre 6 000 et 12 000 € pour un premier périmètre, livrée en 8 à 14 semaines." }
    },
    {
      "@type": "Question",
      "name": "Faut-il remplacer notre application web de facturation des soins ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Non. L'application web de facturation des soins reste en place. L'application gère les rendez-vous, le planning, les rappels et l'espace patient autour de lui." }
    },
    {
      "@type": "Question",
      "name": "Les patients peuvent-ils réserver une série de séances ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. À partir de la prescription, l'application web propose une série de créneaux réguliers, idéalement avec le même praticien, que le patient confirme en une fois." }
    }
  ]
};

const Article201 = () => {
  return (
    <ArticleLayout
      title="Application web sur-mesure pour cabinet de kinésithérapie et centre paramédical : rendez-vous, séances, cures et patients"
      description="Cabinets de kinésithérapie, ostéopathie, podologie et centres paramédicaux pluridisciplinaires : prise de rendez-vous en ligne, planning des praticiens et des salles, prescriptions et séries de séances, rappels, espace patient. De 6 000 à 12 000 €."
      keywords="application web cabinet kinésithérapie sur mesure, prise de rendez-vous kiné en ligne, application web centre paramédical, planning praticiens salles cabinet, suivi séances prescription kiné, rappel rendez-vous patients"
      readTime="10 min"
      date="Octobre 2026"
      datePublished="2026-10-08"
      heroImage={heroImage}
      wordCount={1350}
      extraStructuredData={faqSchema}
    >
      <p>
        Un cabinet de kinésithérapie ou un centre paramédical enchaîne des séries de séances prescrites, des praticiens aux spécialités différentes, des salles et équipements partagés et des patients qui annulent au dernier moment. Les plateformes de prise de rendez-vous grand public couvrent la base, mais rarement les séries de séances, la coordination entre praticiens ou les besoins d'un centre pluridisciplinaire. Une <strong>application web sur-mesure</strong> organise l'agenda autour du soin : chez Trinity Studio, un premier périmètre coûte <strong>entre 6 000 et 12 000 €</strong>.
      </p>

      <h2>Que couvre l'application web ?</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Besoin</th>
              <th className="border border-border p-3 text-left">Réponse sur-mesure</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Rendez-vous</td><td className="border border-border p-3">Réservation en ligne par praticien, motif et durée</td></tr>
            <tr><td className="border border-border p-3">Séries</td><td className="border border-border p-3">Prescription, nombre de séances, planification de la série</td></tr>
            <tr><td className="border border-border p-3">Planning</td><td className="border border-border p-3">Praticiens, salles, équipements, remplaçants</td></tr>
            <tr><td className="border border-border p-3">Rappels</td><td className="border border-border p-3">SMS et e-mails, liste d'attente sur les créneaux libérés</td></tr>
            <tr><td className="border border-border p-3">Patients</td><td className="border border-border p-3">Espace patient, documents, exercices, questionnaires</td></tr>
            <tr><td className="border border-border p-3">Pilotage</td><td className="border border-border p-3">Remplissage, absences, activité par praticien</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Le socle est celui d'une <Link to="/offres/plateforme-reservation">plateforme de réservation sur-mesure</Link> ;
        le <Link to="/cout/plateforme-reservation">simulateur de prix</Link> donne une première fourchette.
      </p>
      <PriceScope />

      <ArticleCta
        title="Un agenda plein, moins de rendez-vous manqués"
        text="Décrivez votre activité, vos équipes et vos outils actuels : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 € par lot."
        offerHref="/offres/plateforme-reservation"
        offerLabel="Voir l'offre"
      />

      <h2>Réserver une série, pas un seul créneau</h2>
      <p>
        Le patient indique sa prescription et l'application web propose une série de créneaux réguliers avec le même praticien quand c'est possible. Les rappels réduisent les absences et les créneaux libérés sont proposés à la liste d'attente. Les principes sont détaillés dans notre article sur la <Link to="/blog/plateforme-reservation-sur-mesure-prise-rendez-vous">plateforme de réservation</Link>, et les centres pluridisciplinaires trouveront des points communs avec la <Link to="/blog/application-web-centre-de-sante-maison-de-sante-sur-mesure">application web de centre de santé</Link>.
      </p>

      <h2>Praticiens, salles et équipements</h2>
      <p>
        Chaque praticien a ses spécialités, ses horaires et ses remplaçants, et les salles ou équipements partagés sont réservés avec le rendez-vous. Les absences sont gérées en reportant les patients concernés. Le planning suit la logique du <Link to="/blog/application-web-planning-equipes-sur-mesure">planning des équipes</Link>. L'application métier de facturation des soins reste en place et n'est pas remplacé.
      </p>

      <h2>L'espace patient</h2>
      <p>
        Le patient retrouve ses rendez-vous, reçoit ses exercices et remplit ses questionnaires de suivi en ligne. Les données sont strictement limitées aux personnes autorisées et l'hébergement des données de santé respecte les exigences applicables, comme dans notre article sur le <Link to="/blog/portail-patient-sur-mesure-e-sante-hds-rgpd">portail patient</Link>. Les messages partent par <Link to="/integrations/brevo">Brevo</Link>, et le <Link to="/blog/application-web-metier-sur-mesure-par-secteur-guide">guide par secteur</Link> recense les autres métiers de santé.
      </p>

      <h2>Par quoi commencer ?</h2>
      <ol>
        <li>Lot 1 : rendez-vous en ligne, séries de séances et rappels.</li>
        <li>Lot 2 : planning des praticiens, salles et liste d'attente.</li>
        <li>Lot 3 : espace patient, questionnaires et tableaux de bord.</li>
      </ol>
      <p>
        Les agendas tenus dans un outil partagé se reprennent ; voir <Link to="/migration/agenda-partage">remplacer un agenda partagé</Link>. Si votre outil de réservation vous limite, voir <Link to="/migration/saas-limite">quitter un SaaS trop limité</Link>.
      </p>

      <ArticleCta
        title="Votre cabinet organisé autour des patients"
        text="Rendez-vous, séries, planning, rappels et espace patient : lot par lot, à prix ferme, code source livré, hébergé en France."
        offerHref="/cout/plateforme-reservation"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web pour cabinet de kiné ?</h3>
      <p>Entre 6 000 et 12 000 € pour un premier périmètre chez Trinity Studio, livré en 8 à 14 semaines.</p>
      <h3>Faut-il remplacer l'application web de facturation ?</h3>
      <p>Non, il reste en place.</p>
      <h3>Peut-on réserver une série de séances ?</h3>
      <p>Oui, en une seule fois.</p>
    </ArticleLayout>
  );
};

export default Article201;
