import { useState } from 'react';
import { FreeToolShell, Checklist, Verdict } from '@/components/tools/FreeTool';

const questions = [
  'Si une personne est absente une semaine, un processus important s’arrête ou prend du retard.',
  'Un fichier ou une macro est compris par une seule personne.',
  'Des informations clients ne se trouvent que dans la messagerie ou le téléphone d’un collaborateur.',
  'Les mots de passe ou accès d’un outil important sont connus d’une seule personne.',
  'Une procédure existe « dans la tête » de quelqu’un mais n’est écrite nulle part.',
  'Un outil fait maison ou ancien n’a plus personne pour le faire évoluer.',
  'Le départ d’un collaborateur obligerait à reconstituer des données ou des relations clients.',
  'Vous ne savez pas qui prend le relais quand le responsable d’un processus est indisponible.',
];

const verdict = (score: number): Verdict => {
  if (score <= 2) return { title: 'Peu de dépendances critiques', text: 'Votre organisation tient plutôt bien en cas d’absence. Surveillez les points cochés : une documentation courte ou un suppléant désigné suffisent souvent.' };
  if (score <= 5) return { title: 'Plusieurs processus reposent sur une personne', text: 'Le risque est réel dès qu’une absence se prolonge. Rendre les processus visibles dans un outil partagé, avec des droits d’accès et un historique, réduit cette dépendance. Un cadrage gratuit permet de choisir le premier processus à sécuriser.' };
  return { title: 'Votre activité dépend de quelques personnes clés', text: 'La plupart des signaux sont au rouge. Une absence ou un départ aurait un impact immédiat. C’est le cas typique où une application web sur-mesure, avec code source livré et documentation, remplace des outils fragiles.' };
};

const faqs = [
  { q: 'Pourquoi la dépendance à une personne est-elle un risque ?', a: 'Parce que l’absence, le départ ou la surcharge d’une seule personne peut arrêter un processus. Plus le savoir est tacite et dispersé, plus le risque est élevé.' },
  { q: 'Une application règle-t-elle le problème à elle seule ?', a: 'Non : elle rend les processus visibles et partagés, mais il faut aussi désigner des suppléants et former les équipes. L’outil soutient l’organisation, il ne la remplace pas.' },
  { q: 'Que faire en premier ?', a: 'Identifier le processus dont l’arrêt coûterait le plus cher, le décrire par écrit puis le déplacer dans un outil partagé avec un historique et des droits d’accès.' },
  { q: 'Cet audit enregistre-t-il mes réponses ?', a: 'Non. Le questionnaire fonctionne dans votre navigateur et rien n’est envoyé tant que vous n’avez pas rempli le formulaire.' },
];

const AuditDependancesPersonnesCles = () => {
  const [score, setScore] = useState(0);
  return (
    <FreeToolShell
      path="/audit-dependances-personnes-cles"
      seoTitle="Audit : votre entreprise dépend-elle d’une personne clé ? | Trinity Studio"
      seoDescription="8 questions pour repérer les processus qui reposent sur une seule personne ou un seul fichier, et savoir quoi sécuriser en premier. Résultat immédiat, gratuit."
      keywords="dépendance personne clé entreprise, risque absence salarié processus, sécuriser processus PME, application web continuité"
      crumb="Dépendances aux personnes clés"
      h1="Votre entreprise dépend-elle d’une personne clé ?"
      intro="Cochez ce qui est vrai chez vous. Le résultat s’affiche tout de suite, sans e-mail. Si vous voulez de l’aide pour choisir le premier processus à sécuriser, le cadrage est gratuit."
      formTitle="Choisir le premier processus à sécuriser"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées. Dites-nous quel processus vous inquiète."
      prefill={{ solutionOption: 'metier', context: { fam: 'audit-dependances', est: `${score}/${questions.length}` } }}
      faqs={faqs}
      related={[{ to: '/audit-excel-gratuit', label: 'Audit de vos tableurs' }, { to: '/pour/directeur-general-de-pme', label: 'Application web pour le directeur général' }]}
    >
      <Checklist questions={questions} verdict={verdict} onScore={setScore} unit={['signal', 'signaux']} />
    </FreeToolShell>
  );
};

export default AuditDependancesPersonnesCles;
