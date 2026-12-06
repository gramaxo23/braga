import React, { useState, lazy, Suspense } from 'react';
import { Phone, MessageSquare, Mail, Check, ArrowRight, Compass } from 'lucide-react';
import { RouteConfig, RouteId } from '../data/routes.ts';
import { ServicePageData } from '../data/servicePagesContent.ts';
import { PHONE_NUMBER_DISPLAY, buildTelLink, buildWhatsAppLink } from '../data/bragaContent.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { AppLink } from '../utils/navigation.tsx';
import heroSurveyImg from '../assets/images/hero_survey_braga_1796577882947.jpg';
import fieldGnssImg from '../assets/images/field_gnss_terrain_1796577883388.jpg';
import fieldFacadeImg from '../assets/images/field_architectural_facade_1796577883509.jpg';
import fieldLayoutImg from '../assets/images/field_construction_layout_1796577884076.jpg';

const ContactModal = lazy(() =>
  import('./ContactModal.tsx').then((m) => ({ default: m.ContactModal }))
);

const ROUTE_MEDIA: Partial<Record<RouteId, { src: string; alt: string }>> = {
  'levantamento-topografico-braga': {
    src: heroSurveyImg,
    alt: 'Estação total robótica em levantamento topográfico no concelho de Braga',
  },
  'bupi-retificacao-areas-braga': {
    src: fieldGnssImg,
    alt: 'Medição georreferenciada ETRS89 junto a muro de pedra antigo para BUPi e Finanças',
  },
  'implantacao-de-obra-braga': {
    src: fieldLayoutImg,
    alt: 'Implantação de obra e marcação de fundações em estaleiro no concelho de Braga',
  },
  'partilhas-demarcacao-estremas-braga': {
    src: fieldGnssImg,
    alt: 'Demarcação de estremas e medição de propriedade rústica em Braga',
  },
  'levantamento-arquitetonico-braga': {
    src: fieldFacadeImg,
    alt: 'Levantamento arquitetónico de fachada histórica em granito em Braga',
  },
};

interface ServiceDetailPageProps {
  route: RouteConfig;
  data: ServicePageData;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ route, data }) => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const media = ROUTE_MEDIA[route.id] || ROUTE_MEDIA['levantamento-topografico-braga']!;

  return (
    <>
      <section className="bg-slate-50 bg-survey-grid border-b border-slate-200 pt-8 pb-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <Breadcrumbs currentLabel={route.breadcrumbLabel} />

                <div className="text-xs font-semibold text-[#B45309] tracking-wide">
                  {data.kicker}
                </div>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] tracking-tight leading-[1.12] text-balance">
                  {route.h1}
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                  {data.lead}
                </p>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <a
                  href={buildTelLink()}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0F2942] hover:bg-[#163A5C] text-white font-semibold text-base transition-colors font-mono tabular-nums whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
                </a>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#15803D] text-slate-800 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap"
                >
                  <MessageSquare className="w-4 h-4 text-[#15803D] shrink-0" />
                  <span>WhatsApp Direto</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 hover:border-[#0F2942] text-slate-800 font-semibold text-sm sm:text-base transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#0F2942] shrink-0" />
                  <span>Pedir Orçamento</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex">
              <div className="w-full bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between">
                <div className="relative aspect-[16/9] bg-[#0F2942] overflow-hidden">
                  <img
                    src={media.src}
                    alt={media.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F2942]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white">
                    <span className="flex items-center gap-1.5 font-semibold">
                      <Compass className="w-3.5 h-3.5 text-amber-300" />
                      <span>Peças Técnicas Entregues</span>
                    </span>
                    <span className="font-mono text-[11px] text-slate-200">ETRS89</span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <h2 className="font-display text-lg font-bold text-[#0F2942]">
                    O que recebe no final do trabalho
                  </h2>
                  <ul className="space-y-2.5">
                    {data.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5 stroke-[2.5]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                    Sistema oficial <strong className="text-[#0F2942]">ETRS89 / PT-TM06</strong> · GNSS RTK + Estação Total Robótica
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[#0F2942] tracking-tight mb-5">
                {data.highlightsTitle}
              </h2>
              <ul className="space-y-3.5">
                {data.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-[#B45309] shrink-0 mt-1 stroke-[2.5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 border-t border-slate-200 space-y-3.5">
              <h2 className="font-display text-xl font-bold text-[#0F2942]">
                {data.bragaContextTitle}
              </h2>
              {data.bragaContextParagraphs.map((para) => (
                <p key={para} className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-5">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Como decorre em 3 etapas
              </h2>
              <div className="space-y-4">
                {data.steps.map((step, idx) => (
                  <div key={step.title} className="flex gap-3.5">
                    <div className="w-7 h-7 rounded-lg bg-[#0F2942] text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      0{idx + 1}
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-bold text-[#0F2942]">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="font-display text-sm font-bold text-[#0F2942]">
                Outros serviços de topografia em Braga
              </h3>
              <ul className="divide-y divide-slate-100">
                {data.relatedLinks.map((link) => (
                  <li key={link.href} className="py-2 first:pt-0 last:pb-0">
                    <AppLink
                      href={link.href}
                      className="inline-flex items-center justify-between w-full text-sm font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="text-xs font-semibold text-[#B45309] tracking-wide mb-1.5">
              Perguntas Frequentes
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight">
              Dúvidas comuns sobre este serviço em Braga
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {data.faqs.map((faq, idx) => (
              <article key={faq.question} className="pt-5 border-t border-slate-200 space-y-2">
                <div className="font-mono text-xs font-semibold text-[#B45309] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <h3 className="font-display text-base font-bold text-[#0F2942] leading-snug">
                  {faq.question}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {isEmailModalOpen && (
        <Suspense fallback={null}>
          <ContactModal
            isOpen={isEmailModalOpen}
            onClose={() => setIsEmailModalOpen(false)}
            defaultService={data.defaultQuoteService}
          />
        </Suspense>
      )}
    </>
  );
};
