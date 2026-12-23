import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useTranslation } from '@/hooks/useTranslation';
import { ENTERPRISE_SOLUTIONS_LITE as ENTERPRISE_SOLUTIONS } from '@/data/seoEnterpriseSolutionsLite';

const solutions = [
  { name: 'Toutes les solutions', href: '/solutions' },
  ...ENTERPRISE_SOLUTIONS.map((s) => ({ name: s.shortName, href: `/solutions/${s.slug}` })),
];

// NB (pivot juin 2026) : les anciens menus « Secteurs » et « Villes » (liens
// /…/creation-site-web) ont été retirés — on ne pousse plus la demande « site
// web ». La navigation met en avant le silo dev sur-mesure /solutions/.

type Item = { name: string; href: string };

const NavDropdown = ({
  label,
  items,
  isActive,
}: {
  label: string;
  items: Item[];
  isActive: boolean;
}) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`ts-nav-link inline-flex items-center gap-1 ${isActive ? 'ts-active' : ''}`}
      >
        {label}
        <ChevronDown className={`h-3 w-3 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-3 w-56 bg-white rounded-2xl py-2 z-50 shadow-lg border border-[color:var(--ts-line)]">
          {items.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setOpen(false)}
              className="block px-4 py-2 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] hover:bg-[color:var(--ts-blue-soft)] transition-colors rounded-lg mx-1"
            >
              {item.name}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const location = useLocation();
  const { t, language, setLanguage } = useTranslation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navigation: Item[] = [
    { name: t('nav.home'), href: '/' },
    { name: t('nav.services'), href: '/services' },
    { name: 'Offres & prix', href: '/offres' },
    { name: t('nav.portfolio'), href: '/portfolio' },
    { name: t('nav.about'), href: '/about' },
    { name: t('nav.blog'), href: '/blog' },
    { name: t('nav.contact'), href: '/contact' },
    { name: 'Estimer mon budget', href: '/offres/estimateur' },
  ];
  // Sur ordinateur, le logo mène à l’accueil et l’estimateur a son propre bouton : la barre reste lisible.
  const desktopNavigation = navigation.filter((i) => i.href !== '/' && i.href !== '/offres/estimateur');

  const isActive = (href: string) => location.pathname === href;
  const isSolutionActive = location.pathname.startsWith('/solutions');

  const toggleMobileDropdown = (key: string) =>
    setOpenMobileDropdown(openMobileDropdown === key ? null : key);

  return (
    <>
      {/* Desktop floating glass pill */}
      <nav
        className={`hidden lg:flex fixed top-4 left-1/2 -translate-x-1/2 z-50 items-center gap-5 xl:gap-6 pl-5 pr-3 py-2.5 rounded-full transition-all duration-500 ${
          scrolled ? 'ts-glass' : 'ts-glass-soft'
        }`}
        style={{ width: scrolled ? 'min(1140px, calc(100vw - 32px))' : 'min(1220px, calc(100vw - 32px))' }}
      >
        <Link
          to="/"
          className="flex items-center gap-2 shrink-0"
          aria-label="Trinity Studio - Accueil"
        >
          <img
            src="/logo.png"
            alt="Trinity Studio"
            className="h-7 w-auto"
            width={120}
            height={28}
          />
        </Link>

        <div className="flex items-center gap-4 xl:gap-5 flex-1 justify-center">
          {desktopNavigation.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`ts-nav-link ${isActive(item.href) ? 'ts-active' : ''}`}
            >
              {item.name}
            </Link>
          ))}
          <NavDropdown label="Solutions" items={solutions} isActive={isSolutionActive} />
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center bg-white/50 rounded-full p-0.5 border border-white/60">
            <button
              type="button"
              className={`px-2.5 py-0.5 text-xs font-medium rounded-full transition-colors ${
                language === 'fr'
                  ? 'bg-white text-[color:var(--ts-blue)] shadow-sm'
                  : 'text-[color:var(--ts-muted)] hover:text-[color:var(--ts-blue)]'
              }`}
              onClick={() => setLanguage('fr')}
            >
              FR
            </button>
            <button
              type="button"
              className={`px-2.5 py-0.5 text-xs font-medium rounded-full transition-colors ${
                language === 'en'
                  ? 'bg-white text-[color:var(--ts-blue)] shadow-sm'
                  : 'text-[color:var(--ts-muted)] hover:text-[color:var(--ts-blue)]'
              }`}
              onClick={() => setLanguage('en')}
            >
              EN
            </button>
          </div>
          <Link to="/offres/estimateur" className="ts-nav-link hidden xl:inline-block whitespace-nowrap" style={{ fontSize: 13 }}>
            Estimer mon budget
          </Link>
          <Link
            to="/contact"
            className="ts-btn ts-btn-primary"
            style={{ padding: '10px 16px', fontSize: 13 }}
          >
            Devis gratuit
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* Mobile header bar */}
      <header className="lg:hidden sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-[color:var(--ts-line)]">
        <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
          <Link to="/" aria-label="Trinity Studio - Accueil">
            <img src="/logo.png" alt="Trinity Studio" className="h-9 w-auto" width={120} height={36} />
          </Link>
          <div className="flex items-center gap-2">
            <Link
              to="/contact"
              className="ts-btn ts-btn-primary"
              style={{ padding: '8px 14px', fontSize: 12 }}
            >
              Devis gratuit
            </Link>
            <button
              type="button"
              onClick={() => setIsMenuOpen((v) => !v)}
              className="p-2 rounded-md text-[color:var(--ts-ink)]"
              aria-label="Menu"
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="border-t border-[color:var(--ts-line)] py-4 space-y-1 bg-white">
            {navigation.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setIsMenuOpen(false)}
                className={`block px-4 py-2 text-base font-medium transition-colors ${
                  isActive(item.href)
                    ? 'text-[color:var(--ts-blue)] bg-[color:var(--ts-blue-soft)]'
                    : 'text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)]'
                }`}
              >
                {item.name}
              </Link>
            ))}

            <div>
              <button
                type="button"
                onClick={() => toggleMobileDropdown('solutions')}
                className={`flex items-center justify-between w-full px-4 py-2 text-base font-medium transition-colors ${
                  isSolutionActive ? 'text-[color:var(--ts-blue)]' : 'text-[color:var(--ts-ink-2)]'
                }`}
              >
                Solutions
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${openMobileDropdown === 'solutions' ? 'rotate-180' : ''}`}
                />
              </button>
              {openMobileDropdown === 'solutions' && (
                <div className="pl-6 space-y-1">
                  {solutions.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="block px-4 py-2 text-sm text-[color:var(--ts-ink-2)] hover:text-[color:var(--ts-blue)] rounded-md"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="px-4 pt-2">
              <div className="flex items-center bg-[color:var(--ts-blue-soft)] rounded-lg p-1 w-fit">
                <button
                  type="button"
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    language === 'fr' ? 'bg-white text-[color:var(--ts-blue)] shadow-sm' : 'text-[color:var(--ts-muted)]'
                  }`}
                  onClick={() => setLanguage('fr')}
                >
                  FR
                </button>
                <button
                  type="button"
                  className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
                    language === 'en' ? 'bg-white text-[color:var(--ts-blue)] shadow-sm' : 'text-[color:var(--ts-muted)]'
                  }`}
                  onClick={() => setLanguage('en')}
                >
                  EN
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
      {/* Spacer to offset the fixed pill on desktop */}
      <div className="hidden lg:block" aria-hidden style={{ height: 80 }} />
    </>
  );
};

export default Header;
