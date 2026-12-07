import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { BRAND_ICONS } from './hero/brandIcons';

const G = '#00CC6A';

/** Etapas reais da RH. Números do funil: nenhum até haver dado real (campo "a preencher"). */
const STAGES = [
    { k: 'Contas-alvo e cadência', f: 'Contas', n: 'Pipeline limpo e acionável em 14 dias', d: 'Definimos com você a lista de contas e escrevemos a abordagem em e-mail, LinkedIn e WhatsApp. Cada mensagem é preparada por agentes de IA e aprovada por você.' },
    { k: 'Ativação e resposta', f: 'Respostas', n: '3x mais respostas qualificadas em 30 dias', d: 'A IA assume o atendimento inicial por WhatsApp e e-mail, tira dúvidas e identifica quem tem intenção real de compra.' },
    { k: 'Reunião', f: 'Reuniões com decisores', d: 'Leads quentes são agendados direto na agenda do seu time. Curiosos continuam sendo nutridos automaticamente.' },
    { k: 'Fechamento', f: 'Negócios', n: 'R$ 50 mi+ em pipeline gerado, CAC médio 40% menor', d: 'Sua parte: participar das reuniões, negociar e fechar. A RevHackers segue ajustando a operação toda semana.', you: true },
];

const TABS = ['O que entregamos', 'Cadência de automação', 'Jornada até a reunião'];

const DELIVER = [
    { t: 'GTM e ABM', d: 'Lista de contas, mensagens e canais desenhados para os decisores certos.', to: '/servicos' },
    { t: 'CRM e pipeline', d: 'Funil, dados e rastreio organizados dentro do seu CRM.', to: '/servicos/crm' },
    { t: 'Automação e IA', d: 'Agentes de IA cuidam de cadência, resposta e follow-up.', to: '/servicos/automacao' },
    { t: 'Tração e mídia paga', d: 'Mídia conectada ao pipeline, medida até a reunião.', to: '/servicos/tracao' },
];

const FLOW = [
    { c: 'E-mail', d: 'Primeira abordagem à conta', icon: 'gmail' },
    { c: 'LinkedIn', d: 'Conexão e mensagem ao decisor', icon: 'linkedin' },
    { c: 'WhatsApp', d: 'Follow-up com contexto', icon: 'whatsapp' },
    { c: 'Ligação', d: 'Contato direto com quem engajou', icon: null },
] as const;

