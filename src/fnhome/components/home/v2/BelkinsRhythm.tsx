import { RhWordmark } from '../../ui/RhWordmark';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { FEATURE_GRID } from './FeatureGridV2.data';
import { casesData, rawCasesData } from '../../../../data/cases';

const Placeholder: React.FC<{ label: string; need: string; className?: string }> = ({ label, need, className = '' }) => (
    <div className={`flex flex-col items-center justify-center rounded-lg border border-dashed border-ink-300 px-6 py-10 text-center ${className}`}>
        <p className="text-sm font-semibold text-ink-700">{label}</p>
        <p className="mt-1 max-w-[340px] text-sm text-ink-500">A preencher: {need}</p>
    </div>
);

const SERVICES = [
    { t: 'GTM e ABM', to: '/servicos' },
    { t: 'Tração e mídia paga', to: '/servicos/tracao' },
    { t: 'CRM e pipeline', to: '/servicos/crm' },
    { t: 'Automação e IA', to: '/servicos/automacao' },
    { t: 'Dados e dashboards', to: '/servicos' },
    { t: 'Founder-led growth', to: '/servicos' },
];

/** Operação feita para você: painel preto com gradiente verde, lista de frentes em linhas finas e imagem ambiente (duotone). */
export const ServicesBlock: React.FC = () => (
    <Section tone="light">
        <Container>
            <div className="relative overflow-hidden rounded-3xl bg-black px-6 py-12 text-white md:px-14 md:py-16">
                <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(70% 80% at 100% 0%, rgba(0,204,106,0.30) 0%, rgba(0,204,106,0.06) 45%, transparent 70%), radial-gradient(50% 60% at 0% 100%, rgba(0,204,106,0.14) 0%, transparent 70%)' }} />
                <Reveal className="relative mx-auto max-w-[820px] text-center">
                    <Eyebrow>Operação feita para você</Eyebrow>
                    <Heading level="section" as="h2" className="mt-4 text-inherit">
                        <RhWordmark dark /> dentro da sua operação de ABM, com agentes de IA.
                    </Heading>
                    <p className="mt-4 text-lg text-ink-300">Estratégia, execução e rotina semanal no seu CRM, conduzidas pelo fundador com agentes de IA e com a sua aprovação.</p>
                </Reveal>
                <div className="relative mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
                    <div>
                        <ul>
                            {SERVICES.map((s) => (
                                <li key={s.t}>
                                    <Link to={s.to} className="group flex items-center justify-between border-t border-white/15 py-4 text-lg font-semibold transition-colors hover:text-[#00CC6A]">
                                        {s.t}
                                        <ArrowRight className="h-4 w-4 text-ink-500 transition-transform group-hover:translate-x-1 group-hover:text-[#00CC6A]" strokeWidth={1.75} />
                                    </Link>
                                </li>
                            ))}
                            <li className="border-t border-white/15" />
                        </ul>
                    </div>
                    <figure className="relative min-h-[320px] overflow-hidden rounded-2xl md:min-h-[460px]">
                        <img src="/images/ambient-pexels-8037019.jpg" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover grayscale contrast-125 brightness-110" />
                        <div className="absolute inset-0 mix-blend-multiply" style={{ background: 'linear-gradient(160deg, #00CC6A 0%, #04331c 70%, #000 100%)' }} />
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 55%)' }} />
                        <figcaption className="absolute bottom-3 left-4 right-4 text-[11px] text-white/60">Imagem ilustrativa. Foto: SHVETS production, Pexels.</figcaption>
                    </figure>
                </div>
            </div>
        </Container>
    </Section>
);

