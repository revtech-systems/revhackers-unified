import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../../lib/motion';

type Id = 'g' | 'em' | 'ab' | 'wa' | 're' | 'ag' | 'li' | 'ta';
type Mark = 'mail' | 'wa' | 'in' | null;

interface N {
    tag: string;
    title: string;
    mark: Mark;
    /** Posição no canvas 1000x300 (canto superior esquerdo). */
    x: number;
    y: number;
    foot: string;
}

const W = 125;
const H = 112;
const A = 20;
const B = 188;

/** Exemplo fictício e ilustrativo de cadência. Sem métricas e sem clientes reais. */
const NODES: Record<Id, N> = {
    g: { tag: 'Gatilho', title: 'Conta-alvo entra no CRM', mark: null, x: 0, y: A, foot: 'Lista aprovada por você' },
    em: { tag: 'E-mail', title: 'Mensagem por cargo', mark: 'mail', x: 175, y: A, foot: 'Escrito pelo time RH' },
    ab: { tag: 'Condição', title: 'Abriu o e-mail?', mark: null, x: 350, y: A, foot: 'Regra desenhada com você' },
    wa: { tag: 'WhatsApp', title: 'Mensagem curta', mark: 'wa', x: 525, y: A, foot: 'Revisado por especialista' },
    re: { tag: 'Condição', title: 'Respondeu?', mark: null, x: 700, y: A, foot: 'A cadência pausa sozinha' },
    ag: { tag: 'Agenda', title: 'Convite na agenda', mark: null, x: 875, y: A, foot: 'Reunião com o seu time' },
    li: { tag: 'LinkedIn', title: 'Outro ângulo', mark: 'in', x: 525, y: B, foot: 'Escrito pelo time RH' },
    ta: { tag: 'Tarefa', title: 'Ligar para o dono', mark: null, x: 700, y: B, foot: 'Lembrete para o seu time' },
};

interface Edge {
    a: Id;
    b: Id;
    d: string;
    /** Chip de espera sobre a linha. */
    wait?: string;
    /** Rótulo sim ou não ao lado da linha. */
    label?: { text: string; x: number; y: number };
}

const mid = (id: Id) => NODES[id].y + H / 2;
const right = (id: Id) => NODES[id].x + W;
const straight = (a: Id, b: Id) => `M${right(a)},${mid(a)} H${NODES[b].x}`;

const EDGES: Edge[] = [
    { a: 'g', b: 'em', d: straight('g', 'em') },
    { a: 'em', b: 'ab', d: straight('em', 'ab'), wait: '2 dias' },
    { a: 'ab', b: 'wa', d: straight('ab', 'wa'), label: { text: 'sim', x: 489, y: mid('ab') - 14 } },
    { a: 'wa', b: 're', d: straight('wa', 're'), wait: '1 dia' },
    { a: 're', b: 'ag', d: straight('re', 'ag'), label: { text: 'sim', x: 839, y: mid('re') - 14 } },
    {
        a: 'ab',
        b: 'li',
        d: `M${NODES.ab.x + W / 2},${NODES.ab.y + H} V${mid('li') - 12} Q${NODES.ab.x + W / 2},${mid('li')} ${NODES.ab.x + W / 2 + 12},${mid('li')} H${NODES.li.x}`,
        label: { text: 'não', x: NODES.ab.x + W / 2 + 14, y: 165 },
    },
    { a: 'li', b: 'ta', d: straight('li', 'ta'), wait: '1 dia' },
];

const PATHS: Id[][] = [
    ['g', 'em', 'ab', 'wa', 're', 'ag'],
    ['g', 'em', 'ab', 'li', 'ta'],
];

const STEP_MS = 1500;
const HOLD_MS = 2800;
const LIT = '#00853F';

