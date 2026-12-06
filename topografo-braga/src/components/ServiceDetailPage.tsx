import React, { useState, lazy, Suspense } from 'react';
import { Phone, MessageSquare, Mail, Check, ArrowRight, Compass } from 'lucide-react';
import { RouteConfig } from '../data/routes.ts';
import { ServicePageData } from '../data/servicePagesContent.ts';
import { PHONE_NUMBER_DISPLAY, buildTelLink, buildWhatsAppLink } from '../data/bragaContent.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { AppLink } from '../utils/navigation.tsx';

const ContactModal = lazy(() =>
  import('./ContactModal.tsx').then((m) => ({ default: m.ContactModal }))
);

interface ServiceDetailPageProps {
  route: RouteConfig;
  data: ServicePageData;
}

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ route, data }) => {
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <>
      <section className="bg-slate-50 border-b border-slate-200 pt-8 pb-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-7 space-y-5">
              <Breadcrumbs currentLabel={route.breadcrumbLabel} />

              <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide">
                {data.kicker}
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-[1.18] text-balance">
                {route.h1}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                {data.lead}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3">
                <a
                  href={buildTelLink()}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1E3A8A] hover:bg-blue-900 text-white font-bold text-base transition-colors tabular-nums shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Ligar: {PHONE_NUMBER_DISPLAY}</span>
                </a>

                <a
                  href={buildWhatsAppLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#15803D] hover:bg-green-800 text-white font-bold text-base transition-colors shadow-sm"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>WhatsApp Direto</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsEmailModalOpen(true)}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-base transition-colors shadow-sm cursor-pointer"
                >
                  <Mail className="w-4 h-4 text-[#1E3A8A]" />
                  <span>Pedir Orçamento</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A]">
                  <Compass className="w-4 h-4 shrink-0" />
                  <span>Peças Técnicas Entregues</span>
                </div>
                <h2 className="text-lg font-bold text-slate-900">
                  O que recebe no final do trabalho
                </h2>
                <ul className="space-y-2.5">
                  {data.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                      <Check className="w-4 h-4 text-[#15803D] shrink-0 mt-0.5 stroke-[2.5]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-100 text-xs text-slate-500">
                  Sistema oficial <strong className="text-slate-700">ETRS89 / PT-TM06</strong> · Equipamento GNSS RTK + Estação Total Robótica
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight mb-4">
                {data.highlightsTitle}
              </h2>
              <ul className="space-y-3">
                {data.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm sm:text-base text-slate-700">
                    <Check className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-1 stroke-[2.5]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-slate-200 space-y-3">
              <h2 className="text-xl font-bold text-slate-900">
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
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">
                Como decorre em 3 etapas
              </h2>
              <div className="space-y-4">
                {data.steps.map((step, idx) => (
                  <div key={step.title} className="flex gap-3">
                    <div className="w-7 h-7 rounded-lg bg-[#1E3A8A] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-0.5">
                        {step.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-3">
              <h3 className="text-sm font-bold text-slate-900">
                Outros serviços de topografia em Braga
              </h3>
              <ul className="space-y-2">
                {data.relatedLinks.map((link) => (
                  <li key={link.href}>
                    <AppLink
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] hover:text-blue-900"
                    >
                      <span>{link.label}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </AppLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide mb-1.5">
              Perguntas Frequentes
            </div>
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              Dúvidas comuns sobre este serviço em Braga
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {data.faqs.map((faq) => (
              <article key={faq.question} className="pt-5 border-t border-slate-200">
                <h3 className="text-base font-bold text-slate-900 mb-2 leading-snug">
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