/** Grade 3x2 "desafios que você nos confia", com as frentes já publicadas. */
export const ChallengesGrid: React.FC = () => (
    <Section tone="light" className="pt-0">
        <Container>
            <div className="relative overflow-hidden rounded-3xl bg-black px-6 py-12 text-white md:px-14 md:py-16">
                <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 0% 0%, rgba(0,204,106,0.26) 0%, transparent 65%), radial-gradient(40% 50% at 100% 100%, rgba(0,204,106,0.12) 0%, transparent 70%)' }} />
                <Reveal className="relative mx-auto max-w-[760px] text-center">
                    <Heading level="section" as="h2" className="text-inherit">O que você pode nos confiar.</Heading>
                </Reveal>
                <div className="relative mt-10 grid gap-x-12 md:grid-cols-3">
                    {FEATURE_GRID.slice(0, 6).map((f, i) => (
                        <div key={f.id} className="border-t border-white/15 py-7">
                            <p className="text-sm font-semibold text-[#00CC6A]">{String(i + 1).padStart(2, '0')}</p>
                            <h3 className="mt-2 text-xl font-semibold">{f.title}</h3>
                            <p className="mt-2 text-base leading-relaxed text-ink-300">{f.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    </Section>
);

const CASE_KEYS = ['heineken', 'fmu-virtual', 'cruzeiro-sul'];

/** Cases: logo, título e link. Métricas só entram quando a RH liberar cada medição. */
export const CasesRow: React.FC = () => (
    <Section tone="light">
        <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <Heading level="section" as="h2" className="max-w-[640px] text-inherit">Como empresas conduzem ABM com a <RhWordmark />.</Heading>
                <Link to="/cases" className="text-base font-semibold text-ink-900 underline-offset-4 hover:underline">Ver todos os cases</Link>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
                {CASE_KEYS.map((k) => {
                    const c = (casesData as Record<string, { title: string; category: string; logo: string }>)[k];
                    if (!c) return null;
                    return (
                        <Link key={k} to={`/cases/${k}`} className="flex min-h-[260px] flex-col justify-between rounded-lg border border-ink-200 p-7 transition-colors hover:border-[#00CC6A]">
                            <div>
                                <div className="flex h-10 items-center"><img src={c.logo} alt={`Logo ${c.title}`} className="max-h-full max-w-[140px] object-contain" /></div>
                                <p className="mt-6 text-xl font-semibold text-ink-900">{c.title}</p>
                                <p className="mt-1 text-sm text-ink-500">{c.category}</p>
                            </div>
                            <div className="mt-8 flex items-center justify-between border-t border-ink-200 pt-4 text-sm text-ink-500">
                                <span>Métrica: a confirmar com o cliente</span>
                                <span className="flex items-center gap-1 font-semibold text-ink-900">Ler case <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                            </div>
                        </Link>
                    );
                })}
            </div>
        </Container>
    </Section>
);

/** Depoimentos dos clientes, texto literal como já publicado no site atual (revhackers.com.br). O de Daniel Lestinge foi ditado pelo fundador. */
type Depo = { quote: string; author: string; role: string; image?: string };
const ORDER = ['fmu-virtual', 'anhembi-morumbi', 'cruzeiro-sul', 'bldn', 'heineken', 'lindoya', 'emagrecentro', 'toefl', 'agence-mr', 'placlux', 'idee'];
const PHOTOS: Record<string, string> = { 'cruzeiro-sul': '/uploads/oftw/author-cruzeiro-sul.jpg' };
const LESTINGE: Depo = {
    quote: 'Contratei a RevHackers e o Giulliano fez um excelente trabalho. Criou nossa máquina de prospecção com IA e já nos gerou reuniões nos primeiros 30 dias.',
    author: 'Daniel Lestinge',
    role: 'CEO, BlueForecast',
    image: '/uploads/daniel-lestinge.png',
};
const buildDepos = (): Depo[] => {
    const raw = rawCasesData as unknown as Record<string, { quote?: string; author?: string; role?: string; authorImage?: string }>;
    const list: Depo[] = [];
    ORDER.forEach((k) => {
        const c = raw[k];
        if (c && c.quote && c.author) list.push({ quote: c.quote, author: c.author, role: c.role || '', image: PHOTOS[k] || c.authorImage });
    });
    list.push(LESTINGE);
    return list;
};

export const ReviewsPlaceholder: React.FC = () => {
    const depos = React.useMemo(buildDepos, []);
    const track = React.useRef<HTMLDivElement>(null);
    const go = (d: number) => track.current?.scrollBy({ left: d * 380, behavior: 'smooth' });
    return (
        <Section tone="light" className="pt-0">
            <Container>
                <Reveal>
                    <h2 className="mx-auto flex max-w-[760px] flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center font-sans text-[32px] font-semibold leading-tight tracking-tight text-ink-900 md:text-[44px]">
                        <span className="sr-only">O que dizem sobre a RevHackers.</span>
                        <span aria-hidden="true">O que dizem sobre a</span>
                        <img src="/brand/revhackers-wordmark-white.png" alt="" aria-hidden="true" className="h-[0.9em] w-auto brightness-0" />
                    </h2>
                </Reveal>
                <div ref={track} className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {depos.map((d) => (
                        <figure key={d.author} className="flex w-[300px] shrink-0 snap-start flex-col justify-between rounded-3xl border border-ink-200 p-7 md:w-[356px]">
                            <blockquote className="text-base leading-relaxed text-ink-800">“{d.quote}”</blockquote>
                            <figcaption className="mt-6 flex items-center gap-4 border-t border-ink-200 pt-4 text-sm">
                                {d.image ? <img src={d.image} alt={`Foto de ${d.author}`} loading="lazy" className="h-12 w-12 shrink-0 rounded-full object-cover object-top" /> : null}
                                <span><span className="font-semibold text-ink-900">{d.author}</span><br /><span className="text-ink-500">{d.role}</span></span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <div className="mt-6 flex justify-center gap-3">
                    <button type="button" aria-label="Anterior" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-900"><ArrowRight className="h-4 w-4 rotate-180" strokeWidth={1.75} /></button>
                    <button type="button" aria-label="Próximo" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-900"><ArrowRight className="h-4 w-4" strokeWidth={1.75} /></button>
                </div>
            </Container>
        </Section>
    );
};
