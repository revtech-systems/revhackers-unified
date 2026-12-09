import { enicsCase } from './enics';
import { heinekenCase } from './heineken';
import { agenceMrCase } from './agence-mr';
import { toeflCase } from './toefl';
import { emagrecentroCase } from './emagrecentro';
import { placluxCase } from './placlux';
import { fmuVirtualCase } from './fmu-virtual';
import { funnelsCase } from './funnels';
import { cruzeiroSulCase } from './cruzeiro-sul';
import { btDigitalCase } from './bt-digital';
import { tikpagCase } from './tikpag';
import { tegraCase } from './tegra';
import { enoveCase } from './enove';
import { lindoyaCase } from './lindoya';
import { wysionCase } from './wysion';
import { ideeCase } from './idee';
import { anhembiMorumbiCase } from './anhembi-morumbi';
import { bldnCase } from './bldn';
import { innovaSteelCase } from './innova-steel';
import { blueforecastCase } from './blueforecast';

// Type definition for a case study
export interface CaseStudy {
  title: string;
  category: string;
  logo: string;
  whiteLogo?: string;
  coverImage: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: {
    value: string;
    label: string;
  }[];
  quote?: string;
  author?: string;
  role?: string;
  authorImage?: string;
  description?: string;
  preview_description?: string;
  tags?: string[];
  featured?: boolean;
  isWideLogo?: boolean;
  logoScale?: number;
  /** Período da intervenção (ex: "jan-jun/2024"). Exibir só quando preenchido. */
  period?: string;
  /** Fonte da medição (ex: "GA4", "relatório de mídia", "CRM do cliente"). */
  source?: string;
  techStack?: string[];
  /** Metrica principal exibida grande no topo do case (valor + frase com prazo). Sem isso usa a 1a metrica. */
  highlight?: { value: string; label: string };
  /** Eixo de tempo ate o resultado (dado real). */
  timeline?: { days: number; start: string; end: string };
}

// Combine all cases into a single object
const rawCases: Record<string, CaseStudy> = {
  "heineken": heinekenCase,
  "lindoya": lindoyaCase,
  "fmu-virtual": fmuVirtualCase,
  "anhembi-morumbi": anhembiMorumbiCase,
  "cruzeiro-sul": cruzeiroSulCase,
  "emagrecentro": emagrecentroCase,
  "toefl": toeflCase,
  "agence-mr": agenceMrCase,
  "enics": enicsCase,
  "placlux": placluxCase,
  "funnels": funnelsCase,

  "bt-digital": btDigitalCase,
  "tikpag": tikpagCase,
  "enove": enoveCase,
  "wysion": wysionCase,
  "idee": ideeCase,
  "bldn": bldnCase,
  "innova-steel": innovaSteelCase,
  "blueforecast": blueforecastCase
};

/**
 * Pré-produção: resultados numéricos de cases ainda sem prova/liberação do cliente não são exibidos.
 * Remove métricas, lista de resultados, depoimentos e qualquer frase com percentual, múltiplo ou valor em R$.
 * Para voltar a exibir um número, ele precisa de fonte e liberação (campos period/source).
 */
export const rawCasesData = rawCases;
const NUM = /\d+([.,]\d+)?\s?(%|x\b|M\b|mil\b)|R\$|US\$|\bROI\b|\bROAS\b|\d{1,3}(\.\d{3})+|\b\d+\s+(ingressos|visitas|reuni\w+|imobili\w+|bares|cidades|dias|matr\w+)/i;
const clean = (t?: string) => {
  if (!t) return t;
  return t.split('\n\n').map((par) => par.split(/(?<=[.!?])\s+/).filter((x) => !NUM.test(x)).join(' ')).filter(Boolean).join('\n\n');
};
export const casesData: Record<string, CaseStudy> = Object.fromEntries(
  Object.entries(rawCases).map(([k, c]) => [k, {
    ...c,
    metrics: [],
    results: [],
    quote: c.quote && NUM.test(c.quote) ? undefined : c.quote,
    author: c.quote && NUM.test(c.quote) ? undefined : c.author,
    role: c.quote && NUM.test(c.quote) ? undefined : c.role,
    challenge: clean(c.challenge) || '',
    solution: clean(c.solution) || '',
    description: clean(c.description),
    preview_description: clean((c.preview_description || '').replace(/^[^:]+:\s*/, '')) || c.category,
  }])
);

export type CaseStudyKey = keyof typeof casesData;