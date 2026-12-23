import { InfoPage, SourceLink } from '@/components/tools/InfoPage';

const faqs = [
  { q: 'Les PME françaises investissent-elles dans le numérique en 2026 ?', a: 'Les budgets sont serrés : selon le baromètre France Num 2026, 33 % des TPE et PME n’ont rien dépensé en numérique en 2025 et 37 % ont dépensé plus de 1 000 €. En revanche, 78 % ont des projets numériques pour 2026-2027.' },
  { q: 'Quand le sur-mesure devient-il plus rentable qu’un SaaS ?', a: 'Les guides d’agences situent le seuil au-delà de 25 à 50 utilisateurs, ou quand le process est un avantage concurrentiel. Le critère à retenir est le coût total sur 3 à 5 ans.' },
  { q: 'Quelle est la date limite de la facture électronique pour une PME ?', a: 'Les PME doivent émettre leurs factures au format électronique au 1er septembre 2027. La réception est obligatoire pour toutes les entreprises depuis le 1er septembre 2026.' },
  { q: 'Combien coûte une application web sur-mesure ?', a: 'Chez Trinity Studio, de 5 000 à 20 000 €, jamais au-delà. Des guides d’agences annoncent 40 000 à 120 000 € pour une application sur-mesure, une fourchette non vérifiée.' },
];

const ChiffresClesPmeEti = () => (
  <InfoPage
    path="/chiffres-cles-pme-eti-2026"
    seoTitle="Chiffres clés PME-ETI 2026 | Trinity Studio"
    seoDescription="Les chiffres sourcés sur le numérique des PME et ETI en 2026 : budgets, préférence pour un prestataire français, sur-mesure ou SaaS, facture électronique."
    keywords="chiffres numérique PME 2026, budget numérique TPE PME, sur mesure ou saas seuil utilisateurs, facture électronique 2027"
    crumb="Chiffres clés PME-ETI 2026"
    h1="Chiffres clés 2026 : le numérique des PME et ETI"
    answer="En 2026, les PME réduisent leurs dépenses numériques (33 % n’ont rien dépensé en 2025) mais 78 % ont des projets pour 2026-2027, et 84 % préfèrent un prestataire français ou européen. Les ETI font du numérique une priorité. Tous les chiffres ci-dessous sont sourcés."
    updated="2026-10-08"
    faqs={faqs}
  >
    <div>
      <h2 className="text-2xl font-bold mb-3">Budgets et projets des PME</h2>
      <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
        <li>33 % des TPE et PME n’ont rien dépensé en numérique en 2025 (+8 points) et 37 % ont dépensé plus de 1 000 € (-5 points).</li>
        <li>78 % ont des projets numériques pour 2026-2027, alors que la part des dirigeants qui voient un bénéfice réel du numérique recule de 7 points.</li>
        <li>84 % préfèrent un prestataire numérique français ou européen.</li>
      </ul>
      <p className="text-sm text-muted-foreground mt-3">Source : <SourceLink href="https://www.blogdumoderateur.com/ia-cyber-budgets-10-chiffres-numerique-tpe-pme-2026/">baromètre France Num 2026, relayé par Blog du Modérateur</SourceLink>.</p>
    </div>
    <div>
      <h2 className="text-2xl font-bold mb-3">Les ETI investissent</h2>
      <p className="text-muted-foreground leading-relaxed">Pour les dirigeants d’ETI (chiffre d’affaires supérieur à 20 M€), investir dans le digital est la priorité stratégique, et 47 % des entreprises de plus de 50 M€ prévoient d’augmenter leur budget de transformation digitale.</p>
      <p className="text-sm text-muted-foreground mt-3">Source : <SourceLink href="https://www.grantthornton.fr/globalassets/1.-member-firms/france/communiques-presses/2026/2026-03-19_grant-thornton_cp_barometre_pme_eti_mars_2026.pdf">baromètre Grant Thornton PME-ETI, mars 2026</SourceLink>.</p>
    </div>
    <div>
      <h2 className="text-2xl font-bold mb-3">Sur-mesure ou SaaS : les repères</h2>
      <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
        <li>Le sur-mesure devient pertinent au-delà de 25 à 50 utilisateurs, ou quand le process est un avantage concurrentiel.</li>
        <li>Un SaaS vertical coûte de 40 à 150 € par utilisateur et par mois.</li>
        <li>Le bon critère est le coût total sur 3 à 5 ans, et l’hybride est fréquent.</li>
      </ul>
      <p className="text-sm text-muted-foreground mt-3">Sources : guides d’agences (<SourceLink href="https://kolonell.com/fr/blog/application-metier-sur-mesure-vs-saas-abonnement-pme-2026">Kolonell</SourceLink>, <SourceLink href="https://fenxi.fr/blog/saas-vs-developpement-sur-mesure-comment-choisir/">Fenxi</SourceLink>), à lire comme des ordres de grandeur : leurs auteurs vendent ce qu’ils décrivent. Pour calculer votre cas, utilisez le <a className="text-primary underline" href="/sur-mesure-ou-saas">calculateur sur-mesure ou SaaS</a>.</p>
    </div>
    <div>
      <h2 className="text-2xl font-bold mb-3">Facture électronique : le calendrier</h2>
      <ul className="list-disc pl-6 space-y-2 text-muted-foreground leading-relaxed">
        <li>Réception obligatoire pour toutes les entreprises depuis le 1er septembre 2026.</li>
        <li>Émission pour les grandes entreprises et les ETI à partir du 1er septembre 2026 (une source donne 2027 pour les ETI : vérifiez votre catégorie).</li>
        <li>Émission pour les PME au 1er septembre 2027.</li>
      </ul>
      <p className="text-sm text-muted-foreground mt-3">Sources : <SourceLink href="https://www.sage.com/fr-fr/blog/calendrier-facture-electronique/">Sage</SourceLink>, <SourceLink href="https://www.cegid.com/fr/facture-electronique-obligatoire/calendrier-facture-electronique/">Cegid</SourceLink>. Voir aussi <a className="text-primary underline" href="/facture-electronique-pme-2027">notre page sur l’échéance 2027</a>.</p>
    </div>
    <div>
      <h2 className="text-2xl font-bold mb-3">Les tarifs de Trinity Studio</h2>
      <p className="text-muted-foreground leading-relaxed">De 5 000 à 20 000 €, jamais au-delà : application métier ou ERP léger de 5 000 à 10 000 €, CRM, portail client ou intranet de 10 000 à 18 000 €, SaaS ou agent IA de 5 000 à 15 000 €. Code source livré, hébergement en France. Détail sur la page <a className="text-primary underline" href="/offres">offres et prix</a>.</p>
    </div>
  </InfoPage>
);

export default ChiffresClesPmeEti;
