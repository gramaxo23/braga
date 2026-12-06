import React from 'react';
import {
  MapPin,
  Ruler,
  Building2,
  FileCheck,
  Split,
  Layers,
  Network,
  Scale,
  ArrowRight,
} from 'lucide-react';
import { BRAGA_SERVICES, BragaServiceItem } from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';

const ICON_MAP: Record<BragaServiceItem['iconKey'], React.ComponentType<{ className?: string }>> = {
  mapPin: MapPin,
  ruler: Ruler,
  building: Building2,
  fileCheck: FileCheck,
  split: Split,
  network: Network,
  layers: Layers,
  scale: Scale,
};

export const ServicesFocus: React.FC = () => {
  const obraGroup = BRAGA_SERVICES.filter((s) => s.category === 'obra_projeto');
  const terrenosGroup = BRAGA_SERVICES.filter((s) => s.category === 'terrenos');

  const renderCard = (srv: BragaServiceItem) => {
    const Icon = ICON_MAP[srv.iconKey] || MapPin;
    return (
      <article
        key={srv.id}
        className="rounded-xl border border-slate-200 bg-slate-50/60 p-6 flex flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between gap-2 mb-4">
            <div className="w-9 h-9 rounded-lg bg-white border border-slate-200 text-[#1E3A8A] flex items-center justify-center">
              <Icon className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-medium text-slate-500 text-right">
              {srv.whenNeeded}
            </span>
          </div>
          <h4 className="text-base sm:text-lg font-bold text-slate-900 mb-2">
            <AppLink href={srv.href} className="hover:text-[#1E3A8A] transition-colors">
              {srv.title}
            </AppLink>
          </h4>
          <p className="text-sm text-slate-600 leading-relaxed mb-3">
            {srv.description}
          </p>
        </div>
        <div className="pt-3 border-t border-slate-200/80 space-y-2.5">
          <span className="block text-[11px] font-medium text-slate-500">
            {srv.detailsLine}
          </span>
          <AppLink
            href={srv.href}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A] hover:text-blue-900 transition-colors"
          >
            <span>Ver detalhes técnicos do serviço</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </AppLink>
        </div>
      </article>
    );
  };

  return (
    <section
      id="servicos"
      aria-labelledby="servicos-heading"
      className="py-16 lg:py-20 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <div className="text-xs font-semibold text-[#1E3A8A] tracking-wide mb-2">
            Serviços de Topografia em Braga
          </div>
          <h2
            id="servicos-heading"
            className="text-2xl sm:text-3xl lg:text-4xl font-bold text-slate-900 tracking-tight text-balance"
          >
            Medições de terreno, plantas para licenciamento e apoio a obra em Braga
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Trabalhamos tanto para proprietários particulares que precisam de medir, dividir ou legalizar uma parcela como para gabinetes de arquitetura e empresas de construção civil no concelho de Braga.
          </p>
        </div>

        <div className="space-y-12">
          <div>
            <h3 className="text-sm font-bold text-slate-900 pb-3 mb-6 border-b border-slate-200">
              Projetos de Arquitetura, Licenciamento Camarário e Apoio a Obra
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {obraGroup.map(renderCard)}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 pb-3 mb-6 border-b border-slate-200">
              Propriedades, Acerto de Áreas (Finanças / BUPi) e Partilhas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {terrenosGroup.map(renderCard)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
