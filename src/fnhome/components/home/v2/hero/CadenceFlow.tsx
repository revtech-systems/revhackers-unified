import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../../lib/motion';

type Id = 'g' | 'em' | 'ab' | 'wa' | 'li' | 're' | 'ag' | 'ta';

interface N {
    tag: string;
    title: string;
    /** Posição no canvas 1000x340: x, y do canto superior esquerdo. */
    x: number;
    y: number;
}

const W = 140;
const H = 66;

/** Exemplo fictício e ilustrativo de cadência. Sem métricas e sem clientes reais. */
const NODES: Record<Id, N> = {
    g: { tag: 'Gatilho', title: 'Conta-alvo entra no CRM', x: 0, y: 137 },
    em: { tag: 'E-mail', title: 'Mensagem por cargo e setor', x: 172, y: 137 },
    ab: { tag: 'Condição', title: 'Abriu o e-mail?', x: 344, y: 137 },
    wa: { tag: 'WhatsApp', title: 'Mensagem curta', x: 516, y: 32 },
    li: { tag: 'LinkedIn', title: 'Conexão, outro ângulo', x: 516, y: 242 },
    re: { tag: 'Condição', title: 'Respondeu?', x: 688, y: 137 },
    ag: { tag: 'Agenda', title: 'Convite e cadência pausa', x: 860, y: 32 },
    ta: { tag: 'Tarefa', title: 'Ligação para o dono', x: 860, y: 242 },
};

interface Edge {
    a: Id;
    b: Id;
    label?: string;
    lx?: number;
    ly?: number;
}

const EDGES: Edge[] = [
    { a: 'g', b: 'em' },
    { a: 'em', b: 'ab', label: 'aguarda 2 dias' },
    { a: 'ab', b: 'wa', label: 'sim' },
    { a: 'ab', b: 'li', label: 'não' },
    { a: 'wa', b: 're', label: 'aguarda 1 dia' },
    { a: 'li', b: 're', label: 'aguarda 1 dia' },
    { a: 're', b: 'ag', label: 'sim' },
    { a: 're', b: 'ta', label: 'não' },
];

const PATHS: Id[][] = [
    ['g', 'em', 'ab', 'wa', 're', 'ag'],
    ['g', 'em', 'ab', 'li', 're', 'ta'],
];

const out = (id: Id) => ({ x: NODES[id].x + W, y: NODES[id].y + H / 2 });
const inn = (id: Id) => ({ x: NODES[id].x, y: NODES[id].y + H / 2 });

const pathD = (e: Edge) => {
    const s = out(e.a);
    const t = inn(e.b);
    const mx = (s.x + t.x) / 2;
    return `M${s.x},${s.y} C${mx},${s.y} ${mx},${t.y} ${t.x},${t.y}`;
};

const STEP_MS = 1500;
const HOLD_MS = 2800;

