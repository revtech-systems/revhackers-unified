import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../../lib/motion';
import { BRAND_ICONS } from './brandIcons';

type Id = 'g' | 'pe' | 'em' | 'ab' | 'wa' | 'ag' | 'li' | 'ta';
type Mark = 'crm' | 'claude' | 'gmail' | 'whatsapp' | 'linkedin' | 'gcal' | null;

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
const H = 130;
const A = 14;
const B = 182;

/** Exemplo fictício e ilustrativo de cadência. Sem métricas e sem clientes reais. */
const NODES: Record<Id, N> = {
    g: { tag: 'CRM', title: 'Lead entra no CRM', mark: 'crm', x: 0, y: A, foot: 'Lista aprovada por você' },
    pe: { tag: 'Pesquisa', title: 'Contexto de cada conta', mark: 'claude', x: 175, y: A, foot: 'Revisado por especialista' },
    em: { tag: 'E-mail', title: 'Mensagem por cargo', mark: 'gmail', x: 350, y: A, foot: 'Escrito pelo time RH' },
    ab: { tag: 'Condição', title: 'Abriu o e-mail?', mark: null, x: 525, y: A, foot: 'Regra desenhada com você' },
    wa: { tag: 'WhatsApp', title: 'Mensagem curta', mark: 'whatsapp', x: 700, y: A, foot: 'Escrito pelo time RH' },
    ag: { tag: 'Google Agenda', title: 'Reunião marcada', mark: 'gcal', x: 875, y: A, foot: 'Respondeu: a cadência pausa' },
    li: { tag: 'LinkedIn', title: 'Outro ângulo', mark: 'linkedin', x: 700, y: B, foot: 'Escrito pelo time RH' },
    ta: { tag: 'Tarefa', title: 'Ligar para o dono', mark: null, x: 875, y: B, foot: 'Lembrete para o seu time' },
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
    { a: 'g', b: 'pe', d: straight('g', 'pe') },
    { a: 'pe', b: 'em', d: straight('pe', 'em') },
    { a: 'em', b: 'ab', d: straight('em', 'ab'), wait: '2 dias' },
    { a: 'ab', b: 'wa', d: straight('ab', 'wa'), label: { text: 'sim', x: 664, y: mid('ab') - 14 } },
    { a: 'wa', b: 'ag', d: straight('wa', 'ag'), label: { text: 'sim', x: 839, y: mid('wa') - 14 } },
    {
        a: 'ab',
        b: 'li',
        d: `M${NODES.ab.x + W / 2},${NODES.ab.y + H} V${mid('li') - 12} Q${NODES.ab.x + W / 2},${mid('li')} ${NODES.ab.x + W / 2 + 12},${mid('li')} H${NODES.li.x}`,
        label: { text: 'não', x: NODES.ab.x + W / 2 + 18, y: 190 },
    },
    { a: 'li', b: 'ta', d: straight('li', 'ta'), wait: '1 dia' },
];

const PATHS: Id[][] = [
    ['g', 'pe', 'em', 'ab', 'wa', 'ag'],
    ['g', 'pe', 'em', 'ab', 'li', 'ta'],
];

const STEP_MS = 1500;
const HOLD_MS = 2800;
const LIT = '#00853F';

const MarkIcon: React.FC<{ mark: Mark; dim: boolean }> = ({ mark, dim }) => {
    if (!mark) return null;
    if (mark === 'crm')
        return (
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke={dim ? '#A3A3A3' : '#171717'} strokeWidth={1.4} aria-hidden="true">
                <circle cx="8" cy="5.5" r="2.5" />
                <path d="M3 13.5c.6-2.6 2.6-3.8 5-3.8s4.4 1.2 5 3.8" />
            </svg>
        );
    const b = BRAND_ICONS[mark];
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path d={b.d} fill={b.color} />
        </svg>
    );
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
                    <MarkIcon mark={n.mark} dim={!reached(id)} />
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
                <span className="truncate text-xs text-ink-600">Entregável: cadência de prospecção, feita pelo time RH</span>
                <span className="hidden text-xs text-ink-600 sm:block">exemplo ilustrativo</span>
            </div>

            {/* Canvas de workflow, desktop */}
            <div className="hidden px-6 py-6 lg:block xl:px-8">
                <div className="relative w-full" style={{ aspectRatio: '1000 / 326' }}>
                    <svg viewBox="0 0 1000 326" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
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
                            style={{ left: `${(right(e.a) + NODES[e.b].x) / 2 / 10}%`, top: `${mid(e.a) / 3.26}%` }}
                        >
                            {e.wait}
                        </span>
                    ))}
                    {EDGES.filter((e) => e.label).map((e) => (
                        <span
                            key={'l' + e.a + e.b}
                            className={`absolute -translate-x-1/2 -translate-y-1/2 text-[12px] font-medium xl:text-[13px] ${edgeLit(e) ? 'text-[#00853F]' : 'text-ink-600'}`}
                            style={{ left: `${(e.label as { x: number }).x / 10}%`, top: `${(e.label as { y: number }).y / 3.26}%` }}
                        >
                            {e.label?.text}
                        </span>
                    ))}
                    <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ left: `${(NODES[path[i]].x + W - 16) / 10}%`, top: `${(NODES[path[i]].y - 12) / 3.26}%` }}
                        transition={{ duration: reduce ? 0 : 0.6, ease: EASE_PREMIUM }}
                        className="absolute z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#00853F] bg-white text-[11px] font-semibold text-[#00853F]"
                    >
                        MC
                    </motion.span>
                    {(Object.keys(NODES) as Id[]).map((id) => (
                        <div
                            key={id}
                            className="absolute"
                            style={{ left: `${NODES[id].x / 10}%`, top: `${NODES[id].y / 3.26}%`, width: `${W / 10}%`, height: `${H / 3.26}%` }}
                        >
                            {card(id, 'h-full')}
                        </div>
                    ))}
                </div>
            </div>

            {/* Mesma cadência, compacta, mobile e tablet */}
            <div className="px-4 py-4 md:px-8 md:py-6 lg:hidden" aria-hidden="true">
                {card('g', '', true)}
                {link('pesquisa', edgeLit(edgeOf('g', 'pe')))}
                {card('pe', '', true)}
                {link('mensagem', edgeLit(edgeOf('pe', 'em')))}
                {card('em', '', true)}
                {link('espera 2 dias', edgeLit(edgeOf('em', 'ab')))}
                {card('ab', '', true)}
                <div className="mt-3 grid grid-cols-2 gap-x-3">
                    <div>
                        <p className={`mb-1.5 text-[12px] font-medium ${edgeLit(edgeOf('ab', 'wa')) ? 'text-[#00853F]' : 'text-ink-600'}`}>sim</p>
                        {card('wa', '', true)}
                                                {link('sim, respondeu', edgeLit(edgeOf('wa', 'ag')))}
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
