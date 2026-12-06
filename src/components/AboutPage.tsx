import React from 'react';
import { Compass, FileCheck2, MapPin, Ruler } from 'lucide-react';
import {
  BRAGA_DELIVERABLES,
  BRAGA_PARISH_ZONES,
  BUSINESS_NAME,
  FULL_ADDRESS,
  GBP_URL,
  PHONE_NUMBER_DISPLAY,
  PLUS_CODE,
} from '../data/bragaContent.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';
import { AppLink } from '../utils/navigation.tsx';

export const AboutPage: React.FC = () => {
  return (
    <>
      <section className="bg-slate-50 bg-survey-grid border-b border-slate-200 pt-8 pb-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs currentLabel="Sobre Nós" />
            <div className="text-xs font-semibold text-[#B45309] tracking-wide">
              {BUSINESS_NAME} · {FULL_ADDRESS}
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F2942] tracking-tight leading-[1.12] text-balance">
              Sobre o Gabinete {BUSINESS_NAME}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Com base em Braga ({FULL_ADDRESS}), prestamos serviços de topografia, cadastro predial e apoio técnico a obra em todo o concelho, com atendimento direto entre o cliente, o seu arquiteto ou solicitador e o topógrafo que executa o trabalho no terreno.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 p-6 space-y-3">
              <Compass className="w-5 h-5 text-[#B45309]" />
              <h2 className="font-display text-base font-bold text-[#0F2942]">Rigor Geodésico ETRS89</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Todos os levantamentos são ligados ao sistema de coordenadas oficial PT-TM06 / ETRS89, assegurando compatibilidade com a Câmara Municipal de Braga, Finanças e BUPi.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-6 space-y-3">
              <Ruler className="w-5 h-5 text-[#B45309]" />
              <h2 className="font-display text-base font-bold text-[#0F2942]">Equipamento Calibrado</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Combinamos recetores GNSS RTK de dupla frequência com Estação Total Robótica para operar com precisão centimétrica tanto em campo aberto como sob arvoredo e em zonas urbanas densas.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-6 space-y-3">
              <FileCheck2 className="w-5 h-5 text-[#B45309]" />
              <h2 className="font-display text-base font-bold text-[#0F2942]">Documentação Completa</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Entregamos desenhos em AutoCAD (DWG 2D/3D), plantas em PDF à escala e Termo de Responsabilidade para instrução direta junto de arquitetos, empreiteiros e conservatórias.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0F2942]">Especificações Técnicas</h2>
              <dl className="divide-y divide-slate-200 text-xs sm:text-sm">
                {BRAGA_DELIVERABLES.map((item) => (
                  <div key={item.label} className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                    <dt className="text-slate-500 font-medium">{item.label}</dt>
                    <dd className="text-slate-900 font-semibold sm:text-right">{item.value}</dd>
                  </div>
                ))}
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500 font-medium">Morada em Braga</dt>
                  <dd className="text-slate-900 font-semibold sm:text-right">
                    {FULL_ADDRESS} ({PLUS_CODE})
                  </dd>
                </div>
                <div className="py-2.5 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-slate-500 font-medium">Telefone Direto</dt>
                  <dd className="text-slate-900 font-semibold sm:text-right font-mono tabular-nums">
                    {PHONE_NUMBER_DISPLAY}
                  </dd>
                </div>
              </dl>
              <div className="pt-1">
                <a
                  href={GBP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                >
                  Ver ficha no Google Maps &rarr;
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309]">
                <MapPin className="w-4 h-4" />
                <span>Área de Intervenção em Braga</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#0F2942]">
                Conhecimento direto das freguesias do concelho
              </h2>
              <div className="divide-y divide-slate-100">
                {BRAGA_PARISH_ZONES.map((z) => (
                  <div key={z.zone} className="py-3 first:pt-0 last:pb-0 text-xs sm:text-sm space-y-1">
                    <div className="font-bold text-[#0F2942]">{z.zone}</div>
                    <div className="text-slate-600">{z.parishes.join(' · ')}</div>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-slate-100">
                <AppLink
                  href="/precos-orcamento-topografia-braga"
                  className="text-sm font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors"
                >
                  Consultar fatores de orçamento &rarr;
                </AppLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
