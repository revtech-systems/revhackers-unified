import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { Check } from 'lucide-react';
import { EASE_PREMIUM } from '../../../../lib/motion';
import { BRAND_ICONS } from './brandIcons';

type Id = 'c0' | 'c1' | 'c2' | 'c3' | 'c4' | 'c5' | 'd' | 's0' | 's1' | 's2' | 'n0' | 'n1' | 'n2';
type Logo = 'crm' | 'rh' | 'claude' | 'gmail' | 'whatsapp' | 'linkedin' | 'gcal';

interface N {
    title: string;
    body: string;
    /** Quem do time RH ou do cliente faz o passo. */
    auth: string;
    logo: Logo;
    name: string;
    /** Frase mostrada acima do canvas quando o passo está ativo. */
    desc: string;
}

/** Exemplo fictício e ilustrativo. Pessoa só por iniciais, sem métricas, sem clientes reais. */
const NODES: Record<Id, N> = {
    c0: { title: 'Lead entra no CRM', body: 'Adriana Prado, Horizonte Logística', auth: 'Lista aprovada por você', logo: 'crm', name: 'CRM da sua empresa', desc: 'O time RH monta a lista de contas com você.' },
    c1: { title: 'Pesquisa da conta', body: 'Contratando vendedores. Diretoria comercial.', auth: 'Revisado por especialista', logo: 'claude', name: 'Claude', desc: 'A pesquisa é feita com IA e revisada por uma pessoa.' },
    c2: { title: 'Roteiro por cargo', body: '"Oi, Adriana. Vi que a Horizonte está contratando vendedores."', auth: 'Escrito pelo time RH', logo: 'rh', name: 'Time RH', desc: 'Cada mensagem é escrita para o cargo e o setor.' },
    c3: { title: 'E-mail enviado', body: 'Sai depois da sua aprovação.', auth: 'Enviado pela caixa do seu executivo', logo: 'gmail', name: 'E-mail', desc: 'O e-mail sai em nome de quem vai conversar com ela.' },
    c4: { title: 'Espera de 2 dias', body: 'A cadência aguarda, sem insistir.', auth: 'Ritmo definido com você', logo: 'rh', name: 'Time RH', desc: 'O ritmo respeita o tempo de quem recebe.' },
    c5: { title: 'Convite no LinkedIn', body: '"Oi, Adriana! Vamos nos conectar?"', auth: 'Revisado pelo time RH', logo: 'linkedin', name: 'LinkedIn', desc: 'Outro canal, com outro ângulo.' },
    d: { title: 'Adriana respondeu?', body: 'A resposta define o próximo passo.', auth: '', logo: 'rh', name: 'Time RH', desc: 'Neste exemplo, a resposta define o próximo passo.' },
    s0: { title: 'Conversa no WhatsApp', body: '"Podemos falar por aqui?" "Claro, Adriana!"', auth: 'Escrito pelo time RH', logo: 'whatsapp', name: 'WhatsApp', desc: 'Ela escolheu continuar por aqui.' },
    s1: { title: 'Reunião marcada', body: 'Quinta, 15h, com o seu executivo.', auth: 'Horário do seu time', logo: 'gcal', name: 'Google Agenda', desc: 'O convite cai direto na agenda de quem atende.' },
    s2: { title: 'Cadência pausa', body: 'Ninguém mais escreve para ela.', auth: 'Briefing enviado ao time', logo: 'rh', name: 'Time RH', desc: 'A cadência para sozinha e o time recebe o contexto.' },
    n0: { title: 'Esperar 1 dia', body: 'Sem resposta, o time aguarda.', auth: 'Ritmo definido com você', logo: 'rh', name: 'Time RH', desc: 'Sem resposta, ninguém dispara em cima dela.' },
    n1: { title: 'Tarefa para o dono', body: 'Ligar com o briefing da conta.', auth: 'Lembrete do time RH', logo: 'crm', name: 'CRM da sua empresa', desc: 'Uma pessoa assume a conversa.' },
    n2: { title: 'Novo ângulo', body: 'Outra mensagem, em outro momento.', auth: 'Escrito pelo time RH', logo: 'rh', name: 'Time RH', desc: 'O time escreve a próxima tentativa.' },
};

const ROW1: Id[] = ['c0', 'c1', 'c2', 'c3', 'c4', 'c5'];
const SIM: Id[] = ['s0', 's1', 's2'];
const NAO: Id[] = ['n0', 'n1', 'n2'];
const PATHS: Id[][] = [
    [...ROW1, 'd', ...SIM],
    [...ROW1, 'd', ...NAO],
];

const STEP_MS = 1100;
const HOLD_MS = 2600;
const G = '#00853F';
const LINE = '#D4D4D4';
const CARD_H = 196;
const DEC_H = 84;
const DEC_Y = 238;
const ROW2_Y = 362;
const TOTAL_H = ROW2_Y + CARD_H;

