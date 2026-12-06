import React from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAGA_PRICING_FACTORS } from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';

export const PricingPreview: React.FC = () => {
  return (
    <section
      id="orcamento-fatores"
      aria-labelledby="pricing-preview-heading"
      className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] tracking-wide mb-2">
              <span className="font-mono tabular-nums">04.</span>
              <span>Transparência de Orçamento</span>
            </div>
            <h2
              id="pricing-preview-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight text-balance"
            >
              O que influencia o preço de um levantamento topográfico em Braga
            </h2>
          </div>

          <AppLink
            href="/precos-orcamento-topografia-braga"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors shrink-0 whitespace-nowrap"
          >
            <span>Ver guia completo de orçamento</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BRAGA_PRICING_FACTORS.map((item, idx) => (
            <div
              key={item.title}
              className="rounded-xl bg-white border border-slate-200 p-6 space-y-2.5"
            >
              <div className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-base font-bold text-[#0F2942] leading-snug">
                {item.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
