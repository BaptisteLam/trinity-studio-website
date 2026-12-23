import { createContext, useContext } from 'react';
import type { LeadContext } from '@/lib/programmatic/pageTypes';

/** Contexte de lead de la page courante (solution, secteur, ville…), lu par l'estimateur et le générateur. */
export const PageLeadContext = createContext<LeadContext>({ family: 'unknown' });
export const usePageLead = () => useContext(PageLeadContext);
