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
        <div className="max-w-3xl mb-10">
          <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide mb-2">
            Dúvidas Frequentes
          </div>
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-balance"
          >
            Esclarecimentos práticos antes de pedir a medição do terreno
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
            Respostas diretas às situações mais comuns que resolvemos todas as semanas em terrenos e obras em Braga:
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          {BRAGA_FAQS.map((item) => (
            <article key={item.question} className="pt-5 border-t border-slate-200">
              <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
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
