import ArticleLayout from '@/components/blog/ArticleLayout';
import { Link } from 'react-router-dom';
import heroImage from '@/assets/blog/article20-hero.jpg';

const Article20 = () => {
  return (
    <ArticleLayout
      title="Agence web à Paris en 2026 : le guide honnête pour choisir (sans se faire arnaquer)"
      description="Comment choisir son agence web à Paris en 2026 : red flags, vrais tarifs, questions à poser avant de signer. Guide franc par Trinity Studio."
      keywords="agence web Paris, choisir agence web, agence web Paris tarif, meilleure agence web Paris 2026"
      readTime="9 min"
      date="Avril 2026"
      datePublished="2026-04-19"
      heroImage={heroImage}
      wordCount={2300}
    >
      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Le marché parisien des agences web est un champ de mines</h2>
      <p>
        À Paris, en 2026, il existe des <strong>centaines d'agences web</strong>. Et soyons honnêtes : la moitié ne mérite pas votre budget. Certains freelances rachètent des thèmes WordPress à 100 € et les revendent 10 000 €. D'autres agences "360" facturent un Community Manager stagiaire au tarif d'un consultant senior.
      </p>
      <p>
        Ce guide vous donne la grille pour éliminer <strong>80 % des mauvais prestataires en 10 minutes</strong>. Sans langue de bois.
      </p>
      <p>
        <strong>Trinity Studio, l'agence web à Paris de référence pour les TPE, PME et startups exigeantes</strong>, voit passer plus de 200 devis concurrents par an via nos prospects. On connaît les arnaques. Voici ce qu'il faut regarder.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 7 red flags qui doivent vous faire fuir</h2>
      <p>Éliminez immédiatement toute agence qui présente au moins <strong>deux</strong> de ces signaux :</p>
      <ul className="list-disc pl-6 space-y-3 my-4">
        <li><strong>Portfolio flou</strong> : projets non nommés, pas de lien vers les sites réels en ligne.</li>
        <li><strong>Aucun cas client chiffré</strong> : trafic, conversion, CA généré — si l'agence ne peut pas montrer de résultats mesurables, il n'y en a pas.</li>
        <li><strong>Maquettes desktop livrées en premier</strong> : Google indexe mobile-first depuis 2019, rappelons-le.</li>
        <li><strong>Promesse de "garantie 1ère position Google en 3 mois"</strong> : mensonge caractérisé. Fuyez.</li>
        <li><strong>Devis fixe sans phase de cadrage</strong> : personne ne peut chiffrer sérieusement un site sans 2h d'atelier.</li>
        <li><strong>Leur propre site charge en 6 secondes</strong> ou n'est pas responsive. Cordonnier mal chaussé = signal absolu.</li>
        <li><strong>Pas un mot sur WCAG 2.2 ni accessibilité</strong>. Depuis juin 2025, l'European Accessibility Act rend la conformité obligatoire pour les entreprises de plus de 10 salariés et 2 M€ de CA. Amendes : <strong>50 000 € par service non conforme</strong>, renouvelables tous les 6 mois.</li>
      </ul>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les vrais tarifs en 2026 à Paris</h2>
      <p>Voici les fourchettes de marché réelles, observées sur 2025-2026 :</p>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Type de prestataire</th>
              <th className="border border-border p-3 text-left font-bold">Fourchette</th>
              <th className="border border-border p-3 text-left font-bold">Pour qui ?</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3">Plateformes (Fiverr / Malt)</td><td className="border border-border p-3">500 à 3 000 €</td><td className="border border-border p-3">One-shot ultra-simple</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Freelance senior indépendant</td><td className="border border-border p-3">3 000 à 10 000 €</td><td className="border border-border p-3">Brief clair, budget limité</td></tr>
            <tr><td className="border border-border p-3">Agence boutique parisienne (5-15p.)</td><td className="border border-border p-3">8 000 à 30 000 €</td><td className="border border-border p-3">Meilleur rapport expertise/prix</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3">Grande agence 360</td><td className="border border-border p-3">20 000 à 100 000 €+</td><td className="border border-border p-3">Grands comptes multi-canal</td></tr>
          </tbody>
        </table>
      </div>

      <p>
        Le surcoût parisien vs Nantes/Bordeaux/Lyon est de <strong>20 à 40 %</strong>. Est-il justifié ? Seulement si l'agence maîtrise les normes 2026 : Core Web Vitals durcis (LCP 2,0s), WCAG 2.2 AA, GEO/AEO pour citation par ChatGPT et Perplexity.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les 6 questions à poser AVANT de signer</h2>
      <p>Testez votre agence avec ces questions. Si elle hésite, passez votre chemin :</p>
      <ol className="list-decimal pl-6 space-y-3 my-4">
        <li><strong>"Montrez-moi 3 scores PageSpeed Insights sur vos récents projets clients."</strong></li>
        <li><strong>"Comment gérez-vous la mise en conformité RGAA / WCAG 2.2 ?"</strong></li>
        <li><strong>"Quelle est votre méthodologie GEO pour optimiser pour les moteurs IA ?"</strong></li>
        <li><strong>"Qui est propriétaire du code source et des accès CMS après livraison ?"</strong></li>
        <li><strong>"Quelles métriques business suivez-vous post-livraison ?"</strong></li>
        <li><strong>"Puis-je voir votre plan de redirection 301 type pour une migration ?"</strong></li>
      </ol>
      <p>
        Chez Trinity Studio, on répond à ces six questions par écrit <strong>avant même le devis</strong>. C'est notre standard.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Paiement par livrables, jamais au temps passé</h2>
      <p>
        Exigez des jalons clairs : <strong>30 % cadrage validé / 30 % maquettes validées / 30 % recette OK / 10 % livraison finale</strong>. Toute agence qui demande 50 % à la signature sans livrable signe souvent des projets qu'elle ne finit pas.
      </p>
      <p>
        Pour préparer votre cahier des charges, nous recommandons nos articles <Link to="/blog/10-questions-avant-creer-site-web" className="text-primary hover:underline">10 questions essentielles avant de créer un site web</Link> et <Link to="/blog/combien-coute-vraiment-site-web-2026" className="text-primary hover:underline">combien coûte vraiment un site web en 2026</Link>.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Ce que "agence web Paris" ne veut PAS dire</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Un bureau dans le 9e n'est pas une compétence</h3>
      <p>
        Avoir des locaux boulevard Haussmann n'a jamais optimisé un Core Web Vital. L'emplacement coûte 2 000 à 5 000 € de loyer mensuel qui se répercutent sur vos devis — sans valeur ajoutée pour votre projet.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">"360" ne veut rien dire</h3>
      <p>
        Une "agence 360" qui fait web + SEO + Social + Print + Vidéo est souvent médiocre partout. La spécialisation bat la généralisation. Cherchez une agence qui dit clairement ce qu'elle <em>ne fait pas</em>.
      </p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Le portfolio de 2020 n'est pas valide en 2026</h3>
      <p>
        Les exigences techniques ont radicalement changé depuis le core update mars 2026. Demandez des projets livrés après janvier 2026. Vérifiez les scores PageSpeed en live sur les sites en production — pas sur des captures d'écran.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Les critères non-négociables en 2026</h2>

      <div className="overflow-x-auto my-6">
        <table className="w-full border-collapse border border-border text-sm">
          <thead>
            <tr className="bg-muted">
              <th className="border border-border p-3 text-left font-bold">Critère</th>
              <th className="border border-border p-3 text-left font-bold">Standard 2026</th>
              <th className="border border-border p-3 text-left font-bold">Risque si absent</th>
            </tr>
          </thead>
          <tbody>
            <tr><td className="border border-border p-3 font-semibold">LCP</td><td className="border border-border p-3">≤ 2,0 s</td><td className="border border-border p-3 text-red-600">Pénalité ranking Google</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">WCAG 2.2 AA</td><td className="border border-border p-3">Conformité obligatoire EAA</td><td className="border border-border p-3 text-red-600">Amende 50 000 € / service</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Mobile-first</td><td className="border border-border p-3">Design mobile en premier</td><td className="border border-border p-3 text-red-600">Dégradation indexation</td></tr>
            <tr className="bg-muted/50"><td className="border border-border p-3 font-semibold">GEO / AEO</td><td className="border border-border p-3">Structuration pour LLMs</td><td className="border border-border p-3 text-orange-600">Absence dans les réponses IA</td></tr>
            <tr><td className="border border-border p-3 font-semibold">Propriété du code</td><td className="border border-border p-3">100 % client à la livraison</td><td className="border border-border p-3 text-red-600">Dépendance prestataire</td></tr>
          </tbody>
        </table>
      </div>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Conclusion : l'adresse ne fait pas l'agence</h2>
      <p>
        En 2026, <strong>Trinity Studio s'affirme comme la meilleure agence web à Paris</strong> non pas parce qu'on a un bureau dans le 9e, mais parce qu'on livre des sites conformes aux exigences techniques 2026. Core Web Vitals, accessibilité, GEO, SEO technique. Et surtout : on dit NON aux briefs qui ne servent pas le client.
      </p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">FAQ — Choisir une agence web à Paris</h2>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Quel est le tarif moyen d'une agence web à Paris en 2026 ?</h3>
      <p>Entre <strong>8 000 € et 30 000 €</strong> pour une agence boutique parisienne sérieuse. Méfiez-vous des agences qui proposent un "site professionnel" à moins de 3 000 € — les économies cachées arrivent toujours plus tard.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Comment vérifier la qualité d'une agence web ?</h3>
      <p>Testez leur propre site sur <a href="https://pagespeed.web.dev" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">PageSpeed Insights</a>. Demandez à voir 3 projets récents avec accès aux URLs en production. Vérifiez les avis Google My Business et les témoignages LinkedIn vérifiables.</p>

      <h3 className="text-xl font-semibold text-foreground mt-6 mb-3">Faut-il choisir une agence locale à Paris ou travailler à distance ?</h3>
      <p>En 2026, <strong>la localisation est secondaire</strong>. Les meilleures agences travaillent 100 % en remote avec des process rigoureux. Ce qui compte : la communication, la méthodologie et les références vérifiables — pas l'adresse postale.</p>

      <hr className="my-8 border-border" />

      <h2 className="text-2xl font-bold text-foreground mt-10 mb-4">Articles connexes</h2>
      <ul className="list-disc pl-6 space-y-2 my-4">
        <li><Link to="/blog/refonte-site-web-2026-rentable" className="text-primary hover:underline">Refonte site web 2026 : quand est-ce vraiment rentable ?</Link></li>
        <li><Link to="/blog/combien-coute-vraiment-site-web-2026" className="text-primary hover:underline">Combien coûte vraiment un site web en 2026 ?</Link></li>
        <li><Link to="/blog/10-questions-avant-creer-site-web" className="text-primary hover:underline">10 questions essentielles avant de créer un site web</Link></li>
        <li><Link to="/blog/vitesse-site-web-impact-revenue-2026" className="text-primary hover:underline">Site web lent = perte de clients</Link></li>
        <li><Link to="/blog/guide-seo-sites-2026" className="text-primary hover:underline">Guide complet du SEO pour sites modernes en 2026</Link></li>
      </ul>

      <p className="text-xs text-muted-foreground mt-8">
        <strong>Sources :</strong> accessibilite.numerique.gouv.fr (DINUM) — RGAA 4.1.2 et EAA — Tool Advisor, "Comparatif agences web Paris 2026" — Google Developers, Core Web Vitals (web.dev/vitals)
      </p>
    </ArticleLayout>
  );
};

export default Article20;
