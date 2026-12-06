import React from 'react';
import { ChevronRight } from 'lucide-react';
import { AppLink } from '../utils/navigation.tsx';

export const Breadcrumbs: React.FC<{ currentLabel: string }> = ({ currentLabel }) => (
  <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5 mb-2">
    <AppLink href="/" className="hover:text-[#0F2942] font-medium transition-colors">
      Início
    </AppLink>
    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
    <span className="text-[#0F2942] font-semibold">{currentLabel}</span>
  </nav>
);
