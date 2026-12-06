import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAGA_PRICING_FACTORS } from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';

export const PricingPreview: React.FC = () => {
  return (
    <section
      id="orcamento-fatores"
      aria-labelledby="pricing-preview-heading"
      className="py-14 lg:py-16 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide mb-2">
              Transparência de Orçamento
            </div>
            <h2
              id="pricing-preview-heading"
              className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
            >
              O que influencia o preço de um levantamento topográfico em Braga
            </h2>
          </div>

          <AppLink
            href="/precos-orcamento-topografia-braga"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] hover:text-blue-900 shrink-0"
          >
            <span>Ver guia completo de orçamento</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRAGA_PRICING_FACTORS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-white border border-slate-200 p-5 space-y-2"
            >
              <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