const Chip: React.FC<{ text: string; lit: boolean; className?: string; style?: React.CSSProperties }> = ({ text, lit, className = '', style }) => (
    <span
        style={style}
        className={`whitespace-nowrap rounded-full border bg-[#111111] px-2.5 py-0.5 text-[11px] transition-colors duration-300 ${
            lit ? 'border-[#00CC6A] text-[#00CC6A]' : 'border-ink-800 text-ink-500'
        } ${className}`}
    >
        {text}
    </span>
);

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
    const edgeLit = (e: Edge) => idxOf(e.a) !== -1 && idxOf(e.b) !== -1 && idxOf(e.b) === idxOf(e.a) + 1 && idxOf(e.b) <= i;
    const dur = reduce ? 0 : 0.4;

    const card = (id: Id, extra = '') => {
        const n = NODES[id];
        const a = active(id);
        return (
            <motion.div
                initial={false}
                animate={{ opacity: reached(id) ? 1 : 0.32 }}
                transition={{ duration: dur, ease: EASE_PREMIUM }}
                className={`rounded-[6px] border px-3 py-2 transition-colors duration-300 ${a ? 'border-[#00CC6A] bg-[#151515]' : 'border-ink-800 bg-[#111111]'} ${extra}`}
            >
                <p className={`text-xs font-medium ${a ? 'text-[#00CC6A]' : 'text-ink-500'}`}>{n.tag}</p>
                <p className="mt-0.5 text-[13px] font-semibold leading-snug text-white">{n.title}</p>
            </motion.div>
        );
    };

    const wait = (text: string, lit: boolean) => (
        <div className="flex items-center gap-3 pl-6">
            <span className={`h-5 w-px transition-colors duration-300 ${lit ? 'bg-[#00CC6A]' : 'bg-ink-800'}`} />
            <Chip text={text} lit={lit} />
        </div>
    );

    return (
        <div ref={ref} className="overflow-hidden rounded-md border border-ink-800 bg-[#111111]">
            <div className="flex items-center justify-between gap-4 border-b border-ink-800 px-4 py-2.5">
                <span className="truncate text-xs text-ink-300">Entregável: cadência de prospecção instalada no seu CRM</span>
                <span className="hidden text-xs text-ink-300 sm:block">exemplo ilustrativo</span>
            </div>

            {/* Canvas de workflow, desktop */}
            <div className="hidden px-8 py-8 lg:block">
                <div className="relative w-full" style={{ aspectRatio: '1000 / 340' }}>
                    <svg viewBox="0 0 1000 340" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
                        {EDGES.map((e) => (
                            <g key={e.a + e.b}>
                                <path d={pathD(e)} stroke="#2B2B2B" strokeWidth={1.25} />
                                <motion.path
                                    d={pathD(e)}
                                    stroke="#00CC6A"
                                    strokeWidth={1.5}
                                    initial={false}
                                    animate={{ pathLength: edgeLit(e) ? 1 : 0, opacity: edgeLit(e) ? 1 : 0 }}
                                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE_PREMIUM }}
                                />
                            </g>
                        ))}
                    </svg>
                    {EDGES.filter((e) => e.label).map((e) => {
                        const s = out(e.a);
                        const t = inn(e.b);
                        return (
                            <Chip
                                key={'c' + e.a + e.b}
                                text={e.label as string}
                                lit={edgeLit(e)}
                                className="absolute -translate-x-1/2 -translate-y-1/2"
                                style={{ left: `${((s.x + t.x) / 2) / 10}%`, top: `${((s.y + t.y) / 2) / 3.4}%` }}
                            />
                        );
                    })}
                    {(Object.keys(NODES) as Id[]).map((id) => (
                        <div
                            key={id}
                            className="absolute"
                            style={{ left: `${NODES[id].x / 10}%`, top: `${NODES[id].y / 3.4}%`, width: `${W / 10}%`, height: `${H / 3.4}%` }}
                        >
                            {card(id, 'h-full')}
                        </div>
                    ))}
                </div>
            </div>

            {/* Mesma cadência, vertical, mobile e tablet */}
            <div className="flex flex-col px-5 py-6 md:px-8 lg:hidden" aria-hidden="true">
                {card('g')}
                {wait('na hora', edgeLit(EDGES[0]))}
                {card('em')}
                {wait('aguarda 2 dias', edgeLit(EDGES[1]))}
                {card('ab')}
                <div className="grid grid-cols-2 gap-3 pt-3">
                    <div className="flex flex-col gap-2">
                        <Chip text="sim" lit={edgeLit(EDGES[2])} className="self-start" />
                        {card('wa')}
                    </div>
                    <div className="flex flex-col gap-2">
                        <Chip text="não" lit={edgeLit(EDGES[3])} className="self-start" />
                        {card('li')}
                    </div>
                </div>
                <div className="pt-2">{wait('aguarda 1 dia', edgeLit(EDGES[4]) || edgeLit(EDGES[5]))}</div>
                {card('re')}
                <div className="grid grid-cols-2 gap-3 pt-3">
                    <div className="flex flex-col gap-2">
                        <Chip text="sim" lit={edgeLit(EDGES[6])} className="self-start" />
                        {card('ag')}
                    </div>
                    <div className="flex flex-col gap-2">
                        <Chip text="não" lit={edgeLit(EDGES[7])} className="self-start" />
                        {card('ta')}
                    </div>
                </div>
            </div>
        </div>
    );
};
