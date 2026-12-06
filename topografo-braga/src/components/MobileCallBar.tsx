import React from 'react';
import { Phone, MessageSquare, Mail } from 'lucide-react';
import { buildTelLink, buildWhatsAppLink } from '../data/bragaContent.ts';

export const MobileCallBar: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/95 backdrop-blur-md border-t border-slate-200 px-3 py-1.5 shadow-[0_-4px_12px_rgba(0,0,0,0.06)]">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        <a
          href={buildTelLink()}
          className="min-h-[42px] flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[#1E3A8A] active:bg-blue-950 text-white font-bold text-xs whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span>Ligar</span>
        </a>

        <a
          href={buildWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-[42px] flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg bg-[#15803D] active:bg-green-900 text-white font-bold text-xs whitespace-nowrap"
        >
          <MessageSquare className="w-3.5 h-3.5 shrink-0" />
          <span>WhatsApp</span>
        </a>

        <a
          href="#formulario-contacto"
          className="min-h-[42px] flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg border border-slate-300 bg-slate-50 active:bg-slate-200 text-slate-800 font-bold text-xs whitespace-nowrap"
        >
          <Mail className="w-3.5 h-3.5 text-[#1E3A8A] shrink-0" />
          <span>E-mail</span>
        </a>
      </div>
    </div>
  );
};