const MarkIcon: React.FC<{ mark: Mark; color: string }> = ({ mark, color }) => {
    if (mark === 'mail')
        return (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke={color} strokeWidth={1.4} aria-hidden="true">
                <rect x="1.5" y="3.5" width="13" height="9" rx="1.5" />
                <path d="M2 4.5l6 4.5 6-4.5" />
            </svg>
        );
    if (mark === 'wa')
        return (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke={color} strokeWidth={1.4} aria-hidden="true">
                <path d="M8 1.8a6.2 6.2 0 0 0-5.3 9.4L1.8 14.2l3.1-.8A6.2 6.2 0 1 0 8 1.8z" />
                <path d="M5.8 5.6c.2 2.2 2.4 4.3 4.6 4.5l.9-1-1.5-.9-.7.6c-.8-.3-1.6-1.1-1.9-1.9l.6-.7-.9-1.5z" />
            </svg>
        );
    if (mark === 'in')
        return (
            <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke={color} strokeWidth={1.4} aria-hidden="true">
                <rect x="1.5" y="1.5" width="13" height="13" rx="2" />
                <path d="M5 7v4.5M5 4.8v.1M8 11.5V7m0 2c0-1.2.8-2 1.9-2s1.600.7 1.600 2v2.5" />
            </svg>
        );
    return null;
};

