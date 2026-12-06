import React from 'react';
import { MapPin } from 'lucide-react';
import { BRAGA_PARISH_ZONES, BRAGA_WORKFLOW_STEPS } from '../data/bragaContent.ts';

export const HowItWorks: React.FC = () => {
  return (
    <>
      <section
        id="processo"
        className="py-16 lg:py-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] tracking-wide">
                <span className="font-mono tabular-nums">02.</span>
                <span>Modo de Trabalho</span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight text-balance">
                Do primeiro contacto à entrega das plantas para a Câmara ou Finanças
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Trabalhamos de forma direta e prática, sem intermediários: analisamos a parcela consigo, agendamos a visita ao terreno em Braga e entregamos a documentação técnica pronta a usar.
              </p>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed pt-3 border-t border-slate-200">
                Se pretender, pode acompanhar o topógrafo no dia da medição para indicar no local os marcos antigos, muros e confrontações da propriedade.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {BRAGA_WORKFLOW_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl bg-white border border-slate-200 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="font-mono text-xs font-semibold text-[#B45309] tabular-nums mb-2">
                      Passo {step.number.padStart(2, '0')}
                    </div>
                    <h3 className="font-display text-base font-bold text-[#0F2942] mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section
        id="zonas-braga"
        aria-labelledby="zonas-braga-heading"
        className="py-16 lg:py-20 bg-white border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#B45309] tracking-wide mb-2">
              <span className="font-mono tabular-nums">03.</span>
              <span>Cobertura Local</span>
            </div>
            <h2
              id="zonas-braga-heading"
              className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F2942] tracking-tight text-balance"
            >
              Atuação em todas as freguesias do concelho de Braga
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              Conhecemos a realidade cadastral, urbanística e topográfica das diferentes zonas do município — da malha urbana às encostas e zonas rurais do vale do Cávado.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRAGA_PARISH_ZONES.map((item) => (
              <div
                key={item.zone}
                className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-bold text-[#0F2942]">
                    <MapPin className="w-4 h-4 text-[#B45309] shrink-0" />
                    <span>{item.zone}</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <p className="text-xs font-medium text-slate-700 pt-3 border-t border-slate-200/80 leading-relaxed">
                  {item.parishes.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
