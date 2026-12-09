import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CountUp } from './CountUp';

export interface CaseStoryData {
  title: string;
  category: string;
  logo?: string;
  challenge: string;
  solution: string;
  metrics: { value: string; label: string }[];
  highlight?: { value: string; label: string };
  quote?: string;
  author?: string;
  role?: string;
  authorImage?: string;
  techStack?: string[];
  period?: string;
  logoScale?: number;
  services?: string[];
  /** Eixo de tempo ate o resultado (so com dado real, ex.: dias ate a 1a reuniao). */
  timeline?: { days: number; start: string; end: string };
}

/** Separa "(1) Titulo: texto; (2) ..." em passos. Sem numeracao no texto, devolve null. */
function parseSteps(text: string): { intro: string; steps: { title: string; body: string }[] } | null {
  const parts = text.split(/\(\d+\)\s*/);
  if (parts.length < 3) return null;
  const intro = parts[0].replace(/[:\s]+$/, '').trim();
  const steps = parts.slice(1).map((raw) => {
    const clean = raw.replace(/[;.\s]+$/, '').trim();
    const i = clean.indexOf(':');
    if (i > 0 && i <= 70) return { title: clean.slice(0, i).trim(), body: clean.slice(i + 1).trim() };
    return { title: '', body: clean };
  });
  return { intro, steps };
}

function paragraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean);
}

function firstSentence(text: string): [string, string] {
  const m = text.match(/^(.+?[.!?])\s+([\s\S]*)$/);
  return m ? [m[1], m[2]] : [text, ''];
}

const Kicker = ({ children, light = false }: { children: React.ReactNode; light?: boolean }) => (
  <p className={`text-center text-sm font-medium tracking-wide ${light ? 'text-zinc-500' : 'text-zinc-400'}`}>{children}</p>
);

