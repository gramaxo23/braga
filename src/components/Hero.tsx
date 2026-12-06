import React, { useState, lazy, Suspense } from 'react';
import { Phone, MessageSquare, Check, Mail, Compass } from 'lucide-react';
import {
  PHONE_NUMBER_DISPLAY,
  FULL_ADDRESS,
  BRAGA_DELIVERABLES,
  buildTelLink,
  buildWhatsAppLink,
} from '../data/bragaContent.ts';
import heroSurveyImg from '../assets/images/hero_survey_braga_1796577882947.jpg';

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
    <section className="relative bg-slate-50 bg-survey-grid border-b border-slate-200 pt-8 pb-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-600">
                <span className="font-semibold text-[#B45309]">Gabinete de Topografia</span>
                <span aria-hidden="true">·</span>
                <span>{FULL_ADDRESS}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-slate-500">ETRS89 / PT-TM06</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[44px] xl:text-[48px] font-extrabold text-[#0F2942] tracking-tight leading-[1.1] text-balance">
                Topógrafo em Braga — Levantamentos Topográficos e Medição de Terrenos
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                Executamos levantamentos topográficos, retificações de área e implantação de obra em todo o concelho de Braga — desde o centro urbano até Gualtar, Nogueira, Fraião, Palmeira, Adaúfe e Celeirós — com trato direto e entrega pronta para arquitetos, câmara e Finanças.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 pt-2 border-t border-slate-200/80">
                {HERO_POINTS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700 leading-snug">
                    <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5 stroke-[2.5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 space-y-3">
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={telHref}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0F2942] hover:bg-[#163A5C] text-white font-semibold text-base transition-colors duration-150 font-mono tabular-nums shadow-xs whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
                </a>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#15803D] text-slate-800 font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>Falar no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#0F2942] text-slate-800 font-semibold text-sm sm:text-base transition-colors duration-150 whitespace-nowrap cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#0F2942] shrink-0" />
                  <span>Pedir Orçamento</span>
                </button>
              </div>

              <p className="text-xs text-slate-500">
                Contacto direto com o topógrafo · Orçamento fechado no próprio dia
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
              <div className="relative aspect-video bg-[#0F2942] overflow-hidden">
                <div
                  className="absolute inset-0 flex flex-col items-center justify-center text-slate-300/70 gap-2 p-4 text-center"
                  aria-hidden="true"
                >
                  <Compass className="w-8 h-8 text-amber-400/80" />
                  <span className="text-xs font-mono">Levantamento Topográfico · Braga</span>
                </div>
                <img
                  src={heroSurveyImg}
                  alt="Estação total robótica em levantamento topográfico de terreno com muros de granito no concelho de Braga"
                  referrerPolicy="no-referrer"
                  className="relative w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/85 via-[#0F2942]/20 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div>
                    <div className="text-[11px] font-medium text-amber-300">
                      Trabalho de Campo · Braga
                    </div>
                    <div className="text-sm font-semibold leading-tight">
                      Estação Total Robótica e GNSS RTK
                    </div>
                  </div>
                  <div className="font-mono text-[11px] tabular-nums text-slate-200 shrink-0">
                    41.5454° N · 8.4265° W
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-slate-200">
                    <h2 className="font-display text-base font-bold text-[#0F2942]">
                      Especificações e Entregáveis
                    </h2>
                    <span className="font-mono text-[11px] text-[#B45309] font-medium">
                      PT-TM06
                    </span>
                  </div>

                  <dl className="divide-y divide-slate-100 text-xs sm:text-sm mt-1">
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
                </div>

                <div className="pt-3 border-t border-slate-200 flex flex-col sm:flex-row gap-2.5">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-[#15803D] hover:bg-green-800 text-white font-semibold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap"
                  >
                    <MessageSquare className="w-4 h-4 shrink-0" />
                    <span>Enviar Pino no WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsEmailModalOpen(true)}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold text-xs sm:text-sm transition-colors duration-150 whitespace-nowrap cursor-pointer"
                  >
                    <Mail className="w-4 h-4 text-[#0F2942] shrink-0" />
                    <span>Proposta por E-mail</span>
                  </button>
                </div>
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
