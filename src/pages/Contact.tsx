import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import SEOHead from '@/components/SEOHead';
import { Button } from '@/components/ui/button';
import { MessageCircle, CheckCircle, Clock, Zap, Phone } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import LeadForm from '@/components/lead/LeadForm';

const Contact = () => {
  const { t, language } = useTranslation();
  const isFr = language === 'fr';

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "Trinity Studio",
      "contactPoint": {
        "@type": "ContactPoint",
        "telephone": "+33 6 48 89 15 50",
        "contactType": "Customer Service",
        "availableLanguage": ["French", "English"]
      }
    }
  };

  const advantages = [
    {
      icon: Clock,
      title: isFr ? 'Réponse sous 24 h ouvrées' : 'Reply within 1 business day',
      description: isFr ? 'Nous revenons vers vous sous 24 h ouvrées, par e-mail ou par téléphone' : 'We get back to you within one business day, by email or phone',
    },
    {
      icon: MessageCircle,
      title: isFr ? 'Échange direct' : 'Direct Chat',
      description: isFr ? 'Discutez directement avec notre équipe, sans intermédiaire' : 'Chat directly with our team, no middleman',
    },
    {
      icon: CheckCircle,
      title: isFr ? 'Cadrage gratuit' : 'Free scoping',
      description: isFr ? 'Premier échange sans engagement pour cadrer votre application web et son budget' : 'No-obligation first chat to scope your web application and its budget',
    },
    {
      icon: Zap,
      title: isFr ? 'Application web sur-mesure' : 'Custom web application',
      description: isFr ? 'CRM, intranet, SaaS, ERP : de 5 000 à 20 000 €, code source livré' : 'CRM, intranet, SaaS, ERP: from €5,000 to €20,000, source code delivered',
    },
  ];

  return (
    <div className="min-h-screen">
      <SEOHead
        title="Contact | Application web sur-mesure - Trinity Studio"
        description="Contactez Trinity Studio pour votre application métier, CRM, intranet ou SaaS. Réponse rapide, cadrage gratuit et devis personnalisé en 24h."
        keywords="contact agence web, devis création site internet, devis site web, projet d’application web, application métier, CRM sur-mesure"
        canonicalUrl="https://trinitystudio.fr/contact"
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Accueil", url: "https://trinitystudio.fr/" },
          { name: "Contact", url: "https://trinitystudio.fr/contact" }
        ]}
      />
      <Header />

      <main>
        {/* Hero + Formulaire devis */}
        <section className="pt-20 pb-10 lg:pt-32 lg:pb-16 bg-gradient-soft">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto fade-in mb-6 lg:mb-10">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-0" style={{ letterSpacing: '-0.02em', lineHeight: 1.05 }}>
                <span className="ts-serif ts-gradient-text">{isFr ? 'Parlons de votre projet' : "Let's Talk About Your Project"}</span>
              </h1>
            </div>

            <div className="max-w-2xl mx-auto">
              <LeadForm />
            </div>
          </div>
        </section>

        {/* Contact direct */}
        <section className="py-8 lg:py-12">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="bg-card rounded-3xl shadow-lg border border-border p-8 sm:p-12 text-center fade-in">
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
                {isFr ? 'Une question avant de commencer ?' : 'A question before you start?'}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
                {isFr
                  ? 'Écrivez-nous ou appelez : on répond sous 24h ouvrées avec une première piste chiffrée.'
                  : 'Email or call us: we reply within 24 business hours with a first priced direction.'}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button asChild size="lg">
                  <a href="mailto:contact@trinitystudio.fr">contact@trinitystudio.fr</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:+33648891550"><Phone className="w-4 h-4 mr-2" />+33 6 48 89 15 50</a>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Avantages */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {advantages.map((adv) => {
                const Icon = adv.icon;
                return (
                  <div
                    key={adv.title}
                    className="bg-card rounded-2xl border border-border p-6 fade-in hover:shadow-md transition-shadow"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-xl flex-shrink-0">
                        <Icon className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-1">{adv.title}</h3>
                        <p className="text-muted-foreground text-sm">{adv.description}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Testimonial */}
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
            <div className="bg-card rounded-3xl shadow-lg border border-border p-8 text-center fade-in">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-primary font-bold">M</span>
              </div>
              <p className="text-muted-foreground italic mb-4">
                "{t('contact.testimonial.text')}"
              </p>
              <div className="font-semibold text-foreground">{t('contact.testimonial.author')}</div>
              <div className="text-muted-foreground text-sm">{t('contact.testimonial.role')}</div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Contact;
