import { Link } from 'react-router-dom';
import { ArrowRight, Target, Database, Bot, TrendingUp } from 'lucide-react';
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
    { k: 'Contas-alvo e cadência', f: 'Contas', d: 'Definimos com você a lista de contas e escrevemos a abordagem em e-mail, LinkedIn e WhatsApp. Cada mensagem é preparada por agentes de IA e aprovada por você.' },
    { k: 'Ativação e resposta', f: 'Respostas', d: 'A IA assume o atendimento inicial por WhatsApp e e-mail, tira dúvidas e identifica quem tem intenção real de compra.' },
    { k: 'Reunião', f: 'Reuniões com decisores', d: 'Leads quentes são agendados direto na agenda do seu time. Curiosos continuam sendo nutridos automaticamente.' },
    { k: 'Fechamento', f: 'Negócios', d: 'Sua parte: participar das reuniões, negociar e fechar. A RevHackers segue ajustando a operação toda semana.', you: true },
];


const DELIVER = [
    { Icon: Target, t: 'GTM e ABM', d: 'Lista de contas, mensagens e canais desenhados para os decisores certos.', to: '/servicos' },
    { Icon: Database, t: 'CRM e pipeline', d: 'Funil, dados e rastreio organizados dentro do seu CRM.', to: '/servicos/crm' },
    { Icon: Bot, t: 'Automação e IA', d: 'Agentes de IA cuidam de cadência, resposta e follow-up.', to: '/servicos/automacao' },
    { Icon: TrendingUp, t: 'Tração e mídia paga', d: 'Mídia conectada ao pipeline, medida até a reunião.', to: '/servicos/tracao' },
];

const FLOW = [
    { c: 'E-mail', d: 'Primeira abordagem à conta', icon: 'gmail' },
    { c: 'LinkedIn', d: 'Conexão e mensagem ao decisor', icon: 'linkedin' },
    { c: 'WhatsApp', d: 'Follow-up', icon: 'whatsapp' },
    { c: 'Ligação', d: 'Contato direto com quem engajou', icon: null },
] as const;

type FNode = { id: string; x: number; y: number; t: string; d: string; icon?: 'gmail' | 'linkedin' | 'whatsapp'; kind?: 'cond' | 'goal' };
const NW = 150;
const NH = 72;
const NODES: FNode[] = [
    { id: 'email', x: 20, y: 150, t: 'E-mail', d: 'Primeira abordagem', icon: 'gmail' },
    { id: 'espera', x: 206, y: 150, t: 'Espera', d: 'Intervalo por conta' },
    { id: 'li', x: 392, y: 150, t: 'LinkedIn', d: 'Conexão e mensagem', icon: 'linkedin' },
    { id: 'wa', x: 578, y: 150, t: 'WhatsApp', d: 'Follow-up', icon: 'whatsapp' },
    { id: 'cond', x: 764, y: 150, t: 'Respondeu?', d: 'Condição', kind: 'cond' },
    { id: 'ia', x: 950, y: 36, t: 'IA qualifica', d: 'Atendimento inicial' },
    { id: 'lig', x: 950, y: 264, t: 'Ligação', d: 'Contato direto' },
    { id: 'reu', x: 1136, y: 150, t: 'Reunião marcada', d: 'Na agenda do time', kind: 'goal' },
];
const byId = (id: string) => NODES.find((n) => n.id === id)!;
const edge = (a: string, b: string) => {
    const A = byId(a), B = byId(b);
    const x1 = A.x + NW, y1 = A.y + NH / 2, x2 = B.x, y2 = B.y + NH / 2;
    const m = (x1 + x2) / 2;
    return `M${x1} ${y1} C${m} ${y1} ${m} ${y2} ${x2} ${y2}`;
};
const MAIN = ['email>espera', 'espera>li', 'li>wa', 'wa>cond'];
const EDGES = [...MAIN, 'cond>ia', 'cond>lig', 'ia>reu', 'lig>reu'].map((k) => { const [a, b] = k.split('>'); return { k, d: edge(a, b) }; });
const ROUTE_SIM = MAIN.concat(['cond>ia', 'ia>reu']).map((k) => { const [a, b] = k.split('>'); return edge(a, b); }).join(' ');
const ROUTE_NAO = MAIN.concat(['cond>lig', 'lig>reu']).map((k) => { const [a, b] = k.split('>'); return edge(a, b); }).join(' ');