const Cadence: React.FC = () => {
    const [n, setN] = useState(0);
    useEffect(() => {
        const t = setInterval(() => setN((v) => (v + 1) % (FLOW.length + 2)), 1400);
        return () => clearInterval(t);
    }, []);
    return (
        <div>
            <div className="grid gap-4 md:grid-cols-6 md:gap-0">
                {[...FLOW.map((f) => ({ ...f })), { c: 'Resposta', d: 'IA atende e qualifica', icon: null }, { c: 'Reunião', d: 'Agendada na agenda do seu time', icon: null }].map((f, k) => {
                    const on = k <= n;
                    const last = k === FLOW.length + 1;
                    return (
                        <div key={f.c} className="relative flex items-center gap-4 md:flex-col md:gap-0 md:text-center">
                            {k > 0 && <span className="absolute -top-4 left-[22px] h-4 w-px md:hidden" style={{ background: on ? G : 'rgba(255,255,255,0.15)' }} />}
                            {k < 5 && <span className="absolute left-1/2 top-[22px] hidden h-px w-full md:block" style={{ background: k < n ? G : 'rgba(255,255,255,0.15)', transition: 'background 0.4s' }} />}
                            <span className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300" style={{ borderColor: on ? G : 'rgba(255,255,255,0.2)', background: on ? (last ? G : 'rgba(0,204,106,0.18)') : '#0b0b0b', boxShadow: k === n ? '0 0 0 6px rgba(0,204,106,0.15)' : 'none' }}>
                                {f.icon ? <svg viewBox="0 0 24 24" className="h-5 w-5"><path d={BRAND_ICONS[f.icon as 'gmail'].d} fill={on ? '#fff' : 'rgba(255,255,255,0.5)'} /></svg> : <span className="text-sm font-semibold" style={{ color: last && on ? '#000' : on ? '#fff' : 'rgba(255,255,255,0.5)' }}>{k + 1}</span>}
                            </span>
                            <div className="md:mt-4 md:px-2">
                                <p className={`text-base font-semibold ${on ? 'text-white' : 'text-ink-400'}`}>{f.c}</p>
                                <p className="mt-1 text-sm text-ink-400">{f.d}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            <p className="mt-8 text-sm text-ink-400">Fluxo ilustrativo. Canais, ordem e intervalos são ajustados a cada conta, com a sua aprovação antes de sair.</p>
        </div>
    );
};

/** Bloco escuro com abas: entregas, cadência de automação e jornada (funil animado). */
export const JourneyBlock: React.FC = () => {
    const [tab, setTab] = useState(2);
    const [i, setI] = useState(0);
    useEffect(() => {
        if (tab !== 2) return;
        const t = setInterval(() => setI((v) => (v + 1) % STAGES.length), 3500);
        return () => clearInterval(t);
    }, [tab, i]);
    return (
        <Section tone="light" className="py-0">
            <Container>
                <div className="relative overflow-hidden rounded-3xl bg-[#0b0b0b] px-6 py-12 text-white md:px-14 md:py-16">
                    <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 100% 0%, rgba(0,204,106,0.22) 0%, transparent 65%), radial-gradient(40% 50% at 0% 100%, rgba(0,204,106,0.10) 0%, transparent 70%)' }} />
                    <div className="relative">
                    <Reveal className="max-w-[720px]">
                        <Eyebrow>Como a operação anda</Eyebrow>
                        <Heading level="section" as="h2" className="mt-4 text-inherit">Cuidamos da jornada até a reunião. Você fecha.</Heading>
                    </Reveal>
                    <div role="tablist" className="mt-8 flex gap-2 overflow-x-auto pb-1">
                        {TABS.map((t, k) => (
                            <button key={t} role="tab" aria-selected={k === tab} onClick={() => setTab(k)}
                                className={`shrink-0 rounded-2xl border px-5 py-3 text-base font-semibold transition-colors duration-200 ${k === tab ? 'border-[#00CC6A] bg-white/[0.08] text-white' : 'border-white/10 text-ink-400 hover:text-white'}`}>{t}</button>
                        ))}
                    </div>
                    <div className="mt-8 min-h-[420px]">
                    {tab === 0 && (
                        <ul className="grid gap-x-12 md:grid-cols-2">
                            {DELIVER.map((x) => (
                                <li key={x.t}>
                                    <Link to={x.to} className="group flex items-start justify-between gap-4 border-t border-white/15 py-6 transition-colors hover:text-[#00CC6A]">
                                        <span><span className="block text-xl font-semibold">{x.t}</span><span className="mt-1 block text-base text-ink-300">{x.d}</span></span>
                                        <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-ink-500 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                    {tab === 1 && <div className="pt-4"><Cadence /></div>}
                    {tab === 2 && (
                    <div className="grid gap-10 md:grid-cols-2 md:gap-14">
                        <div className="flex flex-col gap-3">
                            {STAGES.map((s, k) => (
                                <button key={s.k} onClick={() => setI(k)} aria-expanded={k === i}
                                    className={`rounded-xl border px-5 py-4 text-left transition-colors ${k === i ? 'border-white/20 bg-white/[0.06]' : 'border-transparent bg-white/[0.03] hover:bg-white/[0.05]'}`}>
                                    <span className="flex items-center justify-between text-lg font-semibold">
                                        <span>{s.k}{s.you && <span className="ml-2 text-sm font-normal text-ink-400">sua parte</span>}</span>
                                        <span className={k === i ? 'text-[#00CC6A]' : 'text-ink-500'} aria-hidden="true">{k === i ? '−' : '+'}</span>
                                    </span>
                                    {k === i && <span className="mt-2 block text-base leading-relaxed text-ink-300">{s.d}</span>}
                                </button>
                            ))}
                        </div>
                        <div className="flex flex-col items-center" aria-hidden="true">
                            {STAGES.map((s, k) => {
                                const w = 100 - k * 11;
                                const on = k === i;
                                return (
                                    <div key={s.f} className="flex h-[88px] items-center justify-center text-center transition-colors duration-300"
                                        style={{ width: `${w}%`, marginTop: k ? 6 : 0, clipPath: 'polygon(0 0, 100% 0, 94% 100%, 6% 100%)', background: on ? G : 'rgba(255,255,255,0.07)', color: on ? '#000' : '#fff' }}>
                                        <div>
                                            <p className="text-base font-semibold md:text-lg">{s.f}</p>
                                            <p className={`px-4 text-xs ${on ? 'text-black/70' : 'text-ink-400'}`}>{(s as { n?: string }).n || 'a preencher com dado real'}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                    )}
                    </div>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

/* ---------- O que nos diferencia: 4 cards com ilustração escura própria ---------- */

const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="relative h-[208px] overflow-hidden rounded-xl bg-[#0b0b0b] md:h-[208px]" aria-hidden="true">
        <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 85% 0%, rgba(0,204,106,0.38) 0%, rgba(0,204,106,0.08) 45%, transparent 70%), radial-gradient(80% 70% at 0% 100%, rgba(0,204,106,0.18) 0%, transparent 60%)' }} />
        <div className="relative h-full w-full">{children}</div>
    </div>
);

const Orbit: React.FC = () => {
    const ico = ['linkedin', 'whatsapp', 'gmail'] as const;
    const pos = [{ l: '12%', t: '22%' }, { l: '80%', t: '30%' }, { l: '46%', t: '82%' }];
    return (
        <Dark>
            <div className="absolute left-1/2 top-1/2 h-[170px] w-[170px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink-700" />
            <div className="absolute left-1/2 top-1/2 h-[290px] w-[290px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink-800" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-ink-700 px-4 py-2 text-sm text-white">Conta-alvo</div>
            {ico.map((n, k) => (
                <div key={n} className="absolute flex h-9 w-9 items-center justify-center rounded-full border border-ink-700 bg-[#0b0b0b]" style={{ left: pos[k].l, top: pos[k].t }}>
                    <svg viewBox="0 0 24 24" className="h-4 w-4"><path d={BRAND_ICONS[n].d} fill="rgba(255,255,255,0.75)" /></svg>
                </div>
            ))}
        </Dark>
    );
};

const Roles: React.FC = () => (
    <Dark>
        <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(#555 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
        {[['Agente de contas', '8%', '16%'], ['Agente de abordagem', '40%', '40%'], ['Agente de atendimento', '10%', '66%'], ['CRM e dados', '58%', '78%']].map(([t, l, tp]) => (
            <span key={t} className="absolute flex items-center gap-1.5 rounded-full border border-ink-700 bg-[#0b0b0b] px-3 py-1 text-xs text-white" style={{ left: l, top: tp }}>
                <span className="h-1.5 w-1.5 rounded-full bg-[#00CC6A]" />{t}
            </span>
        ))}
    </Dark>
);

const Agenda: React.FC = () => (
    <Dark>
        <div className="absolute inset-x-6 top-5">
            <p className="mb-3 text-xs text-ink-400">Agenda do seu time (ilustração)</p>
            {[['10:00', 'Reunião com decisor', true], ['11:30', 'Reunião com decisor', false], ['15:00', 'Reunião com decisor', false]].map(([h, t, on]) => (
                <div key={h as string} className="mb-2 flex items-center gap-3 border-b border-ink-800 pb-2 text-sm text-white">
                    <span className="w-12 text-ink-400">{h}</span>
                    <span className="flex-1">{t}</span>
                    <span className={`h-2 w-2 rounded-full ${on ? 'bg-[#00CC6A]' : 'bg-ink-700'}`} />
                </div>
            ))}
        </div>
    </Dark>
);

const Approval: React.FC = () => (
    <Dark>
        <div className="absolute inset-x-6 top-6 space-y-3">
            {['Preparada por agente de IA', 'Aprovada por você antes de sair'].map((t) => (
                <div key={t} className="flex items-center gap-3 border-b border-ink-800 pb-3 text-sm text-white">
                    <svg viewBox="0 0 20 20" className="h-4 w-4"><path d="M4 10.5l4 4 8-9" fill="none" stroke={G} strokeWidth="2" /></svg>{t}
                </div>
            ))}
        </div>
    </Dark>
);

const DIFFS = [
    { art: <Orbit />, t: 'Estratégia desenhada para cada conta', d: 'A abordagem nasce da sua lista de contas e dos canais onde seus decisores respondem, não de um modelo pronto.' },
    { art: <Roles />, t: 'Agentes de IA por função na sua operação', d: 'Contas, abordagem, atendimento e CRM e dados trabalhando juntos na mesma operação, com o fundador no comando.' },
    { art: <Agenda />, t: 'Reuniões direto na agenda do seu time', d: 'Leads quentes são agendados. Seu time entra só nas conversas com intenção real de compra.' },
    { art: <Approval />, t: 'Você aprova antes de sair', d: 'Cada mensagem é preparada por agentes de IA e aprovada por você antes de sair.' },
];

const HEIGHTS = ['md:min-h-[430px]', 'md:min-h-[430px]', 'md:min-h-[400px]', 'md:min-h-[430px]'];

export const DifferenceCards: React.FC = () => (
    <Section tone="dark" className="relative overflow-clip">
        <div className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,204,106,0.22) 0%, rgba(0,204,106,0.05) 55%, transparent 70%)' }} />
        <Container>
            <div className="relative grid gap-10 md:grid-cols-[5fr_6fr] md:gap-16">
                <div className="md:sticky md:top-28 md:self-start">
                  <Reveal>
                    <Heading level="section" as="h2" className="text-inherit">O que nos diferencia.</Heading>
                    <p className="mt-5 max-w-[460px] text-lg leading-relaxed text-ink-300">
                        A RevHackers implementa dentro do seu CRM em vez de entregar relatório. É isso que muda o resultado:
                    </p>
                    <Link to="/booking" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#00CC6A] px-6 py-3 text-base font-semibold text-black transition-opacity duration-200 hover:opacity-90">
                        Agendar diagnóstico <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                    </Link>
                  </Reveal>
                </div>
                <div className="flex flex-col gap-5">
                    {DIFFS.map((x, i) => (
                        <div key={x.t} className={`flex flex-col rounded-3xl border border-white/10 bg-[#111] p-3 ${HEIGHTS[i]}`}>
                            {x.art}
                            <div className="px-4 pb-5 pt-6">
                                <h3 className="text-2xl font-semibold text-white">{x.t}</h3>
                                <p className="mt-2 text-base leading-relaxed text-ink-300">{x.d}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Container>
    </Section>
);
