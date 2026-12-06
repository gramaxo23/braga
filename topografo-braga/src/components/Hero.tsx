import React, { useState, lazy, Suspense } from 'react';
import { Phone, MessageSquare, Check, Mail } from 'lucide-react';
import {
  PHONE_NUMBER_DISPLAY,
  BRAGA_DELIVERABLES,
  buildTelLink,
  buildWhatsAppLink,
} from '../data/bragaContent.ts';

const ContactModal = lazy(() =>
  import('./ContactModal.tsx').then((m) => ({ default: m.ContactModal }))
);

const HERO_POINTS = [
  'Levantamentos topográficos para projeto e Câmara Municipal de Braga',
  'Conferência de metros quadrados reais antes de escrituras ou vendas',
  'Acerto de áreas divergentes nas Finanças, Conservatória e BUPi',
  'Partilhas de família, divisão de terrenos e colocação de marcos',
  'Marcação de fundações, cotas de soleira e muros para empreiteiros',
  'Medição de casas antigas, interiores e fachadas para reabilitação',
];

export const Hero: React.FC = () => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  const telHref = buildTelLink();
  const whatsappHref = buildWhatsAppLink();

  return (
    <section className="relative bg-slate-50 border-b border-slate-200 pt-9 pb-14 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide">
              Gabinete de Topografia em Braga · Medição de Terrenos e Apoio a Obra
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-bold text-slate-900 tracking-tight leading-[1.18] text-balance">
              Topógrafo em Braga — Levantamentos Topográficos e Medição de Terrenos
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Executamos levantamentos topográficos, retificações de área e implantação de obra em todo o concelho de Braga — desde o centro urbano até Gualtar, Nogueira, Fraião, Palmeira, Adaúfe e Celeirós — com trato direto e entrega pronta para arquitetos, câmara e Finanças.
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 pt-2">
              {HERO_POINTS.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-4 space-y-3">
              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-base transition-colors tabular-nums shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#15803D] hover:bg-green-800 text-white font-bold text-base transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Falar no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-base transition-colors shadow-sm cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#1E3A8A]" />
                  <span>Pedido por E-mail</span>
                </button>
              </div>

              <div className="text-xs text-slate-500 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>Contacto direto com o topógrafo · Orçamento no próprio dia</span>
                <span>·</span>
                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="text-[#1E3A8A] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  <span>Pedir proposta técnica por e-mail &rarr;</span>
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white rounded-xl border border-slate-200 p-6 sm:p-7 space-y-5">
              <div>
                <div className="text-xs font-semibold text-[#1E3A8A]">
                  Especificações e Entregáveis
                </div>
                <h2 className="text-lg font-bold text-slate-900 mt-1">
                  O que entregamos nos trabalhos em Braga
                </h2>
              </div>

              <dl className="divide-y divide-slate-100 text-xs sm:text-sm">
                {BRAGA_DELIVERABLES.map((spec) => (
                  <div
                    key={spec.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1"
                  >
                    <dt className="text-slate-500 font-medium">{spec.label}</dt>
                    <dd className="text-slate-900 font-semibold sm:text-right">{spec.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="pt-2 border-t border-slate-100 space-y-2.5">
                <p className="text-xs text-slate-600 leading-relaxed mb-1">
                  Se já tiver a localização no telemóvel ou a caderneta predial, envie-nos por WhatsApp ou pelo formulário para analisarmos a parcela no próprio dia.
                </p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#15803D] hover:bg-green-800 text-white font-bold text-sm transition-colors"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Enviar Localização no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-semibold text-xs sm:text-sm transition-colors cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#1E3A8A]" />
                  <span>Solicitar proposta técnica por e-mail</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isEmailModalOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={isEmailModalOpen}
            onClose={() => setIsEmailModalOpen(false)}
          />
        </Suspense>
      )}
    </section>
  );
};