const MNode: React.FC<{ n: FNode; goal?: boolean }> = ({ n, goal }) => (
    <div className="flex items-center gap-3 rounded-2xl border px-4 py-3" style={{ borderColor: goal ? G : 'rgba(255,255,255,0.14)', background: goal ? 'linear-gradient(135deg, rgba(0,204,106,0.3), #111 70%)' : 'linear-gradient(135deg, #0a2a1a, #111 55%)' }}>
        {n.icon ? <svg width="20" height="20" viewBox="0 0 24 24" className="shrink-0"><path d={BRAND_ICONS[n.icon].d} fill="#fff" /></svg> : <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: G }} />}
        <div className="min-w-0"><p className="text-sm font-semibold leading-tight text-white">{n.t}</p><p className="text-xs leading-tight text-white/55">{n.d}</p></div>
    </div>
);
const MLine: React.FC<{ label?: string }> = ({ label }) => (
    <div className="relative mx-auto flex h-6 w-px items-center" style={{ background: 'repeating-linear-gradient(to bottom, #00CC6A 0 4px, transparent 4px 8px)' }}>
        {label && <span className="absolute left-3 text-[11px] font-semibold" style={{ color: G }}>{label}</span>}
    </div>
);
const MobileFlow: React.FC = () => {
    const b = (id: string) => byId(id);
    return (
        <div className="rounded-3xl border border-white/10 bg-black/40 p-4 md:hidden">
            {['email', 'espera', 'li', 'wa', 'cond'].map((id, k) => (
                <React.Fragment key={id}>{k > 0 && <MLine />}<MNode n={b(id)} /></React.Fragment>
            ))}
            <div className="mx-auto h-4 w-px" style={{ background: G }} />
            <div className="grid grid-cols-2 gap-3 border-t pt-0" style={{ borderColor: G }}>
                <div className="relative pt-4"><span className="absolute left-1/2 top-0 h-4 w-px" style={{ background: G }} /><p className="mb-1 text-center text-[11px] font-semibold" style={{ color: G }}>Sim</p><MNode n={b('ia')} /></div>
                <div className="relative pt-4"><span className="absolute left-1/2 top-0 h-4 w-px" style={{ background: G }} /><p className="mb-1 text-center text-[11px] font-semibold" style={{ color: G }}>Não</p><MNode n={b('lig')} /></div>
            </div>
            <MLine />
            <MNode n={b('reu')} goal />
        </div>
    );
};
const Cadence: React.FC = () => {
    const [reduce, setReduce] = useState(false);
    useEffect(() => { setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
    return (
        <div>
            <MobileFlow />
            <div className="hidden overflow-x-auto rounded-3xl border border-white/10 bg-black/40 [scrollbar-width:thin] md:block" data-flow-scroll>
                <svg viewBox="0 0 1306 360" className="block h-auto w-[1000px] min-w-[1000px] md:w-full md:min-w-0" role="img" aria-label="Fluxo ilustrativo de automação: e-mail, espera, LinkedIn, WhatsApp, condição Respondeu?, com ramificação para IA qualifica ou ligação, até reunião agendada">
                    <defs>
                        <pattern id="fgrid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="1.5" r="1" fill="rgba(255,255,255,0.07)" /></pattern>
                        <linearGradient id="fnode" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#0a2a1a" /><stop offset="55%" stopColor="#111111" /></linearGradient>
                        <linearGradient id="fgoal" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#00CC6A" stopOpacity="0.35" /><stop offset="70%" stopColor="#111111" /></linearGradient>
                    </defs>
                    <style>{`@keyframes fdash{to{stroke-dashoffset:-40}} .fline{stroke-dasharray:8 12;animation:fdash 1.6s linear infinite} @media (prefers-reduced-motion: reduce){.fline{animation:none}}`}</style>
                    <rect width="1306" height="360" fill="url(#fgrid)" />
                    {EDGES.map((e) => (
                        <g key={e.k}>
                            <path d={e.d} fill="none" stroke="rgba(255,255,255,0.16)" strokeWidth="1.5" />
                            <path d={e.d} fill="none" stroke={G} strokeWidth="1.5" className="fline" strokeLinecap="round" opacity="0.85" />
                        </g>
                    ))}
                    {NODES.map((n) => (
                        <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
                            <rect width={NW} height={NH} rx="16" fill={n.kind === 'goal' ? 'url(#fgoal)' : 'url(#fnode)'} stroke={n.kind === 'goal' ? G : 'rgba(255,255,255,0.14)'} strokeWidth="1" />
                            {n.icon ? <svg x="14" y="14" width="20" height="20" viewBox="0 0 24 24"><path d={BRAND_ICONS[n.icon].d} fill="#fff" /></svg> : <circle cx="24" cy="24" r="4" fill={G} />}
                            <text x="44" y="29" fill="#fff" fontSize={n.kind === 'goal' ? 12 : 14} fontWeight="600" fontFamily="inherit">{n.t}</text>
                            <text x="14" y="54" fill="rgba(255,255,255,0.55)" fontSize="12" fontFamily="inherit">{n.d}</text>
                            <circle cx="0" cy={NH / 2} r="3.5" fill="#111" stroke={G} />
                            {n.id !== 'reu' && n.id !== 'cond' && <circle cx={NW} cy={NH / 2} r="3.5" fill="#111" stroke={G} />}
                        </g>
                    ))}
                    <g fontSize="12" fontWeight="600" fill={G} fontFamily="inherit">
                        <text x="918" y="132" textAnchor="end">Sim</text>
                        <text x="918" y="258" textAnchor="end">Não</text>
                    </g>
                    {!reduce && (
                        <>
                            <circle r="6" fill={G}><animateMotion dur="9s" repeatCount="indefinite" path={ROUTE_SIM} keyPoints="0;1" keyTimes="0;1" calcMode="linear" /></circle>
                            <circle r="6" fill={G} opacity="0.7"><animateMotion dur="9s" begin="4.5s" repeatCount="indefinite" path={ROUTE_NAO} keyPoints="0;1" keyTimes="0;1" calcMode="linear" /></circle>
                        </>
                    )}
                </svg>
            </div>
            <p className="mt-6 text-sm text-ink-400">Fluxo ilustrativo. Canais, ordem e intervalos são ajustados a cada conta, com a sua aprovação antes de sair.</p>
        </div>
    );
};

/** Três seções separadas, com fundos e ritmos diferentes: entregas (claro, linhas finas), cadência (preto, fluxo), jornada (cinza claro, funil). */
export const JourneyBlock: React.FC<{ afterCadence?: React.ReactNode }> = ({ afterCadence }) => {
    const [i, setI] = useState(0);
    const jref = useRef<HTMLElement>(null);
    useEffect(() => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const desk = window.matchMedia('(min-width: 768px)');
        const onScroll = () => {
            if (!desk.matches || !jref.current) return;
            const r = jref.current.getBoundingClientRect();
            const span = r.height - window.innerHeight;
            if (span <= 0) return;
            const pr = Math.min(0.999, Math.max(0, -r.top / span));
            setI(Math.floor(pr * STAGES.length));
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();
        const t = reduce ? undefined : setInterval(() => { if (!desk.matches) setI((v) => (v + 1) % STAGES.length); }, 3500);
        return () => { window.removeEventListener('scroll', onScroll); if (t) clearInterval(t); };
    }, []);
    return (
        <>
            <section className="relative overflow-clip bg-black py-16 text-white md:py-24">
                <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 45% at 50% 35%, rgba(0,204,106,0.12) 0%, transparent 70%)' }} />
                <Container>
                    <Reveal className="relative mx-auto max-w-[760px] text-center">
                        <Eyebrow>Cadência de automação</Eyebrow>
                        <Heading level="section" as="h2" className="text-center text-inherit">Uma cadência que conversa por todos os canais.</Heading>
                    </Reveal>
                    <div className="relative mt-12"><Cadence /></div>
                </Container>
            </section>
            {afterCadence}

            <section className="relative overflow-clip bg-[#f6f6f2] py-16 md:py-24">
                <div className="pointer-events-none absolute inset-0" style={{ backgroundImage: 'radial-gradient(rgba(0,0,0,0.11) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                <div className="pointer-events-none absolute -left-40 top-1/3 h-[520px] w-[520px] rounded-full" style={{ background: 'radial-gradient(circle, rgba(0,204,106,0.14) 0%, transparent 65%)' }} />
                <Container>
                    <div className="relative grid gap-10 md:grid-cols-[5fr_7fr] md:gap-20">
                        <div className="md:sticky md:top-[88px] md:flex md:h-[calc(100vh-88px)] md:items-center md:self-start">
                            <Reveal>
                                <Heading level="section" as="h2" className="text-center text-inherit">Cuidamos da jornada até a reunião. Você fecha.</Heading>
                                <p className="mx-auto mt-6 max-w-[440px] text-center text-lg leading-relaxed text-ink-500">Quatro frentes conectadas, da lista de contas à agenda do seu time.</p>
                                <div className="mx-auto mt-8 h-px w-16" style={{ background: G }} />
                            </Reveal>
                        </div>
                        <ul className="space-y-5 md:space-y-[14vh] md:py-[12vh]">
                            {DELIVER.map((x, k) => (
                                <li key={x.t}>
                                    <Link to={x.to} className="group relative block overflow-hidden rounded-3xl border border-black/[0.07] bg-white p-7 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_18px_40px_-18px_rgba(0,0,0,0.18)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_28px_56px_-20px_rgba(0,0,0,0.28)] md:p-9">
                                        <span aria-hidden="true" className="pointer-events-none absolute right-7 top-5 select-none text-[72px] font-semibold leading-none tracking-tighter text-black/[0.07]">{k + 1}</span>
                                        <span className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0b0b0b]" style={{ boxShadow: '0 10px 24px -10px rgba(0,204,106,0.55)' }}>
                                            <x.Icon className="h-6 w-6" strokeWidth={1.6} color={G} aria-hidden="true" />
                                        </span>
                                        <span className="relative mt-6 block text-2xl font-semibold tracking-tight text-ink-900 md:text-3xl">{x.t}</span>
                                        <span className="relative mt-3 block max-w-[520px] text-base leading-relaxed text-ink-500">{x.d}</span>
                                        <span className="relative mt-6 flex items-center justify-between border-t border-black/[0.08] pt-4 text-sm font-semibold text-ink-900">
                                            <span>Ver serviço</span>
                                            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.75} />
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </Container>
            </section>

            <section ref={jref} className="bg-[#f3f3f0] py-16 md:h-[340vh] md:py-0">
                <div className="md:sticky md:top-[88px] md:flex md:h-[calc(100vh-88px)] md:items-center">
                <Container>
                    <Reveal className="mx-auto max-w-[760px] text-center">
                        <Eyebrow>Jornada até a reunião</Eyebrow>
                        <Heading level="section" as="h2" className="text-center text-inherit">Do primeiro contato à reunião com o decisor.</Heading>
                    </Reveal>
                    <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
                        <div className="flex flex-col gap-3">
                            {STAGES.map((s, k) => (
                                <button key={s.k} onClick={() => setI(k)} onMouseEnter={() => setI(k)} aria-expanded={k === i}
                                    className={`rounded-2xl border px-5 py-5 md:py-6 text-left transition-colors ${k === i ? 'border-ink-300 bg-white' : 'border-transparent bg-white/60 hover:bg-white'}`}>
                                    <span className="flex items-center justify-between text-lg font-semibold text-ink-900">
                                        <span>{s.k}{s.you && <span className="ml-2 text-sm font-normal text-ink-500">sua parte</span>}</span>
                                        <span className={k === i ? 'text-[#00A858]' : 'text-ink-400'} aria-hidden="true">{k === i ? '−' : '+'}</span>
                                    </span>
                                    {k === i && <span className="mt-2 block text-base leading-relaxed text-ink-600">{s.d}</span>}
                                </button>
                            ))}
                        </div>
                        <div className="flex flex-col items-center" aria-hidden="true">
                            {STAGES.map((s, k) => {
                                const w = 100 - k * 11;
                                const on = k === i;
                                return (
                                    <div key={s.f} className="flex h-[88px] items-center justify-center text-center transition-colors duration-300 md:h-[112px]"
                                        style={{ width: `${w}%`, marginTop: k ? 6 : 0, clipPath: 'polygon(0 0, 100% 0, 94% 100%, 6% 100%)', background: on ? G : '#0b0b0b', color: on ? '#000' : '#fff' }}>
                                        <div>
                                            <p className="text-base font-semibold md:text-xl">{s.f}</p>
                                            {(s as { n?: string }).n && <p className={`px-4 text-xs ${on ? 'text-black/70' : 'text-white/60'}`}>{(s as { n?: string }).n}</p>}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </Container>
                </div>
            </section>
        </>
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
            <div className="absolute left-1/2 top-1/2 aspect-square w-[min(290px,94%)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-ink-800" />
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-medium text-white">Conta-alvo</div>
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
                <div className="md:sticky md:top-[88px] md:flex md:h-[calc(100vh-88px)] md:items-center md:self-start">
                  <Reveal>
                    <Heading level="section" as="h2" className="text-center text-inherit">O que nos diferencia.</Heading>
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