const LogoMark: React.FC<{ logo: Logo }> = ({ logo }) => {
    if (logo === 'rh')
        return (
            <span className="flex h-4 w-4 items-center justify-center rounded-[3px] bg-ink-900 text-[8px] font-bold leading-none text-white">RH</span>
        );
    if (logo === 'crm')
        return (
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="#171717" strokeWidth={1.4} aria-hidden="true">
                <circle cx="8" cy="5.5" r="2.5" />
                <path d="M3 13.5c.6-2.6 2.6-3.8 5-3.8s4.4 1.2 5 3.8" />
            </svg>
        );
    const b = BRAND_ICONS[logo];
    return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
            <path d={b.d} fill={b.color} />
        </svg>
    );
};

const Avatar: React.FC<{ className?: string }> = ({ className = '' }) => (
    <span
        className={`flex items-center justify-center rounded-full border border-[#00853F] bg-white font-semibold text-[#00853F] ${className}`}
        aria-hidden="true"
    >
        AP
    </span>
);

export const CadenceFlow: React.FC = () => {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const boxRef = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.3 });
    const [run, setRun] = useState(0);
    const [i, setI] = useState(reduce ? PATHS[0].length - 1 : 0);
    const [w, setW] = useState(1100);

    useLayoutEffect(() => {
        const el = boxRef.current;
        if (!el) return;
        const ro = new ResizeObserver(() => setW(el.clientWidth || 1100));
        ro.observe(el);
        setW(el.clientWidth || 1100);
        return () => ro.disconnect();
    }, []);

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
    const done = (id: Id) => idxOf(id) !== -1 && idxOf(id) < i;
    const active = (id: Id) => idxOf(id) === i;
    const link = (a: Id, b: Id) => idxOf(a) !== -1 && idxOf(b) === idxOf(a) + 1 && idxOf(b) <= i;
    const cur = path[i];
    const dur = reduce ? 0 : 0.35;

    // Geometria do canvas desktop, em px.
    const gap = Math.max(22, Math.round(w * 0.026));
    const cw = (w - 5 * gap) / 6;
    const colX = (k: number) => k * (cw + gap);
    const pos: Record<Id, { x: number; y: number; w: number; h: number }> = {
        c0: { x: colX(0), y: 0, w: cw, h: CARD_H },
        c1: { x: colX(1), y: 0, w: cw, h: CARD_H },
        c2: { x: colX(2), y: 0, w: cw, h: CARD_H },
        c3: { x: colX(3), y: 0, w: cw, h: CARD_H },
        c4: { x: colX(4), y: 0, w: cw, h: CARD_H },
        c5: { x: colX(5), y: 0, w: cw, h: CARD_H },
        d: { x: w / 2 - cw * 0.55, y: DEC_Y, w: cw * 1.1, h: DEC_H },
        s0: { x: colX(0), y: ROW2_Y, w: cw, h: CARD_H },
        s1: { x: colX(1), y: ROW2_Y, w: cw, h: CARD_H },
        s2: { x: colX(2), y: ROW2_Y, w: cw, h: CARD_H },
        n0: { x: colX(3), y: ROW2_Y, w: cw, h: CARD_H },
        n1: { x: colX(4), y: ROW2_Y, w: cw, h: CARD_H },
        n2: { x: colX(5), y: ROW2_Y, w: cw, h: CARD_H },
    };
    const cx = (id: Id) => pos[id].x + pos[id].w / 2;
    const rightOf = (id: Id) => pos[id].x + pos[id].w;
    const midY = (id: Id) => pos[id].y + pos[id].h / 2;
    const R = 10;

    interface Seg {
        a: Id;
        b: Id;
        d: string;
        pill?: { text: string; x: number; y: number };
    }
    const hArrow = (a: Id, b: Id): Seg => ({ a, b, d: `M${rightOf(a)},${midY(a)} H${pos[b].x - 1}` });
    const segs: Seg[] = [
        hArrow('c0', 'c1'),
        hArrow('c1', 'c2'),
        hArrow('c2', 'c3'),
        hArrow('c3', 'c4'),
        hArrow('c4', 'c5'),
        {
            a: 'c5',
            b: 'd',
            d: `M${cx('c5')},${CARD_H} V${CARD_H + 20 - R} Q${cx('c5')},${CARD_H + 20} ${cx('c5') - R},${CARD_H + 20} H${cx('d') + R} Q${cx('d')},${CARD_H + 20} ${cx('d')},${CARD_H + 20 + R} V${DEC_Y - 1}`,
        },
        {
            a: 'd',
            b: 's0',
            d: `M${pos.d.x},${DEC_Y + DEC_H / 2} H${cx('s0') + R} Q${cx('s0')},${DEC_Y + DEC_H / 2} ${cx('s0')},${DEC_Y + DEC_H / 2 + R} V${ROW2_Y - 1}`,
            pill: { text: 'sim', x: cx('s0'), y: (DEC_Y + DEC_H / 2 + ROW2_Y) / 2 },
        },
        {
            a: 'd',
            b: 'n0',
            d: `M${pos.d.x + pos.d.w},${DEC_Y + DEC_H / 2} H${cx('n0') - R} Q${cx('n0')},${DEC_Y + DEC_H / 2} ${cx('n0')},${DEC_Y + DEC_H / 2 + R} V${ROW2_Y - 1}`,
            pill: { text: 'não', x: cx('n0'), y: (DEC_Y + DEC_H / 2 + ROW2_Y) / 2 },
        },
        hArrow('s0', 's1'),
        hArrow('s1', 's2'),
        hArrow('n0', 'n1'),
        hArrow('n1', 'n2'),
    ];

    const body = (id: Id, compact: boolean) => {
        const n = NODES[id];
        return (
            <>
                <p className={`font-semibold leading-snug text-ink-900 ${compact ? 'text-[14px]' : 'text-[14px] xl:text-[15px]'}`}>{n.title}</p>
                {!compact && <p className="mt-2 rounded-[4px] border border-ink-200 bg-white px-2 py-1.5 text-[12px] leading-snug text-ink-600">{n.body}</p>}
                {n.auth && <p className={`flex items-center gap-1 text-[11.5px] text-[#00853F] ${compact ? 'mt-1' : 'mt-2'}`}>{n.auth}</p>}
                <div className="mt-auto flex items-center gap-2 border-t border-ink-200 pt-2 text-[12px] text-ink-700">
                    <LogoMark logo={n.logo} />
                    <span className="truncate">{n.name}</span>
                </div>
            </>
        );
    };

    const cardCls = (id: Id) =>
        `flex flex-col rounded-[8px] border p-3 pb-2.5 transition-colors duration-300 ${
            active(id) ? 'border-[#00853F] bg-[#F4FAF6]' : reached(id) ? 'border-[#BDBDBD] bg-white' : 'border-[#E5E5E5] bg-white'
        }`;

    const badge = (id: Id) =>
        done(id) ? (
            <span className="absolute right-2 top-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#00853F]">
                <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} aria-hidden="true" />
            </span>
        ) : null;

    const Pill: React.FC<{ text: string; lit: boolean }> = ({ text, lit }) => (
        <span
            className={`rounded-full border bg-white px-2.5 py-0.5 text-[11px] font-semibold transition-colors duration-300 ${
                lit ? 'border-[#00853F] bg-[#00853F] text-white' : 'border-[#BDBDBD] text-ink-600'
            }`}
        >
            {text}
        </span>
    );

    const mobileCard = (id: Id) => (
        <motion.div
            key={id}
            initial={false}
            animate={{ opacity: reached(id) || active(id) ? 1 : 0.85 }}
            transition={{ duration: dur, ease: EASE_PREMIUM }}
            className={`relative ${cardCls(id)}`}
        >
            {active(id) && <Avatar className="absolute -top-2.5 left-3 h-6 w-6 text-[10px]" />}
            {badge(id)}
            {body(id, true)}
        </motion.div>
    );
    const vlink = (a: Id, b: Id) => <span className={`mx-auto block h-3 w-px transition-colors duration-300 ${link(a, b) ? 'bg-[#00853F]' : 'bg-[#D4D4D4]'}`} />;

    return (
        <div ref={ref} className="overflow-hidden rounded-[12px] border border-ink-200 bg-white text-ink-900">
            <div className="flex items-center justify-between gap-4 border-b border-ink-200 px-4 py-3 md:px-6">
                <div className="flex min-w-0 items-center gap-2.5">
                    <Avatar className="h-7 w-7 shrink-0 text-[11px]" />
                    <p className="truncate text-[13px] text-ink-600">
                        <span className="font-semibold text-ink-900">Adriana Prado</span> · Horizonte Logística · logística B2B
                    </p>
                </div>
                <span className="hidden shrink-0 text-xs text-ink-500 sm:block">cadência feita pelo time RH, exemplo ilustrativo</span>
            </div>
            <div className="border-b border-ink-200 px-4 py-3 md:px-6">
                <p className="text-[13px] text-ink-600">
                    <span className="font-semibold text-ink-900">{NODES[cur].title}</span> · {NODES[cur].name}
                </p>
                <p className="mt-0.5 text-[15px] text-ink-900 md:text-base">{NODES[cur].desc}</p>
            </div>

            {/* Canvas desktop */}
            <div className="hidden px-6 pb-6 pt-6 lg:block">
                <div ref={boxRef} className="relative w-full" style={{ height: TOTAL_H }}>
                    <svg width={w} height={TOTAL_H} className="absolute left-0 top-0" fill="none" aria-hidden="true">
                        <defs>
                            <marker id="ah-off" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                                <path d="M0,0 L8,4 L0,8 z" fill={LINE} />
                            </marker>
                            <marker id="ah-on" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                                <path d="M0,0 L8,4 L0,8 z" fill={G} />
                            </marker>
                        </defs>
                        {segs.map((s) => (
                            <g key={s.a + s.b}>
                                <path d={s.d} stroke={LINE} strokeWidth={1.5} markerEnd="url(#ah-off)" />
                                <motion.path
                                    d={s.d}
                                    stroke={G}
                                    strokeWidth={1.75}
                                    markerEnd={link(s.a, s.b) ? 'url(#ah-on)' : undefined}
                                    initial={false}
                                    animate={{ pathLength: link(s.a, s.b) ? 1 : 0, opacity: link(s.a, s.b) ? 1 : 0 }}
                                    transition={{ duration: reduce ? 0 : 0.45, ease: EASE_PREMIUM }}
                                />
                            </g>
                        ))}
                    </svg>
                    {segs
                        .filter((s) => s.pill)
                        .map((s) => (
                            <span
                                key={'p' + s.b}
                                className="absolute -translate-x-1/2 -translate-y-1/2"
                                style={{ left: (s.pill as { x: number }).x, top: (s.pill as { y: number }).y }}
                            >
                                <Pill text={(s.pill as { text: string }).text} lit={link(s.a, s.b)} />
                            </span>
                        ))}
                    {(Object.keys(pos) as Id[]).map((id) => {
                        const p = pos[id];
                        if (id === 'd')
                            return (
                                <motion.div
                                    key={id}
                                    initial={false}
                                    animate={{ opacity: 1 }}
                                    className={`absolute flex items-center gap-2 rounded-[8px] border px-3 transition-colors duration-300 ${
                                        active(id) ? 'border-[#00853F] bg-[#F4FAF6]' : reached(id) ? 'border-[#BDBDBD] bg-white' : 'border-[#E5E5E5] bg-white'
                                    }`}
                                    style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
                                >
                                    <div className="min-w-0">
                                        <p className="text-[14px] font-semibold leading-snug text-ink-900">{NODES.d.title}</p>
                                        <p className="mt-0.5 text-[12px] leading-snug text-ink-600">{NODES.d.body}</p>
                                    </div>
                                    {done(id) && (
                                        <span className="ml-auto flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00853F]">
                                            <Check className="h-2.5 w-2.5 text-white" strokeWidth={3} aria-hidden="true" />
                                        </span>
                                    )}
                                </motion.div>
                            );
                        return (
                            <motion.div
                                key={id}
                                initial={false}
                                animate={{ opacity: idxOf(id) === -1 ? 0.55 : reached(id) ? 1 : 0.85 }}
                                transition={{ duration: dur, ease: EASE_PREMIUM }}
                                className={`absolute ${cardCls(id)}`}
                                style={{ left: p.x, top: p.y, width: p.w, height: p.h }}
                            >
                                {badge(id)}
                                {body(id, false)}
                            </motion.div>
                        );
                    })}
                    <motion.span
                        aria-hidden="true"
                        initial={false}
                        animate={{ left: pos[cur].x + 10, top: pos[cur].y - 12 }}
                        transition={{ duration: reduce ? 0 : 0.6, ease: EASE_PREMIUM }}
                        className="absolute z-10"
                    >
                        <Avatar className="h-7 w-7 text-[11px]" />
                    </motion.span>
                </div>
            </div>

            {/* Mesma cadência, compacta, mobile e tablet */}
            <div className="px-4 pb-5 pt-5 md:px-6 lg:hidden" aria-hidden="true">
                <div className="flex flex-col">
                    {ROW1.map((id, k) => (
                        <React.Fragment key={id}>
                            {mobileCard(id)}
                            {k < ROW1.length - 1 ? vlink(id, ROW1[k + 1]) : vlink('c5', 'd')}
                        </React.Fragment>
                    ))}
                    {mobileCard('d')}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-x-3">
                    {[
                        { label: 'sim', ids: SIM },
                        { label: 'não', ids: NAO },
                    ].map((col) => (
                        <div key={col.label} className="flex flex-col">
                            <div className="mb-2 flex justify-center">
                                <Pill text={col.label} lit={link('d', col.ids[0])} />
                            </div>
                            {col.ids.map((id, k) => (
                                <React.Fragment key={id}>
                                    {mobileCard(id)}
                                    {k < col.ids.length - 1 && vlink(id, col.ids[k + 1])}
                                </React.Fragment>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
