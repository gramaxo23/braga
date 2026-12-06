import React from 'react';
import { ArrowLeft, Phone } from 'lucide-react';
import { BUSINESS_NAME, PHONE_NUMBER_DISPLAY, buildTelLink } from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="py-20 bg-slate-50 border-b border-slate-200">
      <div className="max-w-2xl mx-auto px-4 text-center space-y-5">
        <div className="text-xs font-bold text-[#1E3A8A] tracking-wide uppercase">
          Erro 404
        </div>
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
          Página não encontrada
        </h1>
        <p className="text-base text-slate-600 leading-relaxed">
          O endereço que procurou não existe ou foi atualizado. Este site pertence a {BUSINESS_NAME} e é dedicado aos serviços de topografia no concelho de Braga.
        </p>
        <div className="pt-2 flex flex-col sm:flex-row justify-center gap-3">
          <AppLink
            href="/"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Ir para {BUSINESS_NAME}</span>
          </AppLink>
          <a
            href={buildTelLink()}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-sm transition-colors tabular-nums"
          >
            <Phone className="w-4 h-4 text-[#1E3A8A]" />
            <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
          </a>
        </div>
      </div>
    </section>
  );
};
