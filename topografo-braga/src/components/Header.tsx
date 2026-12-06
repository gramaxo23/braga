import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, MessageSquare, Mail } from 'lucide-react';
import {
  BUSINESS_NAME,
  FULL_ADDRESS,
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
      className={`sticky top-0 z-40 transition-all duration-200 bg-white ${
        isScrolled ? 'shadow-xs border-b border-slate-200 py-2' : 'border-b border-slate-100 py-2.5 sm:py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3">
          <AppLink href="/" className="flex items-center gap-2.5 sm:gap-3 group">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white font-bold text-base sm:text-lg tracking-tight group-hover:bg-blue-900 transition-colors shrink-0">
              TB
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap">
                  {BUSINESS_NAME}
                </span>
              </div>
              <p className="hidden sm:block text-[11px] font-medium text-slate-500 leading-none mt-0.5">
                {FULL_ADDRESS}
              </p>
            </div>
          </AppLink>

          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-5">
            {navLinks.map((link) => {
              const isActive = currentPath === link.href;
              return (
                <AppLink
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors whitespace-nowrap ${
                    isActive
                      ? 'text-[#1E3A8A] font-semibold'
                      : 'text-slate-600 hover:text-[#1E3A8A]'
                  }`}
                >
                  {link.label}
                </AppLink>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <a
              href="#formulario-contacto"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-sm transition-colors whitespace-nowrap"
              title="Preencher formulário para resposta por e-mail"
            >
              <Mail className="w-4 h-4 text-[#1E3A8A]" />
              <span>Por E-mail</span>
            </a>

            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#15803D] hover:bg-green-800 text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>

            <a
              href={buildTelLink()}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#1E3A8A] hover:bg-blue-900 text-white font-semibold text-sm transition-colors tabular-nums whitespace-nowrap"
            >
              <Phone className="w-4 h-4" />
              <span>{PHONE_NUMBER_DISPLAY}</span>
            </a>
          </div>

          <div className="flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="w-11 h-11 flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none cursor-pointer"
              aria-label="Abrir menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-3 shadow-lg">
          <div className="flex flex-col space-y-1">
            <AppLink
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]"
            >
              Início (Braga)
            </AppLink>
            {navLinks.map((link) => (
              <AppLink
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]"
              >
                {link.label}
              </AppLink>
            ))}
            <AppLink
              href="/partilhas-demarcacao-estremas-braga"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]"
            >
              Partilhas e Estremas
            </AppLink>
            <AppLink
              href="/levantamento-arquitetonico-braga"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-[#1E3A8A]"
            >
              Levantamento Arquitetónico
            </AppLink>
          </div>

          <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-2.5">
            <a
              href={buildTelLink()}
              className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-[#1E3A8A] text-white font-semibold text-sm"
            >
              <Phone className="w-4 h-4" />
              <span>Ligar Agora</span>
            </a>
            <a
              href={buildWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-3 px-3 rounded-lg bg-[#15803D] text-white font-semibold text-sm"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
