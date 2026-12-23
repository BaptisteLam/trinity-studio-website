import { Link } from 'react-router-dom';
import ArticleLayout from '@/components/blog/ArticleLayout';
import { ArticleCta } from '@/components/blog/ArticleCta';
import heroImage from '@/assets/blog/article70-hero.jpg';

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Combien coûte une application web de planning des équipes sur-mesure ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Chez Trinity Studio, une application web de planning des équipes sur-mesure (postes et compétences, règles de temps de travail, disponibilités et absences, échanges de créneaux, application mobile pour les salariés, export vers la paie) coûte entre 5 000 et 10 000 €, livrée en 8 à 16 semaines selon la complexité des règles." }
    },
    {
      "@type": "Question",
      "name": "L'application web peut-elle respecter les règles de temps de travail ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui. Les règles de votre convention collective et de vos accords internes (repos minimal, durée maximale, nombre de dimanches, temps partiels) sont codées comme contrôles : le planning signale chaque infraction avant publication. Faites valider les règles par votre service RH ou votre conseil." }
    },
    {
      "@type": "Question",
      "name": "Les salariés peuvent-ils consulter et échanger leurs créneaux ?",
      "acceptedAnswer": { "@type": "Answer", "text": "Oui, depuis une application mobile : consultation du planning, demandes d'absence, disponibilités, propositions d'échange soumises à validation du responsable, notifications en cas de changement." }
    }
  ]
};