/** Pagina de case em formato editorial: numero no topo, fatos, desafio, passos em linhas, resultados, citacao e CTA unico. */
export const CaseStory = ({ c }: { c: CaseStoryData }) => {
  const hl = c.highlight ?? c.metrics[0];
  const steps = parseSteps(c.solution);
  const challengeParas = paragraphs(c.challenge);
  const [lead, rest] = firstSentence(challengeParas[0] ?? '');
  const results = c.metrics.filter((m) => m.value && m.label).slice(0, 4);
  const svc = (c.services ?? []).filter((x) => x.toLowerCase() !== c.category.toLowerCase());
  const facts = [
    { k: 'Cliente', v: c.title },
    { k: 'Segmento', v: c.category },
    c.period ? { k: 'Ano', v: c.period } : null,
    svc.length ? { k: 'Frentes', v: svc.slice(0, 3).join(', ') } : null,
  ].filter(Boolean) as { k: string; v: string }[];

  return (
    <div className="bg-black text-white">
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-16 pt-32 md:pb-24 md:pt-44">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 55% at 50% 0%, rgba(0,204,106,0.10), rgba(0,0,0,0) 70%)' }} />
        <div className="relative mx-auto max-w-5xl text-center">
          <Link to="/cases" className="inline-flex items-center gap-2 text-sm text-zinc-500 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Cases
          </Link>
          {hl ? (
            <>
              <p className="mt-14 text-[64px] font-light leading-[0.95] tracking-[-0.04em] text-white md:text-[112px]"><CountUp value={hl.value} /></p>
              <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-snug text-zinc-300 md:text-[28px]">{hl.label}</p>
            </>
          ) : (
            <h1 className="mt-14 text-4xl font-semibold tracking-tight md:text-6xl">{c.title}</h1>
          )}
        </div>
        <dl className={`relative mx-auto mt-16 grid max-w-5xl grid-cols-2 gap-y-8 border-t border-white/15 pt-8 md:mt-24 ${facts.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4'}`}>
          {facts.map((f) => (
            <div key={f.k} className="px-2 text-center">
              <dt className="text-xs text-zinc-500">{f.k}</dt>
              <dd className="mt-2 text-sm text-white md:text-base">{f.v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Desafio */}
      <section className="bg-white px-6 py-24 text-zinc-950 md:py-36">
        {c.logo ? (
          <div className="mx-auto mb-16 flex justify-center md:mb-24">
            <img src={c.logo} alt={`Logo ${c.title}`} className="h-28 w-auto max-w-[280px] object-contain md:h-36 md:max-w-[360px]" style={{ transform: `scale(${c.logoScale ?? 1})` }} />
          </div>
        ) : null}
        <Kicker light>O desafio</Kicker>
        <p className="mx-auto mt-8 max-w-4xl text-center text-[26px] font-light leading-[1.25] tracking-[-0.02em] text-zinc-950 md:text-[44px]">{lead}</p>
        <div className="mx-auto mt-10 max-w-xl text-center">
          {rest ? <p className="text-base leading-[1.75] text-zinc-600 md:text-lg">{rest}</p> : null}
          {challengeParas.slice(1).map((p) => (
            <p key={p} className="mt-4 text-base leading-[1.75] text-zinc-600 md:text-lg">{p}</p>
          ))}
        </div>
      </section>

      {/* O que fizemos */}
      <section className="bg-black px-6 py-24 md:py-36">
        <Kicker>O que fizemos</Kicker>
        {steps ? (
          <>
            <h2 className="mx-auto mt-6 max-w-3xl text-center text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[44px]">
              {steps.intro || `${steps.steps.length} frentes de trabalho`}
            </h2>
            <ol className="mx-auto mt-16 max-w-5xl border-b border-white/15 md:mt-24">
              {steps.steps.map((st, i) => (
                <li key={i} className="grid gap-3 border-t border-white/15 py-8 md:grid-cols-[110px_minmax(0,1fr)_minmax(0,1.3fr)] md:gap-10 md:py-11">
                  <span className="text-5xl font-light leading-none tracking-[-0.03em] text-[#00CC6A] md:text-6xl">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="text-xl font-semibold leading-snug md:text-2xl">{st.title}</h3>
                  <p className="text-base leading-[1.7] text-zinc-400">{st.body}</p>
                </li>
              ))}
            </ol>
          </>
        ) : (
          <div className="mx-auto mt-10 max-w-xl space-y-4 text-center">
            {paragraphs(c.solution).map((p) => (
              <p key={p} className="text-base leading-[1.75] text-zinc-400 md:text-lg">{p}</p>
            ))}
          </div>
        )}
        {c.techStack && c.techStack.length > 0 ? (
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-zinc-500">Ferramentas: {c.techStack.join(', ')}.</p>
        ) : null}
      </section>

      {/* Resultados */}
      {results.length > 0 ? (
        <section className="bg-white px-6 py-24 text-zinc-950 md:py-36">
          <Kicker light>Resultados</Kicker>
          <div className={`mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-y-12 md:mt-20 md:gap-y-0 ${results.length >= 4 ? 'md:grid-cols-4' : results.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
            {results.map((m, i) => (
              <div key={m.label} className={`px-3 text-center ${i > 0 ? 'md:border-l md:border-zinc-200' : ''}`}>
                <p className="text-[38px] font-light leading-none tracking-[-0.04em] md:text-[54px]"><CountUp value={m.value} /></p>
                <p className="mx-auto mt-4 max-w-[180px] text-sm leading-snug text-zinc-500">{m.label}</p>
              </div>
            ))}
          </div>
        </section>
      ) : null}

      {results.length === 0 && c.timeline ? (
        <section className="bg-white px-6 py-24 text-zinc-950 md:py-36">
          <Kicker light>Resultado</Kicker>
          <div className="mx-auto mt-16 max-w-4xl md:mt-24">
            <div className="relative h-px bg-zinc-300">
              <span aria-hidden="true" className="absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-zinc-950" />
              <span aria-hidden="true" className="absolute right-0 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full bg-[#00CC6A] ring-8 ring-[#00CC6A]/15" />
            </div>
            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="text-left">
                <p className="text-[44px] font-light leading-none tracking-[-0.04em] md:text-[72px]">0</p>
                <p className="mt-3 text-sm text-zinc-500 md:text-base">{c.timeline.start}</p>
              </div>
              <div className="text-right">
                <p className="text-[44px] font-light leading-none tracking-[-0.04em] md:text-[72px]"><CountUp value={String(c.timeline.days)} /></p>
                <p className="ml-auto mt-3 max-w-[200px] text-sm text-zinc-500 md:text-base">{c.timeline.end}</p>
              </div>
            </div>
            <p className="mt-2 text-xs text-zinc-400">dias de operação</p>
          </div>
        </section>
      ) : null}

      {/* Citacao + CTA */}
      <section className="relative overflow-hidden bg-black px-6 py-24 md:py-36">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 50% at 50% 100%, rgba(0,204,106,0.10), rgba(0,0,0,0) 70%)' }} />
        <div className="relative mx-auto max-w-5xl text-center">
          {c.quote ? (
            <figure>
              <span aria-hidden="true" className="block text-[96px] font-semibold leading-none text-[#00CC6A] md:text-[140px]">&ldquo;</span>
              <blockquote className="mt-2 text-[26px] font-light leading-[1.3] tracking-[-0.02em] text-white md:text-[54px] md:leading-[1.2]">{c.quote}</blockquote>
              <figcaption className="mt-10 flex items-center justify-center gap-4 text-left">
                {c.authorImage ? <img src={c.authorImage} alt={c.author} className="h-16 w-16 rounded-full object-cover md:h-20 md:w-20" /> : null}
                <span>
                  <span className="block text-base font-semibold text-white">{c.author}</span>
                  <span className="block text-sm text-zinc-400">{c.role}</span>
                </span>
              </figcaption>
            </figure>
          ) : null}
          <div className={c.quote ? 'mt-24 border-t border-white/15 pt-20 md:mt-32 md:pt-28' : ''}>
            <h2 className="text-[30px] font-semibold leading-[1.15] tracking-[-0.02em] md:text-[52px]">Um resultado assim na sua operação.</h2>
            <p className="mx-auto mt-5 max-w-lg text-base text-zinc-400 md:text-lg">Em 30 minutos mostramos onde a receita da sua operação está vazando.</p>
            <Link to="/booking" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[#00CC6A] px-7 py-4 text-base font-semibold text-black transition-colors hover:bg-[#00b35e]">
              Agendar diagnóstico de 30 minutos <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
