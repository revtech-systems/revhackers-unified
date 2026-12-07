import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Bot, CalendarCheck, CheckCircle2, FileText, MessageSquare, UserRound } from 'lucide-react';

/**
 * Cena em loop da jornada do lead (estilo ClickUp/Notion/Magic UI "animated beam"):
 *  ato 0  formulário se preenche sozinho            (Captação)
 *  ato 1  feixe sai do formulário; IA pontua o lead  (Qualificação)
 *  ato 2  feixe chega ao CRM; vendedor assume        (Conversa)
 *  ato 3  reunião aparece no calendário              (Fechado)
 * Só transform/opacity/pathLength. Pausa fora do viewport e respeita reduced-motion.
 */

const EASE = [0.16, 1, 0.3, 1] as const;
const ACT_MS = [3000, 2600, 2400, 2800] as const;
const CYCLE_MS = ACT_MS.reduce((a, b) => a + b, 0);

/** Duração total do ciclo — o stepper do hero usa para avançar ao fim do ciclo. */
export const WORKFLOW_CYCLE_MS = CYCLE_MS;

const FORM_FIELDS = [
    { label: 'Nome', value: 'Mariana Costa' },
    { label: 'Empresa', value: 'Norte Indústria' },
    { label: 'WhatsApp', value: '+55 11 9 8765-4321' },
];

const useAct = (enabled: boolean): number => {
    const [act, setAct] = useState(0);
    useEffect(() => {
        if (!enabled) return;
        let i = 0;
        let t: ReturnType<typeof setTimeout>;
        const step = () => {
            i = (i + 1) % ACT_MS.length;
            setAct(i);
            t = setTimeout(step, ACT_MS[i]);
        };
        t = setTimeout(step, ACT_MS[0]);
        return () => clearTimeout(t);
    }, [enabled]);
    return act;
};

const useInView = (ref: React.RefObject<HTMLElement | null>): boolean => {
    const [inView, setInView] = useState(true);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 });
        io.observe(el);
        return () => io.disconnect();
    }, [ref]);
    return inView;
};

/* ---------- peças ---------- */

const Card: React.FC<{ title: string; badge: string; icon: React.ElementType; active: boolean; done: boolean; lift?: number; dim?: number; children: React.ReactNode }> = ({ title, badge, icon: Icon, active, done, lift = -6, dim = 0.55, children }) => (
    <motion.div
        animate={{ y: active ? lift : 0, borderColor: active ? '#00CC6A' : done ? '#2E5A38' : '#1F1F1F', opacity: active || done ? 1 : dim }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative w-full min-w-0 rounded-md border bg-[#111111] p-4"
    >
        <div className="mb-3 flex items-center justify-between">
            <span className={`rounded-[4px] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${active ? 'bg-[#00CC6A] text-ink-900' : done ? 'bg-ink-800 text-[#00CC6A]' : 'bg-ink-50 text-ink-600'}`}>
                {badge}
            </span>
            <AnimatePresence mode="wait" initial={false}>
                {done && !active ? (
                    <motion.span key="ok" initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.25, ease: EASE }}>
                        <CheckCircle2 className="h-4 w-4 text-[#00CC6A]" strokeWidth={2} />
                    </motion.span>
                ) : (
                    <motion.span key="ic" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                        <Icon className={`h-4 w-4 ${active ? 'text-[#00CC6A]' : 'text-ink-300'}`} strokeWidth={1.75} />
                    </motion.span>
                )}
            </AnimatePresence>
        </div>
        <p className="mb-3 text-[15px] font-bold leading-tight text-white">{title}</p>
        <div className="min-h-[120px] rounded-[4px] border border-ink-800 bg-ink-900 p-3">{children}</div>
    </motion.div>
);

/** Número mono contando de 0 até `to` quando o ato começa; fixo quando concluído. */
const CountUp: React.FC<{ to: number; play: boolean; done: boolean }> = ({ to, play, done }) => {
    const [n, setN] = useState(done ? to : 0);
    useEffect(() => {
        if (done && !play) { setN(to); return; }
        if (!play) { setN(0); return; }
        setN(0);
        const start = performance.now() + 1100;
        let raf = 0;
        const tick = (t: number) => {
            const p = Math.min(1, Math.max(0, (t - start) / 700));
            setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf);
    }, [play, done, to]);
    return <span className="font-mono text-[18px] font-semibold tabular-nums text-[#00CC6A]">{n}</span>;
};

