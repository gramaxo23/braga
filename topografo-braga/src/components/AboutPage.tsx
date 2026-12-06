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
      <section className="bg-slate-50 border-b border-slate-200 pt-8 pb-12 lg:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <Breadcrumbs currentLabel="Sobre Nós" />
            <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide">
              {BUSINESS_NAME} · {FULL_ADDRESS}
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight leading-[1.18] text-balance">
              Sobre o Gabinete {BUSINESS_NAME}
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
              Com base em Braga ({FULL_ADDRESS}), prestamos serviços de topografia, cadastro predial e apoio técnico a obra em todo o concelho, com atendimento direto entre o cliente, o seu arquiteto ou solicitador e o topógrafo que executa o trabalho no terreno.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 lg:py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-xl border border-slate-200 p-6 space-y-2.5">
              <Compass className="w-5 h-5 text-[#1E3A8A]" />
              <h2 className="text-base font-bold text-slate-900">Rigor Geodésico ETRS89</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Todos os levantamentos são ligados ao sistema de coordenadas oficial PT-TM06 / ETRS89, assegurando compatibilidade com a Câmara Municipal de Braga, Finanças e BUPi.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-6 space-y-2.5">
              <Ruler className="w-5 h-5 text-[#1E3A8A]" />
              <h2 className="text-base font-bold text-slate-900">Equipamento Calibrado</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Combinamos recetores GNSS RTK de dupla frequência com Estação Total Robótica para operar com precisão centimétrica tanto em campo aberto como sob arvoredo e em zonas urbanas densas.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-6 space-y-2.5">
              <FileCheck2 className="w-5 h-5 text-[#1E3A8A]" />
              <h2 className="text-base font-bold text-slate-900">Documentação Completa</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Entregamos desenhos em AutoCAD (DWG 2D/3D), plantas em PDF à escala e Termo de Responsabilidade para instrução direta junto de arquitetos, empreiteiros e conservatórias.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-slate-50/70 p-6 space-y-4">
              <h2 className="text-lg font-bold text-slate-900">Especificações Técnicas</h2>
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
                  <dd className="text-slate-900 font-semibold sm:text-right tabular-nums">{PHONE_NUMBER_DISPLAY}</dd>
                </div>
              </dl>
              <div className="pt-1">
                <a
                  href={GBP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-bold text-[#1E3A8A] hover:underline"
                >
                  Ver ficha no Google Maps &rarr;
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#1E3A8A]">
                <MapPin className="w-4 h-4" />
                <span>Área de Intervenção em Braga</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">
                Conhecimento direto das freguesias do concelho
              </h2>
              <div className="space-y-3">
                {BRAGA_PARISH_ZONES.map((z) => (
                  <div key={z.zone} className="text-xs sm:text-sm">
                    <div className="font-bold text-slate-800">{z.zone}</div>
                    <div className="text-slate-600">{z.parishes.join(' · ')}</div>
                  </div>
                ))}
              </div>
              <div className="pt-2">
                <AppLink
                  href="/precos-orcamento-topografia-braga"
                  className="text-sm font-bold text-[#1E3A8A] hover:underline"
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
