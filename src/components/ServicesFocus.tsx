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
  Compass,
} from 'lucide-react';
import { BRAGA_SERVICES, BragaServiceItem } from '../data/bragaContent.ts';
import { AppLink } from '../utils/navigation.tsx';
import fieldGnssImg from '../assets/images/field_gnss_terrain_1796577883388.jpg';
import fieldFacadeImg from '../assets/images/field_architectural_facade_1796577883509.jpg';
import fieldLayoutImg from '../assets/images/field_construction_layout_1796577884076.jpg';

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

const SERVICE_IMAGES: Partial<Record<BragaServiceItem['id'], { src: string; alt: string }>> = {
  levantamentos: {
    src: fieldGnssImg,
    alt: 'Medição com recetor GNSS RTK junto a muro de pedra antigo em Braga',
  },
  implantacao: {
    src: fieldLayoutImg,
    alt: 'Marcação e implantação de fundações com estacas e linhas em obra',
  },
  arquitetonico: {
    src: fieldFacadeImg,
    alt: 'Levantamento arquitetónico de fachada histórica em granito em Braga',
  },
};

export const ServicesFocus: React.FC = () => {
  const obraGroup = BRAGA_SERVICES.filter((s) => s.category === 'obra_projeto');
  const terrenosGroup = BRAGA_SERVICES.filter((s) => s.category === 'terrenos');

  const renderLeadObraCard = (srv: BragaServiceItem, indexLabel: string) => {
    const media = SERVICE_IMAGES[srv.id];
    return (
      <article
        key={srv.id}
        className="md:col-span-2 rounded-xl border border-slate-200 bg-slate-50/70 overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <span className="font-mono font-semibold text-[#B45309] tabular-nums">
                {indexLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{srv.whenNeeded}</span>
            </div>

            <h4 className="font-display text-xl sm:text-2xl font-bold text-[#0F2942] tracking-tight leading-snug">
              <AppLink href={srv.href} className="hover:text-[#163A5C] transition-colors">
                {srv.title}
              </AppLink>
            </h4>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {srv.description}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs font-medium text-slate-500">{srv.detailsLine}</span>
            <AppLink
              href={srv.href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Ver detalhes técnicos</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>

        <div className="md:col-span-5 relative min-h-[220px] md:min-h-full bg-[#0F2942]">
          <div
            className="absolute inset-0 flex items-center justify-center text-slate-300/60"
            aria-hidden="true"
          >
            <Compass className="w-7 h-7" />
          </div>
          {media && (
            <img
              src={media.src}
              alt={media.alt}
              referrerPolicy="no-referrer"
              className="relative w-full h-full object-cover"
            />
          )}
        </div>
      </article>
    );
  };

  const renderStandardCard = (srv: BragaServiceItem, indexLabel: string) => {
    const Icon = ICON_MAP[srv.iconKey] || MapPin;
    const media = SERVICE_IMAGES[srv.id];

    return (
      <article
        key={srv.id}
        className="rounded-xl border border-slate-200 bg-white overflow-hidden flex flex-col justify-between transition-colors duration-150 hover:border-slate-300"
      >
        <div>
          {media && (
            <div className="relative aspect-[16/10] bg-slate-100 border-b border-slate-200 overflow-hidden">
              <img
                src={media.src}
                alt={media.alt}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="p-6 space-y-3">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <span className="font-mono font-semibold text-[#B45309] tabular-nums">
                  {indexLabel}
                </span>
                <span aria-hidden="true">·</span>
                <Icon className="w-3.5 h-3.5 text-[#0F2942] shrink-0" />
              </div>
              <span className="text-[11px] font-medium text-slate-500 text-right truncate">
                {srv.whenNeeded}
              </span>
            </div>

            <h4 className="font-display text-lg font-bold text-[#0F2942] leading-snug">
              <AppLink href={srv.href} className="hover:text-[#B45309] transition-colors">
                {srv.title}
              </AppLink>
            </h4>

            <p className="text-sm text-slate-600 leading-relaxed">{srv.description}</p>
          </div>
        </div>

        <div className="px-6 pb-6 pt-3 border-t border-slate-100 space-y-2.5">
          <span className="block text-xs font-medium text-slate-500">{srv.detailsLine}</span>
          <AppLink
            href={srv.href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F2942] hover:text-[#B45309] transition-colors whitespace-nowrap"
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
      className="py-16 lg:py-24 bg-white border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] tracking-wide mb-2.5">
            <span className="font-mono tabular-nums">01.</span>
            <span>Serviços de Topografia em Braga</span>
          </div>
          <h2
            id="servicos-heading"
            className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0F2942] tracking-tight text-balance"
          >
            Medições de terreno, plantas para licenciamento e apoio a obra em Braga
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Trabalhamos tanto para proprietários particulares que precisam de medir, dividir ou legalizar uma parcela como para gabinetes de arquitetura e empresas de construção civil no concelho de Braga.
          </p>
        </div>

        <div className="space-y-14">
          <div>
            <h3 className="font-display text-sm font-bold text-[#0F2942] pb-3 mb-6 border-b border-slate-200">
              Projetos de Arquitetura, Licenciamento Camarário e Apoio a Obra
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {obraGroup.map((srv, idx) => {
                const indexLabel = String(idx + 1).padStart(2, '0');
                return idx === 0
                  ? renderLeadObraCard(srv, indexLabel)
                  : renderStandardCard(srv, indexLabel);
              })}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-[#0F2942] pb-3 mb-6 border-b border-slate-200">
              Propriedades, Acerto de Áreas (Finanças / BUPi) e Partilhas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {terrenosGroup.map((srv, idx) =>
                renderStandardCard(srv, String(obraGroup.length + idx + 1).padStart(2, '0'))
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