const Article114 = () => {
  return (
    <ArticleLayout
      title="Application web de planning des équipes sur-mesure : postes, règles de temps de travail et application salariés"
      description="Commerces, restauration, santé, logistique, sécurité : construire des plannings conformes en quelques minutes, gérer absences et échanges de créneaux, exporter vers la paie. Budget de 5 000 à 10 000 €."
      keywords="application web planning équipes, application web planning personnel sur mesure, planning horaires salariés, gestion des plannings, application planning employés, planning travail posté"
      readTime="12 min"
      date="Octobre 2026"
      datePublished="2026-10-07"
      heroImage={heroImage}
      wordCount={1800}
      extraStructuredData={faqSchema}
    >
      <p>
        Construire le planning de la semaine prend des heures dans beaucoup d'entreprises à horaires variables :
        magasins, restaurants, établissements de santé, entrepôts, sociétés de sécurité ou de propreté. Le tableur est
        fragile, les règles de temps de travail se vérifient de tête, et chaque absence déclenche une cascade d'appels.
        Une <strong>application web de planning sur-mesure</strong> coûte chez Trinity Studio{' '}
        <strong>entre 5 000 et 10 000 €</strong>. Voici ce qu'il doit faire et comment le faire adopter.
      </p>

      <h2>Pourquoi les outils génériques coincent</h2>
      <ul>
        <li><strong>Vos règles sont spécifiques</strong> : convention collective, accords d'entreprise, temps partiels, compétences obligatoires par poste.</li>
        <li><strong>Vos besoins varient</strong> : effectif minimal par tranche horaire, saisonnalité, événements.</li>
        <li><strong>Plusieurs sites partagent du personnel</strong>, avec des déplacements et des habilitations différentes.</li>
        <li><strong>La paie attend des données propres</strong> : heures de nuit, dimanches, heures supplémentaires.</li>
      </ul>

      <h2>Les modules</h2>
      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-muted/50">
              <th className="border border-border p-3 text-left">Module</th>
              <th className="border border-border p-3 text-left">Ce qu'il fait</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Besoins par poste et par créneau</td><td className="border border-border p-3">Effectifs minimaux, compétences requises, modèles de semaine</td></tr>
            <tr><td className="border border-border p-3">Construction du planning</td><td className="border border-border p-3">Glisser-déposer, duplication, proposition automatique à partir des disponibilités</td></tr>
            <tr><td className="border border-border p-3">Contrôles de conformité</td><td className="border border-border p-3">Repos, durées maximales, contrats, alertes avant publication</td></tr>
            <tr><td className="border border-border p-3">Application salariés</td><td className="border border-border p-3">Consultation, disponibilités, absences, échanges de créneaux</td></tr>
            <tr><td className="border border-border p-3">Pointage</td><td className="border border-border p-3">Heures réalisées comparées au planning, validation par le responsable</td></tr>
            <tr><td className="border border-border p-3">Export paie et pilotage</td><td className="border border-border p-3">Variables de paie, coût du planning, heures supplémentaires</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        C'est une <Link to="/offres/application-metier">application métier sur-mesure</Link> classique, dont le{' '}
        <Link to="/cout/application-metier">simulateur de prix</Link> donne une première estimation.
      </p>

      <ArticleCta
        title="Votre planning en minutes, pas en heures"
        text="Envoyez-nous un planning type et vos règles : vous recevez un devis détaillé sous 24 h, prix ferme plafonné à 20 000 €."
        offerHref="/offres/application-metier"
        offerLabel="Voir l'offre"
      />

      <h2>La conformité, intégrée dès la construction</h2>
      <p>
        Le principal gain n'est pas la vitesse, mais la sécurité : chaque planning est contrôlé avant d'être publié.
        Repos quotidien et hebdomadaire, durée maximale, nombre de dimanches, respect des contrats à temps partiel :
        chaque règle devient un contrôle automatique, avec un message clair pour le responsable. Les règles sont écrites
        avec votre service RH ; l'application web les applique sans exception.
      </p>

      <h2>Les connexions utiles</h2>
      <ul>
        <li><strong>L'outil RH</strong> pour les salariés, contrats et absences validées : par exemple l'<Link to="/integrations/lucca">intégration Lucca</Link>.</li>
        <li><strong>La paie</strong> pour les variables du mois : voir notre article <Link to="/blog/sirh-sur-mesure-vs-payfit-lucca">SIRH sur-mesure ou PayFit et Lucca</Link>.</li>
        <li><strong>La messagerie et les agendas</strong> : <Link to="/integrations/microsoft-365">Microsoft 365</Link> ou <Link to="/integrations/google-workspace">Google Workspace</Link>.</li>
        <li><strong>La caisse ou l'activité</strong>, pour ajuster les effectifs à la fréquentation réelle.</li>
      </ul>

      <h2>Faire adopter le planning</h2>
      <ol>
        <li>Commencer par un site pilote et un responsable volontaire.</li>
        <li>Reprendre les modèles de semaine existants plutôt que repartir de zéro ; la reprise est décrite dans <Link to="/migration/excel">migrer Excel</Link>.</li>
        <li>Ouvrir l'application aux salariés dès le premier mois : la consultation sur téléphone est le premier bénéfice qu'ils voient.</li>
        <li>Ajouter les échanges de créneaux et le pointage une fois le planning stabilisé.</li>
      </ol>
      <p>
        Pour les équipes qui interviennent chez des clients, le planning se combine avec une{' '}
        <Link to="/blog/application-web-gestion-interventions-techniciens-sur-mesure">application web de gestion des
        interventions</Link>. Le cadrage se prépare avec notre article{' '}
        <Link to="/blog/cahier-des-charges-application-web-sur-mesure-modele">cahier des charges en 9 rubriques</Link>.
      </p>

      <ArticleCta
        title="Des plannings conformes, publiés en un clic"
        text="Règles de votre convention, application salariés et export paie : un outil à votre mesure, code source livré, hébergé en France."
        offerHref="/cout/application-metier"
        offerLabel="Simuler le prix"
      />

      <h2>Questions fréquentes</h2>
      <h3>Combien coûte une application web de planning des équipes sur-mesure ?</h3>
      <p>Entre 5 000 et 10 000 € chez Trinity Studio, selon la complexité des règles.</p>
      <h3>L'application web respecte-t-elle les règles de temps de travail ?</h3>
      <p>Oui, chaque règle devient un contrôle automatique avant publication.</p>
      <h3>Les salariés peuvent-ils échanger leurs créneaux ?</h3>
      <p>Oui, depuis l'application, avec validation du responsable.</p>
      <aside data-lire-aussi-lot5 className="not-prose my-8 p-5 rounded-2xl border border-border bg-muted/30">
        <p className="font-semibold mb-2">À lire aussi</p>
        <ul className="list-disc pl-5 space-y-1 text-sm">
          <li><Link to="/blog/application-web-entreprise-proprete-services-multi-sites">Application web pour entreprise de propreté et de services sur sites</Link></li>
          <li><Link to="/blog/application-web-restaurants-multi-sites-cuisine-centrale">Application web pour restaurants multi-sites et cuisine centrale</Link></li>
        </ul>
      </aside>
      <h2>À lire aussi</h2>
      <ul>
          <li><a href="/blog/application-web-aide-a-domicile-planning-pointage-sur-mesure">Application web pour service d'aide à domicile : planning et pointage mobile</a></li>
          <li><a href="/blog/application-web-agence-interim-travail-temporaire-sur-mesure">Application web pour agence d'intérim : commandes, contrats et heures</a></li>
          <li><a href="/blog/application-web-securite-privee-gardiennage-sur-mesure">Planning des agents de sécurité</a></li>
          <li><a href="/blog/application-web-paysagiste-espaces-verts-sur-mesure">Planning des équipes d'espaces verts</a></li>
          <li><a href="/migration/asana">Sortir un processus métier d'Asana</a></li>
          <li><a href="/migration/ms-project">Remplacer des plannings Microsoft Project</a></li>
          <li><a href="/migration/planning-mural">Remplacer un planning mural</a></li>
          <li><a href="/blog/application-web-metier-sur-mesure-par-secteur-guide">Guide des applications métier par secteur</a></li>
          <li><a href="/migration/agenda-partage">Remplacer un agenda partagé</a></li>
      </ul>
    </ArticleLayout>
  );
};

export default Article114;
