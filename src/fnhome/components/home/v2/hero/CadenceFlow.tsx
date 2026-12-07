import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../../lib/motion';
import { BRAND_ICONS } from './brandIcons';

type Logo = 'gmail' | 'linkedin' | 'whatsapp' | 'gcal';
type Id = 's1' | 's2' | 's3' | 'sim' | 'nao';

interface Step {
    title: string;
    logo: Logo;
    name: string;
    /** Quem do time faz. */
    who: string;
}

/** Exemplo ilustrativo de cadência. Sem pessoa, sem cliente, sem métrica. */
const STEPS: Record<Id, Step> = {
    s1: { title: 'Mensagem por cargo e setor', logo: 'gmail', name: 'E-mail', who: 'Escrita pelo time RevHackers' },
    s2: { title: 'Convite com outro ângulo', logo: 'linkedin', name: 'LinkedIn', who: 'Revisado por especialista' },
    s3: { title: 'Mensagem curta', logo: 'whatsapp', name: 'WhatsApp', who: 'Aprovada por você' },
    sim: { title: 'Cadência pausa e a reunião cai na agenda', logo: 'gcal', name: 'Google Agenda', who: 'Time RevHackers avisa o seu executivo' },
    nao: { title: 'Nova tentativa, outro momento', logo: 'gmail', name: 'E-mail', who: 'Time RevHackers reescreve' },
};

const MAIN: Id[] = ['s1', 's2', 's3'];
const PATHS: Id[][] = [
    ['s1', 's2', 's3', 'sim'],
    ['s1', 's2', 's3', 'nao'],
];
const WAITS = ['2 dias', '2 dias', '1 dia'];

const STEP_MS = 1300;
const HOLD_MS = 2800;
const G = '#00CC6A';

const Logo: React.FC<{ logo: Logo }> = ({ logo }) => (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true">
        <path d={BRAND_ICONS[logo].d} fill={BRAND_ICONS[logo].color} />
    </svg>
);

export const CadenceFlow: React.FC = () => {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.4 });
    const [run, setRun] = useState(0);
    const [i, setI] = useState(reduce ? 3 : 0);

    useEffect(() => {
        if (reduce || !inView) return;
        const last = i === 3;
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
    const idx = (id: Id) => path.indexOf(id);
    const lit = (id: Id) => idx(id) !== -1 && idx(id) <= i;
    const now = (id: Id) => idx(id) === i;
    const dur = reduce ? 0 : 0.4;

    const Dot: React.FC<{ id: Id }> = ({ id }) => (
        <span
            className="relative z-10 block h-2.5 w-2.5 shrink-0 rounded-full border transition-colors duration-300"
            style={{ borderColor: lit(id) ? G : '#5C5C5C', background: lit(id) ? G : '#0A0A0A' }}
        />
    );

    const text = (id: Id) => {
        const s = STEPS[id];
        return (
            <motion.div initial={false} animate={{ opacity: lit(id) ? 1 : 0.62 }} transition={{ duration: dur, ease: EASE_PREMIUM }}>
                <p className={`text-[15px] font-semibold leading-snug ${lit(id) ? 'text-white' : 'text-ink-300'}`}>{s.title}</p>
                <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-ink-300">
                    <Logo logo={s.logo} />
                    {s.name}
                </p>
                <p className={`mt-0.5 text-[13px] transition-colors duration-300 ${now(id) || lit(id) ? 'text-[#00CC6A]' : 'text-ink-400'}`}>{s.who}</p>
            </motion.div>
        );
    };

    return (
        <div ref={ref} className="mx-auto w-full max-w-[880px]" role="img" aria-label="Exemplo ilustrativo de cadência escrita pelo time RevHackers">
            <p className="text-center text-xs text-ink-400">Exemplo de cadência, escrita e revisada pelo time RevHackers. Ilustrativo.</p>

            {/* Linha do tempo, desktop */}
            <div className="mt-8 hidden grid-cols-4 gap-8 md:grid" aria-hidden="true">
                {MAIN.map((id, k) => (
                    <div key={id} className="relative">
                        <div className="relative flex h-3 items-center">
                            <Dot id={id} />
                            <span className="absolute left-1.5 right-[-2rem] top-1/2 h-px bg-ink-700" />
                            <motion.span
                                className="absolute left-1.5 right-[-2rem] top-1/2 h-px origin-left"
                                style={{ background: G }}
                                initial={false}
                                animate={{ scaleX: idx(k < 2 ? MAIN[k + 1] : path[3]) <= i && idx(k < 2 ? MAIN[k + 1] : path[3]) !== -1 ? 1 : 0 }}
                                transition={{ duration: reduce ? 0 : 0.5, ease: EASE_PREMIUM }}
                            />
                            <span className="absolute -top-5 left-1/2 text-xs text-ink-400">{WAITS[k]}</span>
                        </div>
                        <div className="mt-4 pr-2">{text(id)}</div>
                    </div>
                ))}
                <div className="relative">
                    <p className="flex h-3 items-center text-[13px] text-ink-300">Quando ela responde</p>
                    <div className="mt-4 flex flex-col gap-5">
                        {(['sim', 'nao'] as Id[]).map((id) => (
                            <div key={id} className="flex gap-3">
                                <div className="flex flex-col items-center">
                                    <Dot id={id} />
                                </div>
                                <div>
                                    <p className={`mb-1 text-xs font-medium ${lit(id) ? 'text-[#00CC6A]' : 'text-ink-400'}`}>{id === 'sim' ? 'sim' : 'não'}</p>
                                    {text(id)}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Mesma linha do tempo, vertical, mobile */}
            <ol className="mt-6 flex flex-col md:hidden" aria-hidden="true">
                {(['s1', 's2', 's3', 'sim', 'nao'] as Id[]).map((id, k, arr) => (
                    <li key={id} className="relative flex gap-4 pb-5 last:pb-0">
                        {k < arr.length - 1 && <span className="absolute left-[4.5px] top-3 h-full w-px bg-ink-700" />}
                        <div className="pt-1.5">
                            <Dot id={id} />
                        </div>
                        <div>
                            {k < 3 ? (
                                <p className="mb-1 text-xs text-ink-400">{k === 0 ? 'primeiro contato' : `espera ${WAITS[k - 1]}`}</p>
                            ) : (
                                <p className={`mb-1 text-xs font-medium ${lit(id) ? 'text-[#00CC6A]' : 'text-ink-400'}`}>
                                    {id === 'sim' ? 'se ela responde' : 'se não responde'}
                                </p>
                            )}
                            {text(id)}
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    );
};
