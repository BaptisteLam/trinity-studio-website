import { useState } from 'react';
import { Helmet } from 'react-helmet';

const faqItems = [
  {
    question: "Qu'est-ce que le développement sur-mesure ?",
    answer: "C'est créer un outil, une application ou un système entièrement taillé à vos besoins métier. Contrairement aux solutions « prêtes à l'emploi », on conçoit autour de vos processus, pas l'inverse. CRM, SaaS, chatbot, intranet, web app, intégration d'IA — tout est possible."
  },
  {
    question: "Combien coûte une application sur-mesure ?",
    answer: "Les prix varient selon la complexité. Une application métier ou un ERP léger se situe entre 5 000 et 10 000 €, un CRM, un portail client ou un intranet entre 10 000 et 18 000 €, un SaaS ou un agent IA entre 5 000 et 15 000 €. Aucun projet ne dépasse 20 000 €. Devis gratuit après l'appel de cadrage."
  },
  {
    question: "Combien de temps pour un projet sur-mesure ?",
    answer: "Maquettes UX en 3 jours. Développement : entre 1 et 6 mois selon la complexité. Un CRM simple : 4-6 semaines. Une web app complexe : 2-4 mois. On itère et vous validez à chaque étape."
  },
  {
    question: "Comment fonctionnent les itérations et les modifications ?",
    answer: "Vous avez accès à un environnement de pré-prod où vous testez et validez. Les demandes de modification mineures sont incluses dans le dev. Après livraison, support de 30 jours offerts pour corriger les anomalies."
  },
  {
    question: "Pouvez-vous intégrer nos outils existants ?",
    answer: "Oui. Nous gérons les intégrations API avec vos CRM, bases de données, plateformes paiement, etc. Notre développement s'adapte à votre stack technologique et à votre infrastructure."
  }
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": faqItems.map((item) => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": item.answer
    }
  }))
};

const HomeFAQ = () => {
  const [open, setOpen] = useState<number>(0);

  return (
    <section id="faq" className="py-16 lg:py-24 content-visibility-auto">
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8" style={{ maxWidth: 880 }}>
        <div className="text-center mb-12">
          <span className="ts-eyebrow"><span className="ts-dot" />FAQ</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[color:var(--ts-ink)] mt-5" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
            Questions
            <br />
            <span className="ts-serif ts-gradient-text">fréquentes.</span>
          </h2>
        </div>

        <div className="ts-glass overflow-hidden" style={{ borderRadius: 20 }}>
          {faqItems.map((it, i) => {
            const isOpen = open === i;
            return (
              <div key={i} style={{ borderBottom: i < faqItems.length - 1 ? '1px solid rgba(11,16,32,0.06)' : 'none' }}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full text-left flex items-center justify-between gap-3.5"
                  style={{ padding: '22px 26px', background: 'transparent', border: 'none', cursor: 'pointer' }}
                  aria-expanded={isOpen}
                >
                  <span className="text-base font-medium text-[color:var(--ts-ink)]">{it.question}</span>
                  <span
                    className="grid place-items-center shrink-0"
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: '50%',
                      background: isOpen ? 'linear-gradient(135deg,#0B5FFF,#22D3EE)' : 'rgba(11,95,255,0.08)',
                      transition: 'all .3s'
                    }}
                  >
                    <svg
                      width="12"
                      height="12"
                      viewBox="0 0 12 12"
                      fill="none"
                      style={{ transform: isOpen ? 'rotate(45deg)' : 'rotate(0)', transition: 'transform .3s' }}
                    >
                      <path d="M6 2v8M2 6h8" stroke={isOpen ? 'white' : '#0B5FFF'} strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
                <div style={{ maxHeight: isOpen ? 240 : 0, overflow: 'hidden', transition: 'max-height .4s ease' }}>
                  <p className="text-sm leading-relaxed text-[color:var(--ts-ink-2)]" style={{ padding: '0 26px 22px', maxWidth: 720 }}>
                    {it.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HomeFAQ;
