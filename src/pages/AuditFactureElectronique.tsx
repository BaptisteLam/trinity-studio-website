import { useState } from 'react';
import { FreeToolShell, Checklist, Verdict } from '@/components/tools/FreeTool';

const questions = [
  'Vous savez quelle plateforme agréée vous utiliserez pour émettre et recevoir vos factures.',
  'Votre outil de facturation actuel sait produire des factures dans un format électronique conforme.',
  'Vos factures fournisseurs peuvent être reçues et rapprochées sans ressaisie.',
  'Vos fiches clients contiennent les identifiants nécessaires (SIREN, adresse de facturation, numéro de commande si besoin).',
  'Les statuts d’une facture (déposée, reçue, acceptée, payée) remontent dans votre outil.',
  'Votre comptable ou votre expert-comptable est au courant de votre plan de bascule.',
  'Vous savez où et combien de temps vos factures sont archivées.',
  'Votre facturation ne repose pas sur un fichier Excel ou un document Word.',
];

const verdict = (score: number): Verdict => {
  if (score >= 7) return { title: 'Vous êtes bien préparé', text: 'L’essentiel est en place. Il reste à tester un envoi complet avec votre plateforme avant la date limite.' };
  if (score >= 4) return { title: 'Il reste du travail', text: 'Plusieurs briques manquent. Commencez par choisir la plateforme agréée et vérifier ce que votre outil actuel sait faire, puis planifiez la bascule.' };
  return { title: 'Votre facturation n’est pas prête', text: 'Il vaut mieux s’y prendre dès maintenant : choix de la plateforme, adaptation ou remplacement de l’outil de facturation, tests. Un cadrage gratuit permet de voir quoi adapter.' };
};

const faqs = [
  { q: 'Quand la facture électronique devient-elle obligatoire ?', a: 'La réception est obligatoire pour toutes les entreprises depuis le 1er septembre 2026. L’émission l’est pour les grandes entreprises et les ETI à partir de cette date (une source donne 2027 pour les ETI, vérifiez votre catégorie), et pour les PME et microentreprises au 1er septembre 2027.' },
  { q: 'Trinity Studio est-il une plateforme agréée ?', a: 'Non. Le studio adapte ou construit votre application de gestion pour qu’elle émette, reçoive et archive vos factures en se connectant à la plateforme agréée de votre choix.' },
  { q: 'Ce questionnaire est-il un avis juridique ?', a: 'Non. Il vous aide à repérer les points à préparer. Confirmez votre calendrier et vos obligations auprès de votre expert-comptable ou de l’administration fiscale.' },
  { q: 'Combien coûte l’adaptation de ma facturation ?', a: 'Les projets de Trinity Studio vont de 5 000 à 20 000 €, jamais au-delà. Le montant dépend de l’existant à connecter et du périmètre, il est chiffré au cadrage gratuit.' },
];

const AuditFactureElectronique = () => {
  const [score, setScore] = useState(0);
  return (
    <FreeToolShell
      path="/audit-facture-electronique"
      seoTitle="Prêt pour la facture électronique ? | Trinity Studio"
      seoDescription="8 questions pour vérifier si votre facturation est prête pour la facture électronique : plateforme, format, statuts, archivage. Résultat immédiat, gratuit."
      keywords="facture électronique obligatoire PME, préparer facture électronique, audit facturation électronique, plateforme agréée"
      crumb="Prêt pour la facture électronique ?"
      h1="Votre facturation est-elle prête pour la facture électronique ?"
      intro="Cochez ce qui est déjà en place chez vous. Le résultat s’affiche tout de suite, sans e-mail. Les PME doivent émettre leurs factures au format électronique au 1er septembre 2027."
      formTitle="Préparer la bascule avec nous"
      formText="Cadrage gratuit et sans engagement, réponse sous 24 h ouvrées. Décrivez votre outil de facturation actuel."
      prefill={{ solutionOption: 'metier', context: { fam: 'audit-facture-electronique', est: `${score}/${questions.length}` } }}
      faqs={faqs}
      related={[{ to: '/facture-electronique-pme-2027', label: 'Tout savoir sur l’échéance 2027' }, { to: '/offres/application-facturation', label: 'Application de facturation sur-mesure' }]}
    >
      <Checklist questions={questions} verdict={verdict} onScore={setScore} unit={['point acquis', 'points acquis']} />
    </FreeToolShell>
  );
};

export default AuditFactureElectronique;
