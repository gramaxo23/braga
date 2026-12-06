import React from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import { BUSINESS_NAME, PHONE_NUMBER_DISPLAY, buildTelLink } from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 bg-survey-grid border-b border-slate-200">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
        <div className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
          Erro 404
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2942] tracking-tight text-balance">
          Página não encontrada
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          O endereço que procurou não existe ou foi atualizado. Este site pertence a {BUSINESS_NAME} e é dedicado aos serviços de topografia no concelho de Braga.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <AppLink
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#0F2942] hover:bg-[#163A5C] text-white font-semibold text-sm transition-colors whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ir para {BUSINESS_NAME}</span>
          </AppLink>
          <a
            href={buildTelLink()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-[#0F2942] font-semibold text-sm transition-colors font-mono tabular-nums whitespace-nowrap"
          >
            <Phone className="w-4 h-4 text-[#0F2942]" />
            <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