export const CadenceFlow: React.FC = () => {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.3 });
    const [run, setRun] = useState(0);
    const [i, setI] = useState(reduce ? PATHS[0].length - 1 : 0);

    useEffect(() => {
        if (reduce || !inView) return;
        const last = i === PATHS[run].length - 1;
        const t = window.setTimeout(
            () => {
                if (last) {
                    setRun((r) => (r + 1) % PATHS.length);
                    setI(0);
                } else setI(i + 1);
            },
            last ? HOLD_MS : STEP_MS,
        );
        return () => window.clearTimeout(t);
    }, [i, run, inView, reduce]);

    const path = PATHS[run];
    const idxOf = (id: Id) => path.indexOf(id);
    const reached = (id: Id) => idxOf(id) !== -1 && idxOf(id) <= i;
    const active = (id: Id) => idxOf(id) === i;
    const edgeLit = (e: Edge) => idxOf(e.a) !== -1 && idxOf(e.b) === idxOf(e.a) + 1 && idxOf(e.b) <= i;
    const edgeOf = (a: Id, b: Id) => EDGES.find((e) => e.a === a && e.b === b) as Edge;
    const dur = reduce ? 0 : 0.4;

    const card = (id: Id, extra = '', compact = false) => {
        const n = NODES[id];
        const a = active(id);
        const color = a ? LIT : '#737373';
        return (
            <motion.div
                initial={false}
                animate={{ opacity: reached(id) ? 1 : 0.78 }}
                transition={{ duration: dur, ease: EASE_PREMIUM }}
                className={`rounded-[6px] border transition-colors duration-300 ${
                    compact ? 'px-3 py-2' : 'px-3 py-2.5 xl:px-4 xl:py-3'
                } ${a ? 'border-[#00853F] bg-[#F4FAF6]' : reached(id) ? 'border-[#A3A3A3] bg-white' : 'border-[#E5E5E5] bg-white'} ${extra}`}
            >
                <p className="flex items-center gap-1.5 text-xs font-medium xl:text-[13px]" style={{ color }}>
                    <MarkIcon mark={n.mark} color={color} />
                    {n.tag}
                </p>
                <p className={`mt-1 font-semibold leading-snug ${reached(id) ? 'text-ink-900' : 'text-ink-600'} ${compact ? 'text-[14px]' : 'text-[13px] xl:text-[16px]'}`}>
                    {n.title}
                </p>
                <p className={`mt-2 border-t border-ink-200 pt-1.5 leading-snug text-ink-500 ${compact ? 'text-[12px]' : 'text-[12px] xl:text-[13px]'}`}>{n.foot}</p>
            </motion.div>
        );
    };

    const chipCls = (lit: boolean) =>
        `whitespace-nowrap rounded-full border bg-white px-2.5 py-0.5 text-[12px] transition-colors duration-300 ${
            lit ? 'border-[#00853F] text-[#00853F]' : 'border-[#D4D4D4] text-ink-600'
        }`;

    const link = (text: string, lit: boolean) => (
        <div className="flex items-center gap-2 py-1 pl-5">
            <span className={`h-3 w-px transition-colors duration-300 ${lit ? 'bg-[#00853F]' : 'bg-[#D4D4D4]'}`} />
            <span className={`text-[12px] ${lit ? 'text-[#00853F]' : 'text-ink-600'}`}>{text}</span>
        </div>
    );

    return (
        <div ref={ref} className="overflow-hidden rounded-md border border-ink-200 bg-white">
            <div className="flex items-center justify-between gap-4 border-b border-ink-200 px-4 py-2.5">
                <span className="truncate text-xs text-ink-600">Entregável: cadência de prospecção no seu CRM</span>
                <span className="hidden text-xs text-ink-600 sm:block">exemplo ilustrativo</span>
            </div>

            {/* Canvas de workflow, desktop */}
            <div className="hidden px-6 py-6 lg:block xl:px-8">
                <div className="relative w-full" style={{ aspectRatio: '1000 / 320' }}>
                    <svg viewBox="0 0 1000 320" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                        {EDGES.map((e) => (
                            <g key={e.a + e.b}>
                                <path d={e.d} stroke="#D4D4D4" strokeWidth={1.5} />
                                <motion.path
                                    d={e.d}
                                    stroke={LIT}
                                    strokeWidth={1.75}
                                    initial={false}
                                    animate={{ pathLength: edgeLit(e) ? 1 : 0, opacity: edgeLit(e) ? 1 : 0 }}
                                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE_PREMIUM }}
                                />
                            </g>
                        ))}
                    </svg>
                    {EDGES.filter((e) => e.wait).map((e) => (
                        <span
                            key={'w' + e.a + e.b}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 ${chipCls(edgeLit(e))}`}
                            style={{ left: `${(right(e.a) + NODES[e.b].x) / 2 / 10}%`, top: `${mid(e.a) / 3.2}%` }}
                        >
                            {e.wait}
                        </span>
                    ))}
                    {EDGES.filter((e) => e.label).map((e) => (
                        <span
                            key={'l' + e.a + e.b}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 text-[12px] font-medium xl:text-[13px] ${edgeLit(e) ? 'text-[#00853F]' : 'text-ink-600'}`}
                            style={{ left: `${(e.label as { x: number }).x / 10}%`, top: `${(e.label as { y: number }).y / 3.2}%` }}
                        >
                            {e.label?.text}
                        </span>
                    ))}
                    {(Object.keys(NODES) as Id[]).map((id) => (
                        <div
                            key={id}
                            className="absolute"
                            style={{ left: `${NODES[id].x / 10}%`, top: `${NODES[id].y / 3.2}%`, width: `${W / 10}%`, height: `${H / 3.2}%` }}
                        >
                            {card(id, 'h-full')}
                        </div>
                    ))}
                </div>
            </div>

            {/* Mesma cadência, compacta, mobile e tablet */}
            <div className="px-4 py-4 md:px-8 md:py-6 lg:hidden" aria-hidden="true">
                {card('g', '', true)}
                {link('na hora', edgeLit(edgeOf('g', 'em')))}
                {card('em', '', true)}
                {link('espera 2 dias', edgeLit(edgeOf('em', 'ab')))}
                {card('ab', '', true)}
                <div className="mt-3 grid grid-cols-2 gap-x-3">
                    <div>
                        <p className={`mb-1.5 text-[12px] font-medium ${edgeLit(edgeOf('ab', 'wa')) ? 'text-[#00853F]' : 'text-ink-600'}`}>sim</p>
                        {card('wa', '', true)}
                        {link('espera 1 dia', edgeLit(edgeOf('wa', 're')))}
                        {card('re', '', true)}
                        {link('sim', edgeLit(edgeOf('re', 'ag')))}
                        {card('ag', '', true)}
                    </div>
                    <div>
                        <p className={`mb-1.5 text-[12px] font-medium ${edgeLit(edgeOf('ab', 'li')) ? 'text-[#00853F]' : 'text-ink-600'}`}>não</p>
                        {card('li', '', true)}
                        {link('espera 1 dia', edgeLit(edgeOf('li', 'ta')))}
                        {card('ta', '', true)}
                    </div>
                </div>
            </div>
        </div>
    );
};