const Typing: React.FC<{ text: string; play: boolean; delay: number }> = ({ text, play, delay }) => {
    const [n, setN] = useState(play ? 0 : text.length);
    useEffect(() => {
        if (!play) { setN(text.length); return; }
        setN(0);
        let i = 0;
        const start = setTimeout(() => {
            const iv = setInterval(() => {
                i += 1; setN(i);
                if (i >= text.length) clearInterval(iv);
            }, 38);
        }, delay);
        return () => clearTimeout(start);
    }, [play, text, delay]);
    return <span className="font-mono text-[12px] text-white">{text.slice(0, n)}<span className={n < text.length ? 'text-[#00CC6A]' : 'opacity-0'}>|</span></span>;
};

const FormAct: React.FC<{ play: boolean; reduced: boolean }> = ({ play, reduced }) => (
    <div className="space-y-2">
        {FORM_FIELDS.map((f, i) => (
            <div key={f.label} className="flex items-center justify-between rounded-[4px] border border-ink-800 bg-[#0d0d0d] px-2 py-1.5">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-300">{f.label}</span>
                <Typing text={f.value} play={play && !reduced} delay={i * 650} />
            </div>
        ))}
        <motion.div
            animate={{ opacity: play ? [0, 0, 1] : 1, scale: play ? [0.96, 0.96, 1] : 1 }}
            transition={{ duration: 2.4, times: [0, 0.85, 1] }}
            className="mt-2 rounded bg-[#00CC6A] px-3 py-1.5 text-center text-[12px] font-bold text-ink-900"
        >
            Enviar
        </motion.div>
    </div>
);

const ScoreAct: React.FC<{ active: boolean; done: boolean }> = ({ active, done }) => {
    const score = active || done ? 87 : 0;
    return (
        <div className="space-y-2">
            {['Orçamento confirmado', 'Decisor identificado', 'Urgência: alta'].map((t, i) => (
                <motion.div
                    key={t}
                    initial={false}
                    animate={{ opacity: active || done ? 1 : 0.25, x: active ? 0 : done ? 0 : -6 }}
                    transition={{ delay: active ? 0.3 + i * 0.35 : 0, duration: 0.35, ease: EASE }}
                    className="flex items-center gap-2 text-[12px] text-ink-300"
                >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00CC6A]" strokeWidth={1.75} />
                    {t}
                </motion.div>
            ))}
            <div className="mt-2 flex items-center justify-between border-t border-ink-800 pt-2">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-300">Score</span>
                <CountUp to={87} play={active} done={done} />
            </div>
        </div>
    );
};

const CrmAct: React.FC<{ active: boolean; done: boolean }> = ({ active, done }) => (
    <div className="space-y-2">
        <div className="flex items-center gap-2 rounded-[4px] border border-ink-800 bg-[#0d0d0d] px-2 py-1.5">
            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-ink-800 font-mono text-[10px] text-white">MC</span>
            <div className="leading-tight">
                <p className="text-[12px] font-semibold text-white">Mariana Costa</p>
                <p className="font-mono text-[10px] text-ink-300">Norte Indústria</p>
            </div>
            <span className="ml-auto rounded-[4px] bg-ink-800 px-1.5 py-0.5 font-mono text-[9px] uppercase text-[#00CC6A]">quente</span>
        </div>
        <AnimatePresence>
            {(active || done) && (
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: active ? 0.5 : 0, duration: 0.4, ease: EASE }}
                    className="rounded-[4px] border border-ink-800 bg-[#0d0d0d] px-2 py-1.5 text-[12px] text-ink-300"
                >
                    <span className="font-semibold text-white">Rafael (vendas):</span> Oi Mariana, vi que você pediu uma proposta. Posso te ligar hoje às 15h?
                </motion.div>
            )}
        </AnimatePresence>
        <p className="flex items-center gap-1 font-mono text-[10px] text-ink-300">
            <MessageSquare className="h-3 w-3" strokeWidth={1.75} /> WhatsApp
        </p>
    </div>
);

