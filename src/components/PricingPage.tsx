import React from 'react';
import { Phone, MessageSquare, CheckCircle2, ArrowRight } from 'lucide-react';
import {
  BRAGA_PRICING_FACTORS,
  PHONE_NUMBER_DISPLAY,
  buildTelLink,
  buildWhatsAppLink,
} from '../data/bragaContent.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { AppLink } from '../utils/navigation.tsx';

export const PricingPage: React.FC = () => {
  return (
    <>
      <section className="bg-slate-50 bg-survey-grid border-b border-slate-200 pt-8 pb-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs currentLabel="Preços e Orçamento" />
            <div className="text-xs font-semibold text-[#B45309] tracking-wide">
              Orçamentação Transparente · Braga
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] tracking-tight leading-[1.12] text-balance">
              Preços e Fatores de Orçamento de Topografia em Braga
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Cada propriedade e projeto tem características próprias. Apresentamos um orçamento fechado no próprio dia, sem custos escondidos, após analisarmos a parcela no mapa e o objetivo do trabalho.
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={buildTelLink()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#0F2942] hover:bg-[#163A5C] text-white font-semibold text-sm transition-colors font-mono tabular-nums whitespace-nowrap"
              >
                <Phone className="w-4 h-4 shrink-0" />
                <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
              </a>
              <a
                href={buildWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#15803D] text-slate-800 font-semibold text-sm transition-colors whitespace-nowrap"
              >
                <MessageSquare className="w-4 h-4 text-[#15803D] shrink-0" />
                <span>Enviar Pino no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <h2 className="font-display text-2xl font-extrabold text-[#0F2942] tracking-tight mb-6">
              O que determina o valor de um trabalho topográfico
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {BRAGA_PRICING_FACTORS.map((factor, idx) => (
                <div
                  key={factor.title}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 space-y-2.5"
                >
                  <div className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0F2942]">{factor.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{factor.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0F2942]">
                O que enviar para receber o valor fechado hoje
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Não precisa de ter toda a documentação reunida antes de falar connosco. Basta indicar um destes elementos:
              </p>
              <ul className="space-y-2.5 text-sm text-slate-700 pt-1">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>Localização do terreno (pino do Google Maps, morada ou freguesia em Braga)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>Finalidade (projeto para Câmara, retificação BUPi, partilha, implantação ou medição de casa)</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
                  <span>Se aplicável, número de artigo da Caderneta Predial ou área aproximada</span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-3">
              <div className="text-xs font-semibold text-[#B45309]">Serviços relacionados</div>
              <div className="divide-y divide-slate-100 text-sm">
                <AppLink
                  href="/levantamento-topografico-braga"
                  className="flex items-center justify-between py-2.5 font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                >
                  <span>Levantamento Topográfico</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  href="/bupi-retificacao-areas-braga"
                  className="flex items-center justify-between py-2.5 font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                >
                  <span>BUPi e Retificação de Áreas</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  href="/implantacao-de-obra-braga"
                  className="flex items-center justify-between py-2.5 font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                >
                  <span>Implantação de Obra</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
                <AppLink
                  href="/partilhas-demarcacao-estremas-braga"
                  className="flex items-center justify-between py-2.5 font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                >
                  <span>Partilhas e Estremas</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
