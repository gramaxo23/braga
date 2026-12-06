import React from 'react';
import { BRAGA_FAQS } from '../data/bragaContent.ts';

export const WhyCallUs: React.FC = () => {
  return (
    <section
      id="duvidas"
      aria-labelledby="faq-heading"
      className="py-16 lg:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] tracking-wide mb-2">
            <span className="font-mono tabular-nums">05.</span>
            <span>Dúvidas Frequentes</span>
          </div>
          <h2
            id="faq-heading"
            className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight text-balance"
          >
            Esclarecimentos práticos antes de pedir a medição do terreno
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Respostas diretas às situações mais comuns que resolvemos todas as semanas em terrenos e obras em Braga:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {BRAGA_FAQS.map((item, idx) => (
            <article key={item.question} className="pt-5 border-t border-slate-200 space-y-2">
              <div className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                {String(idx + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-base font-bold text-[#0F2942] leading-snug">
                {item.question}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {item.answer}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
