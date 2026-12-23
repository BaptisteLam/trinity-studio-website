import { useState } from 'react';
import { FreeToolShell, Checklist, Verdict } from '@/components/tools/FreeTool';

const questions = [
  'Plusieurs personnes modifient le même fichier Excel, et vous retrouvez parfois des versions différentes.',
  'Une seule personne comprend comment le fichier fonctionne.',
  'Vous ressaisissez des données d’un fichier ou d’un outil vers un autre.',
  'Une erreur de formule ou de saisie a déjà eu un impact sur un devis, une facture ou une décision.',
  'Vous ne savez pas qui a modifié quoi, ni quand.',
  'Le fichier devient lent, lourd ou plante.',
  'Vous voulez que vos clients ou vos équipes terrain y accèdent, mais vous ne pouvez pas leur ouvrir le fichier.',
  'Vous devez produire à la main des relances, des rapports ou des tableaux de bord à partir du fichier.',
];

const verdict = (score: number): Verdict => {
  if (score <= 2) return { title: 'Vos tableurs tiennent encore', text: 'Excel reste un bon outil pour ce que vous en faites. Surveillez les points cochés : s’ils s’accumulent, une application web deviendra utile.' };
  if (score <= 5) return { title: 'Vos tableurs commencent à vous freiner', text: 'Plusieurs signaux montrent que le fichier porte un process qui mérite un vrai outil : accès partagé, historique, automatisation. Un cadrage gratuit permet de savoir si une application web simple suffit.' };
  return { title: 'Vos tableurs portent un process critique', text: 'La plupart des signaux sont au rouge. Le risque d’erreur et de dépendance à une personne est élevé : c’est le cas typique où une application web sur-mesure remplace Excel.' };
};

const faqs = [
  { q: 'Quand faut-il remplacer Excel par une application web ?', a: 'Quand le fichier porte un process que plusieurs personnes utilisent, que les erreurs coûtent de l’argent ou que vous perdez du temps à ressaisir, relancer ou reconstituer l’historique. Si le fichier reste simple et utilisé par une seule personne, Excel suffit.' },
  { q: 'Cet audit analyse-t-il mes fichiers ?', a: 'Non. Le questionnaire fonctionne dans votre navigateur et rien n’est envoyé tant que vous n’avez pas rempli le formulaire. L’analyse détaillée de vos fichiers se fait ensuite avec vous, à votre demande.' },
  { q: 'Combien coûte le remplacement d’un tableur par une application ?', a: 'Les projets de Trinity Studio vont de 5 000 à 20 000 €, jamais au-delà. Une application métier remplaçant un process sur tableur se situe en général entre 5 000 et 10 000 €. Le montant exact est chiffré au cadrage gratuit.' },
  { q: 'Perd-on ses données Excel en passant à une application ?', a: 'Non. Vos fichiers existants sont importés dans l’application au démarrage, et vous gardez la possibilité d’exporter vos données vers Excel.' },
];

const AuditExcel = () => {
  const [score, setScore] = useState(0);
  return (
    <FreeToolShell
      path="/audit-excel-gratuit"
      seoTitle="Audit gratuit de vos tableurs Excel | Trinity Studio"
      seoDescription="8 questions pour savoir si vos fichiers Excel freinent votre entreprise et s’il est temps de passer à une application web. Résultat immédiat, analyse détaillée gratuite."
      keywords="audit tableur excel, remplacer excel par application web, excel limites entreprise, application métier sur mesure"
      crumb="Audit Excel gratuit"
      h1="Vos fichiers Excel vous freinent-ils ?"
      intro="Cochez ce qui est vrai chez vous. Le résultat s’affiche tout de suite, sans e-mail. Si vous voulez une analyse détaillée de vos fichiers, elle est gratuite."
      formTitle="Recevoir l’analyse détaillée de vos fichiers"
      formText="Gratuit, sans engagement, réponse sous 24 h ouvrées. Dites-nous ce que font vos tableurs."
      prefill={{ solutionOption: 'metier', context: { fam: 'audit-excel', est: `${score}/${questions.length}` } }}
      faqs={faqs}
      related={[{ to: '/remplacer', label: 'Remplacer Excel par une application web' }, { to: '/calculateur-cout-ressaisie', label: 'Chiffrer le coût de la ressaisie' }]}
    >
      <Checklist questions={questions} verdict={verdict} onScore={setScore} unit={['signal', 'signaux']} />
    </FreeToolShell>
  );
};

export default AuditExcel;
