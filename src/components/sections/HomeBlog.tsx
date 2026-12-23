import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '@/hooks/useReveal';

import article78 from '@/assets/blog/article78-hero.jpg';
import article79 from '@/assets/blog/article79-hero.jpg';
import article80 from '@/assets/blog/article80-hero.jpg';
import article81 from '@/assets/blog/article81-hero.jpg';

const latestArticles = [
  {
    title: 'TMA et coût total de possession : protégez votre application',
    description:
      "La maintenance représente 15 à 25 % du coût initial par an. Comment piloter son TCO et choisir un bon contrat TMA.",
    href: '/blog/tma-cout-total-possession-application-sur-mesure',
    tag: 'Guide',
    image: article81,
    color: '#0B5FFF',
  },
  {
    title: 'Remplacer Excel par un back-office sur-mesure',
    description:
      'Fichiers corrompus, versions multiples, aucune traçabilité : quand et comment migrer vers une vraie application métier.',
    href: '/blog/remplacer-excel-back-office-sur-mesure',
    tag: 'Guide',
    image: article80,
    color: '#22D3EE',
  },
  {
    title: 'Marketplace multi-vendeurs sur-mesure : lancer une place de marché',
    description:
      'Modèles économiques, technologies et budget pour créer une marketplace qui scale. De 12 000 € à 20 000 €.',
    href: '/blog/marketplace-multi-vendeurs-sur-mesure',
    tag: 'Guide',
    image: article79,
    color: '#7C3AED',
  },
  {
    title: 'E-commerce B2B sur-mesure : quand Shopify ne suffit plus',
    description:
      'Tarifs négociés, gros catalogue, workflows de validation : pourquoi le B2B a besoin d\'une plateforme dédiée.',
    href: '/blog/ecommerce-b2b-sur-mesure-vs-shopify-prestashop',
    tag: 'Guide',
    image: article78,
    color: '#F59E0B',
  },
];

const HomeBlog = () => {
  useReveal();

  return (
    <section className="ts-content py-20 lg:py-24 content-visibility-auto">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 mb-12 max-w-2xl">
          <div className="ts-eyebrow ts-reveal w-fit">
            <span className="ts-dot" /> Blog
          </div>
          <h2
            className="ts-reveal ts-reveal-d1"
            style={{
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              fontWeight: 600,
              lineHeight: 1.04,
              letterSpacing: '-0.03em',
              color: 'var(--ts-ink)',
            }}
          >
            Derniers articles
            <br />
            <span className="ts-serif ts-gradient-text">du studio.</span>
          </h2>
          <p
            className="ts-reveal ts-reveal-d2"
            style={{ fontSize: 18, color: 'var(--ts-ink-2)', lineHeight: 1.55, maxWidth: 580 }}
          >
            Guides et conseils pour réussir votre présence en ligne.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {latestArticles.map((article, index) => (
            <Link
              key={article.href}
              to={article.href}
              className={`ts-reveal ts-reveal-d${index + 1} group flex flex-col gap-4 no-underline`}
              style={{ color: 'inherit' }}
            >
              <div
                className="relative overflow-hidden"
                style={{
                  aspectRatio: '4 / 3',
                  borderRadius: 16,
                }}
              >
                <img
                  src={article.image}
                  alt={article.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(135deg, ${article.color}aa, ${article.color}55)`,
                    mixBlendMode: 'multiply',
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 50%, rgba(10,16,32,0.35))',
                  }}
                />
                <div
                  className="absolute"
                  style={{
                    top: 12,
                    left: 12,
                    padding: '4px 10px',
                    borderRadius: 999,
                    background: 'rgba(255,255,255,0.25)',
                    backdropFilter: 'blur(10px)',
                    color: 'white',
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  {article.tag}
                </div>
                <div
                  className="ts-serif absolute"
                  style={{
                    bottom: 12,
                    right: 14,
                    fontSize: 36,
                    color: 'rgba(255,255,255,0.6)',
                    lineHeight: 1,
                  }}
                >
                  {String(index + 1).padStart(2, '0')}
                </div>
              </div>
              <h3
                style={{
                  fontSize: 16,
                  lineHeight: 1.3,
                  fontWeight: 600,
                  color: 'var(--ts-ink)',
                }}
              >
                {article.title}
              </h3>
              <p style={{ fontSize: 13, color: 'var(--ts-ink-2)', lineHeight: 1.55 }}>
                {article.description}
              </p>
            </Link>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link to="/blog" className="ts-btn ts-btn-ghost">
            Voir tous les articles
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeBlog;
