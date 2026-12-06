import React from 'react';
import {
  BUSINESS_DOMAIN,
  BUSINESS_NAME,
  EMAIL_ADDRESS,
  FULL_ADDRESS,
  PHONE_NUMBER_DISPLAY,
} from '../data/bragaContent.ts';
import { Breadcrumbs } from './Breadcrumbs.tsx';

export const PrivacyPage: React.FC = () => {
  return (
    <section className="py-12 lg:py-16 bg-white border-b border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <Breadcrumbs currentLabel="Política de Privacidade" />
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F2942] tracking-tight text-balance">
          Política de Privacidade e Proteção de Dados
        </h1>

        <div className="space-y-6 text-sm sm:text-base text-slate-600 leading-relaxed">
          <p>
            A presente Política de Privacidade explica como os dados pessoais recolhidos através do site{' '}
            <strong className="text-[#0F2942]">{BUSINESS_NAME}</strong> ({BUSINESS_DOMAIN}, {FULL_ADDRESS}) são tratados em conformidade com o Regulamento Geral sobre a Proteção de Dados (RGPD).
          </p>

          <div className="pt-4 border-t border-slate-100">
            <h2 className="font-display text-lg font-bold text-[#0F2942] mb-1.5">
              1. Dados recolhidos e finalidade
            </h2>
            <p>
              Quando nos envia um pedido de orçamento ou esclarecimento através do formulário de contacto, recolhemos apenas o seu nome, endereço de e-mail, número de telefone (opcional), localização/freguesia do terreno (opcional) e notas do pedido. Estes dados são utilizados exclusivamente para analisar o trabalho topográfico pretendido, elaborar a proposta e responder ao seu contacto.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h2 className="font-display text-lg font-bold text-[#0F2942] mb-1.5">
              2. Partilha e conservação de dados
            </h2>
            <p>
              Não vendemos, cedemos nem partilhamos os seus contactos com terceiros para fins comerciais ou publicitários. As mensagens submetidas pelo formulário são processadas através da infraestrutura segura Netlify Forms e encaminhadas para a nossa caixa de contacto ({EMAIL_ADDRESS}), sendo conservadas apenas pelo período necessário à resposta ou prestação do serviço solicitado.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <h2 className="font-display text-lg font-bold text-[#0F2942] mb-1.5">
              3. Direitos do titular
            </h2>
            <p>
              Pode solicitar a qualquer momento o acesso, retificação ou eliminação dos seus dados pessoais enviando um pedido por e-mail para{' '}
              <a href={`mailto:${EMAIL_ADDRESS}`} className="text-[#0F2942] font-semibold hover:text-[#B45309] underline">
                {EMAIL_ADDRESS}
              </a>{' '}
              ou contactando pelo telefone <span className="font-mono tabular-nums">{PHONE_NUMBER_DISPLAY}</span>.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
