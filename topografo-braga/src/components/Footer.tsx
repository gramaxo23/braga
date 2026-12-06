import React from 'react';
import { MessageSquare, Phone, Mail, ArrowUp, MapPin } from 'lucide-react';
import {
  BUSINESS_NAME,
  EMAIL_ADDRESS,
  FULL_ADDRESS,
  GBP_URL,
  OPENING_HOURS_LABEL,
  PHONE_NUMBER_DISPLAY,
  buildTelLink,
  buildWhatsAppLink,
} from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pb-24 md:pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="md:col-span-4 space-y-3">
            <AppLink href="/" className="inline-flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#1E3A8A] flex items-center justify-center text-white font-bold text-sm">
                TB
              </div>
              <span className="text-lg font-bold tracking-tight text-white">
                {BUSINESS_NAME}
              </span>
            </AppLink>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-md">
              Gabinete técnico de topografia, medição de propriedades e apoio a obra em Braga. Levantamentos ETRS89, implantação de obra, BUPi e partilhas.
            </p>

            <p className="text-xs text-slate-500 leading-relaxed max-w-md">
              Serviço de campo em todo o concelho de Braga: São Vicente, São Victor, Maximinos, Nogueira, Fraião, Lamaçães, Gualtar, Palmeira, Adaúfe, Celeirós e restantes freguesias.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold text-white">Serviços em Braga</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-400">
              <li>
                <AppLink href="/levantamento-topografico-braga" className="hover:text-white transition-colors">
                  Levantamento Topográfico
                </AppLink>
              </li>
              <li>
                <AppLink href="/bupi-retificacao-areas-braga" className="hover:text-white transition-colors">
                  BUPi e Retificação de Áreas
                </AppLink>
              </li>
              <li>
                <AppLink href="/implantacao-de-obra-braga" className="hover:text-white transition-colors">
                  Implantação de Obra
                </AppLink>
              </li>
              <li>
                <AppLink href="/partilhas-demarcacao-estremas-braga" className="hover:text-white transition-colors">
                  Partilhas e Estremas
                </AppLink>
              </li>
              <li>
                <AppLink href="/levantamento-arquitetonico-braga" className="hover:text-white transition-colors">
                  Levantamento Arquitetónico
                </AppLink>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold text-white">Informação</h4>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-400">
              <li>
                <AppLink href="/" className="hover:text-white transition-colors">
                  Início
                </AppLink>
              </li>
              <li>
                <AppLink href="/precos-orcamento-topografia-braga" className="hover:text-white transition-colors">
                  Preços e Orçamento
                </AppLink>
              </li>
              <li>
                <AppLink href="/sobre-nos" className="hover:text-white transition-colors">
                  Sobre Nós
                </AppLink>
              </li>
              <li>
                <AppLink href="/privacidade" className="hover:text-white transition-colors">
                  Política de Privacidade
                </AppLink>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors">
                  Pedir Orçamento
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h4 className="text-xs font-bold text-white">Contacto Direto</h4>
            <address className="not-italic space-y-2">
              <a
                href={GBP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>{FULL_ADDRESS}</span>
              </a>
              <div className="text-[11px] text-slate-500">{OPENING_HOURS_LABEL}</div>
              <a
                href={buildTelLink()}
                className="flex items-center gap-2 text-sm font-bold text-white hover:text-blue-400 transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-blue-400" />
                <span>{PHONE_NUMBER_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm font-bold text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <MessageSquare className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="flex items-center gap-2 text-xs text-slate-400 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-slate-500" />
                <span>{EMAIL_ADDRESS}</span>
              </a>
            </address>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {BUSINESS_NAME} — {FULL_ADDRESS}.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Voltar ao topo</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
