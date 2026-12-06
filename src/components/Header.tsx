import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare } from 'lucide-react';
import {
  BUSINESS_NAME,
  PHONE_NUMBER_DISPLAY,
  buildTelLink,
  buildWhatsAppLink,
} from '../data/bragaContent.ts';
import { AppLink, useNavigation } from '../utils/navigation.tsx';

export const Header: React.FC = () => {
  const { currentPath } = useNavigation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 10;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Levantamentos', href: '/levantamento-topografico-braga' },
    { label: 'BUPi e Áreas', href: '/bupi-retificacao-areas-braga' },
    { label: 'Implantação', href: '/implantacao-de-obra-braga' },
    { label: 'Preços', href: '/precos-orcamento-topografia-braga' },
    { label: 'Sobre Nós', href: '/sobre-nos' },
  ];

  return (
    <header
      className={`sticky top-0 z-40 transition-shadow duration-200 bg-white/95 backdrop-blur-md ${
        isScrolled ? 'border-b border-slate-200 shadow-xs' : 'border-b border-slate-200/80'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-14 md:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <AppLink
            href="/"
            className="font-display text-lg sm:text-xl font-extrabold tracking-tight text-[#0F2942] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F2942] rounded-sm"
          >
            {BUSINESS_NAME}
          </AppLink>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 text-sm transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-[1.5px] after:transition-transform after:duration-150 ${
                    isActive
                      ? 'text-[#0F2942] font-semibold after:bg-[#B45309] after:scale-x-100'
                      : 'text-slate-600 font-medium hover:text-[#0F2942] after:bg-[#0F2942] after:scale-x-0 hover:after:scale-x-100'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={buildTelLink()}
              className="hidden md:inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-[#0F2942] hover:bg-[#163A5C] text-white font-semibold text-sm transition-colors duration-150 font-mono tabular-nums whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F2942]"
            >
              <Phone className="w-3.5 h-3.5 shrink-0" />
              <span>{PHONE_NUMBER_DISPLAY}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden w-11 h-11 -mr-2 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#0F2942] cursor-pointer"
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-1">
            <AppLink
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                currentPath === '/'
                  ? 'bg-slate-100 text-[#0F2942] font-semibold'
                  : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F2942]'
              }`}
            >
              Início
            </AppLink>
            {navLinks.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  currentPath === link.href
                    ? 'bg-slate-100 text-[#0F2942] font-semibold'
                    : 'text-slate-700 hover:bg-slate-50 hover:text-[#0F2942]'
                }`}
              >
                {link.label}
              </AppLink>
            ))}
            <AppLink
              href="/partilhas-demarcacao-estremas-braga"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2942]"
            >
              Partilhas e Estremas
            </AppLink>
            <AppLink
              href="/levantamento-arquitetonico-braga"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0F2942]"
            >
              Levantamento Arquitetónico
            </AppLink>
          </div>

          <div className="pt-3 border-t border-slate-200 grid grid-cols-2 gap-2.5">
            <a
              href={buildTelLink()}
              className="min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg bg-[#0F2942] text-white font-semibold text-sm tabular-nums"
            >
              <Phone className="w-4 h-4" />
              <span>{PHONE_NUMBER_DISPLAY}</span>
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg border border-slate-300 bg-white text-slate-800 font-semibold text-sm"
            >
              <MessageSquare className="w-4 h-4 text-[#15803D]" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