const CalendarAct: React.FC<{ active: boolean; done: boolean }> = ({ active, done }) => (
    <div className="space-y-2">
        <div className="grid grid-cols-5 gap-1">
            {['Seg', 'Ter', 'Qua', 'Qui', 'Sex'].map((d, i) => (
                <div key={d} className={`rounded-[4px] border px-1 py-1 text-center font-mono text-[10px] ${i === 2 && (active || done) ? 'border-[#00CC6A] bg-[#00CC6A] text-ink-900' : 'border-ink-800 text-ink-300'}`}>
                    {d}
                </div>
            ))}
        </div>
        <AnimatePresence>
            {(active || done) && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: active ? 0.5 : 0, duration: 0.4, ease: EASE }}
                    className="rounded-[4px] border border-[#00CC6A] bg-[#0d0d0d] px-2 py-2"
                >
                    <p className="text-[12px] font-semibold text-white">Reunião agendada</p>
                    <p className="font-mono text-[10px] text-ink-300">Qua, 15h00 · Google Meet</p>
                    <p className="mt-1 font-mono text-[10px] text-[#00CC6A]">Origem: Meta Ads · atribuído</p>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

/* ---------- feixes entre os cartões ---------- */

/* Geometria da escada: 4 cartões de 280px em 2 linhas (zigue-zague). Coordenadas no espaço do SVG (1220 × 460). */
const CARD_W = 280;
const CARD_H = 250;
const COL_X = [0, 313, 626, 940];
const ROW_Y = [0, 190];
const SLOT = [
    { x: COL_X[0], y: ROW_Y[0] },
    { x: COL_X[1], y: ROW_Y[1] },
    { x: COL_X[2], y: ROW_Y[0] },
    { x: COL_X[3], y: ROW_Y[1] },
];
// Curva em S do lado direito (meio) do cartão i até o lado esquerdo (meio) do cartão i+1.
const edgePath = (i: number): string => {
    const a = { x: SLOT[i].x + CARD_W, y: SLOT[i].y + CARD_H / 2 };
    const b = { x: SLOT[i + 1].x, y: SLOT[i + 1].y + CARD_H / 2 };
    const mx = (a.x + b.x) / 2;
    return `M ${a.x} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`;
};

const Beam: React.FC<{ d: string; play: boolean; reduced: boolean }> = ({ d, play, reduced }) => (
    <>
        <path d={d} stroke="#2A2A2A" strokeWidth={1.5} fill="none" />
        {!reduced && play && (
            <motion.path
                d={d} stroke="#00CC6A" strokeWidth={2} strokeLinecap="round" fill="none"
                initial={{ pathLength: 0, pathOffset: 0, opacity: 0 }}
                animate={{ pathLength: [0, 0.28, 0.28], pathOffset: [0, 0, 0.72], opacity: [0, 1, 0] }}
                transition={{ duration: 1.6, ease: [0.45, 0, 0.2, 1] }}
            />
        )}
    </>
);

/** Avatar do lead viajando pelo conector (offset-path). */
const Traveler: React.FC<{ d: string; play: boolean }> = ({ d, play }) =>
    play ? (
        <motion.div
            className="pointer-events-none absolute left-0 top-0 flex h-7 w-7 items-center justify-center rounded-full border border-[#00CC6A] bg-ink-900 font-mono text-[10px] font-semibold text-white"
            style={{ offsetPath: `path('${d}')`, offsetRotate: '0deg' }}
            initial={{ offsetDistance: '0%', opacity: 0, scale: 0.8 }}
            animate={{ offsetDistance: '100%', opacity: [0, 1, 1, 0], scale: [0.8, 1, 1, 0.8] }}
            transition={{ duration: 1.6, ease: [0.45, 0, 0.2, 1] }}
        >
            MC
        </motion.div>
    ) : null;

/** Cursor fantasma que desliza até o botão Enviar e clica. */
const GhostCursor: React.FC<{ play: boolean }> = ({ play }) =>
    play ? (
        <motion.svg
            className="pointer-events-none absolute z-10"
            width={18} height={18} viewBox="0 0 24 24"
            initial={{ x: 60, y: 60, opacity: 0, scale: 1 }}
            animate={{ x: [60, 150, 150, 150], y: [60, 212, 212, 212], opacity: [0, 1, 1, 0], scale: [1, 1, 0.85, 1] }}
            transition={{ duration: 2.6, times: [0, 0.6, 0.82, 1], ease: 'easeInOut' }}
        >
            <path d="M5 3l14 8-6 2-3 6z" fill="#FFFFFF" stroke="#0A0A0A" strokeWidth={1.5} strokeLinejoin="round" />
        </motion.svg>
    ) : null;

/* ---------- cena ---------- */

