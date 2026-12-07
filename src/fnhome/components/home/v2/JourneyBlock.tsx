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
    { k: 'Contas-alvo e cadência', f: 'Contas', n: 'Pipeline limpo e acionável em 14 dias', d: 'Definimos com você a lista de contas e escrevemos a abordagem em e-mail, LinkedIn e WhatsApp. Cada mensagem é revisada por um especialista e aprovada por você.' },
    { k: 'Ativação e resposta', f: 'Respostas', n: '3x mais respostas qualificadas em 30 dias', d: 'A IA assume o atendimento inicial por WhatsApp e e-mail, tira dúvidas e identifica quem tem intenção real de compra.' },
    { k: 'Reunião', f: 'Reuniões com decisores', d: 'Leads quentes são agendados direto na agenda do seu time. Curiosos continuam sendo nutridos automaticamente.' },
    { k: 'Fechamento', f: 'Negócios', n: 'R$ 50 mi+ em pipeline gerado, CAC médio 40% menor', d: 'Sua parte: participar das reuniões, negociar e fechar. A RevHackers segue ajustando a operação toda semana.', you: true },
];

/** Bloco escuro interativo: acordeão de etapas + diagrama que destaca a etapa ativa. */
export const JourneyBlock: React.FC = () => {
    const [i, setI] = useState(0);
    const wrap = useRef<HTMLDivElement>(null);
    // Desktop: o scroll da página avança a etapa (seção "pinada" por sticky). Clique continua funcionando.
    useEffect(() => {
        const on = () => {
            const el = wrap.current;
            if (!el || window.innerWidth < 768) return;
            const r = el.getBoundingClientRect();
            const total = r.height - window.innerHeight;
            if (total <= 0) return;
            const p = Math.min(0.999, Math.max(0, -r.top / total));
            setI(Math.floor(p * STAGES.length));
        };
        window.addEventListener('scroll', on, { passive: true });
        on();
        return () => window.removeEventListener('scroll', on);
    }, []);
    return (
        <Section tone="light" className="py-0">
            <Container>
                <div ref={wrap} className="md:h-[240vh]">
                <div className="md:sticky md:top-20 md:py-6">
                <div className="rounded-3xl bg-[#0b0b0b] px-6 py-12 text-white md:px-14 md:py-16">
                    <Reveal className="max-w-[720px]">
                        <Eyebrow>Como a operação anda</Eyebrow>
                        <Heading level="section" as="h2" className="mt-4 text-inherit">Cuidamos da jornada até a reunião. Você fecha.</Heading>
                    </Reveal>
                    <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-14">
                        <div className="flex flex-col gap-3">
                            {STAGES.map((s, k) => (
                                <button
                                    key={s.k}
                                    onClick={() => setI(k)}
                                    aria-expanded={k === i}
                                    className={`rounded-xl border px-5 py-4 text-left transition-colors ${k === i ? 'border-ink-700 bg-white/[0.06]' : 'border-transparent bg-white/[0.03] hover:bg-white/[0.05]'}`}
                                >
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
                                    <div
                                        key={s.f}
                                        className="flex h-[88px] items-center justify-center text-center transition-colors"
                                        style={{
                                            width: `${w}%`,
                                            marginTop: k ? 6 : 0,
                                            clipPath: 'polygon(0 0, 100% 0, 94% 100%, 6% 100%)',
                                            background: on ? G : 'rgba(255,255,255,0.07)',
                                            color: on ? '#000' : '#fff',
                                        }}
                                    >
                                        <div>
                                            <p className="text-base font-semibold md:text-lg">{s.f}</p>
                                            <p className={`px-4 text-xs ${on ? 'text-black/70' : 'text-ink-400'}`}>{(s as { n?: string }).n || 'a preencher com dado real'}</p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
                </div>
                </div>
            </Container>
        </Section>
    );
};

/* ---------- O que nos diferencia: 4 cards com ilustração escura própria ---------- */

const Dark: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="relative h-[200px] overflow-hidden rounded-xl bg-[#0b0b0b] md:h-[220px]" aria-hidden="true">{children}</div>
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
        {[['Estratégia', '8%', '16%'], ['Pesquisa', '52%', '10%'], ['Redação', '22%', '44%'], ['CRM', '62%', '48%'], ['Automação e IA', '14%', '74%'], ['Mídia', '66%', '76%']].map(([t, l, tp]) => (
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
            {['Escrita pelo time RevHackers', 'Revisada por especialista', 'Aprovada por você'].map((t) => (
                <div key={t} className="flex items-center gap-3 border-b border-ink-800 pb-3 text-sm text-white">
                    <svg viewBox="0 0 20 20" className="h-4 w-4"><path d="M4 10.5l4 4 8-9" fill="none" stroke={G} strokeWidth="2" /></svg>{t}
                </div>
            ))}
        </div>
    </Dark>
);

const DIFFS = [
    { art: <Orbit />, t: 'Estratégia desenhada para cada conta', d: 'A abordagem nasce da sua lista de contas e dos canais onde seus decisores respondem, não de um modelo pronto.' },
    { art: <Roles />, t: 'Especialistas por função no seu projeto', d: 'Estratégia, pesquisa, redação, CRM, automação e mídia trabalhando juntos na mesma operação.' },
    { art: <Agenda />, t: 'Reuniões direto na agenda do seu time', d: 'Leads quentes são agendados. Seu time entra só nas conversas com intenção real de compra.' },
    { art: <Approval />, t: 'Você aprova antes de sair', d: 'Cada mensagem é escrita pelo nosso time, revisada por um especialista e aprovada por você.' },
];

export const DifferenceCards: React.FC = () => (
    <Section tone="light">
        <Container>
            <Reveal className="max-w-[640px]">
                <Heading level="section" as="h2" className="text-inherit">O que nos diferencia.</Heading>
            </Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
                {DIFFS.map((x) => (
                    <div key={x.t} className="rounded-2xl border border-ink-200 p-3">
                        {x.art}
                        <div className="px-3 pb-4 pt-5">
                            <h3 className="text-xl font-semibold text-ink-900">{x.t}</h3>
                            <p className="mt-2 text-base leading-relaxed text-ink-600">{x.d}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Container>
    </Section>
);
