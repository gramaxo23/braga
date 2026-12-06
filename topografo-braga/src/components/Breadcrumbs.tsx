import React from 'react';
import { ChevronRight } from 'lucide-react';
import { AppLink } from '../utils/navigation.tsx';

export const Breadcrumbs: React.FC<{ currentLabel: string }> = ({ currentLabel }) => (
  <nav aria-label="Breadcrumb" className="text-xs text-slate-500 flex items-center gap-1.5 mb-3">
    <AppLink href="/" className="hover:text-[#1E3A8A] font-medium transition-colors">
      Início
    </AppLink>
    <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
    <span className="text-slate-700 font-semibold">{currentLabel}</span>
  </nav>
);