const CARDS = [
    { title: 'Lead preenche o formulário', badge: 'Captação', icon: FileText },
    { title: 'IA qualifica em segundos', badge: 'Agente de IA', icon: Bot },
    { title: 'Vendedor assume no CRM', badge: 'Conversa', icon: UserRound },
    { title: 'Reunião no calendário', badge: 'Fechado', icon: CalendarCheck },
] as const;

/** Abaixo de 1024px o palco de 1220px teria rótulos de ~5–8px: empilha os mesmos cartões em coluna. */
const useIsMobile = (): boolean => {
    const query = '(max-width: 1023.98px)';
    const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches);
    useEffect(() => {
        const mq = window.matchMedia(query);
        const onChange = () => setMobile(mq.matches);
        onChange();
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);
    return mobile;
};

/** Conector vertical entre cartões empilhados; o feixe acende quando o lead passa por ele. */
const VerticalLink: React.FC<{ play: boolean; lit: boolean }> = ({ play, lit }) => (
    <div className="relative mx-auto h-8 w-px overflow-hidden" style={{ backgroundColor: lit ? '#2E5A38' : '#2A2A2A' }}>
        {play && (
            <motion.span
                className="absolute inset-x-0 top-0 h-full origin-top bg-[#00CC6A]"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: [0, 1, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.6, ease: [0.45, 0, 0.2, 1] }}
            />
        )}
    </div>
);

export const WorkflowCanvas = () => {
    const reduced = useReducedMotion() === true;
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref);
    const act = useAct(!reduced && inView);
    const mobile = useIsMobile();
    const is = (i: number) => (reduced ? i === 3 : act === i);
    const done = (i: number) => (reduced ? true : act > i);
    const edges = [edgePath(0), edgePath(1), edgePath(2)];
    // Escala o palco de 1220×460 para a largura disponível (sem barra de rolagem horizontal).
    const [scale, setScale] = useState(1);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const ro = new ResizeObserver(([e]) => setScale(Math.min(1, e.contentRect.width / 1220)));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    const body = (i: number) => (
        <>
            {i === 0 && <FormAct play={act === 0} reduced={reduced} />}
            {i === 1 && <ScoreAct active={is(1)} done={done(1)} />}
            {i === 2 && <CrmAct active={is(2)} done={done(2)} />}
            {i === 3 && <CalendarAct active={is(3)} done={done(3)} />}
        </>
    );
    const caption = `simulação ilustrativa · ciclo de ${Math.round(CYCLE_MS / 1000)}s`;

    return (
        <div ref={ref} className="relative w-full min-w-0 max-w-full" aria-hidden="true">
            {mobile ? (
                <>
                    <div className="mx-auto flex w-full max-w-[420px] flex-col md:max-w-[480px]">
                        {CARDS.map((c, i) => (
                            <div key={c.title} className="flex flex-col">
                                {i > 0 && <VerticalLink play={!reduced && act === i} lit={done(i - 1)} />}
                                <Card title={c.title} badge={c.badge} icon={c.icon} active={is(i)} done={done(i)} lift={0} dim={1}>
                                    {body(i)}
                                </Card>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-center font-mono text-[11px] text-ink-300">{caption}</p>
                </>
            ) : (
                <div className="relative w-full overflow-hidden" style={{ height: 460 * scale + 28 }}>
                    <div className="relative h-[460px] w-[1220px] origin-top-left" style={{ transform: `scale(${scale})`, marginLeft: `calc((100% - ${1220 * scale}px) / 2)` }}>
                        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 1220 460">
                            {edges.map((d, i) => (
                                <Beam key={i} d={d} play={act === i + 1} reduced={reduced} />
                            ))}
                        </svg>
                        {!reduced && edges.map((d, i) => <Traveler key={`t${i}`} d={d} play={act === i + 1} />)}

                        {CARDS.map((c, i) => (
                            <div key={c.title} className="absolute" style={{ left: SLOT[i].x, top: SLOT[i].y, width: CARD_W }}>
                                {i === 0 && <GhostCursor play={!reduced && act === 0} />}
                                <Card title={c.title} badge={c.badge} icon={c.icon} active={is(i)} done={done(i)}>
                                    {body(i)}
                                </Card>
                            </div>
                        ))}
                    </div>
                    <p className="absolute inset-x-0 bottom-0 text-center font-mono text-[11px] text-ink-300">{caption}</p>
                </div>
            )}
        </div>
    );
};

