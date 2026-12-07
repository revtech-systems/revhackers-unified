import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CountUp, TypingDots, itemUp, listVariants } from './Motion';
import { EASE_PREMIUM } from '../../../../lib/motion';

const ANSWERS = [
    { pergunta: 'Qual o tamanho do time comercial?', resposta: '12 pessoas' },
    { pergunta: 'Prazo para decidir?', resposta: 'Este mês' },
];

/**
 * Mock da etapa Qualificação em 3 fases: a IA "analisa" (digitando),
 * as respostas entram em cascata e só então o score revela com count-up.
 */
export const QualificarMock: React.FC = () => {
    const reduced = useReducedMotion();
    const [phase, setPhase] = useState(reduced ? 2 : 0);

    useEffect(() => {
        if (reduced) {
            setPhase(2);
            return;
        }
        const t1 = window.setTimeout(() => setPhase(1), 1100);
        const t2 = window.setTimeout(() => setPhase(2), 2100);
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
        };
    }, [reduced]);

    return (
        <motion.div
            className="flex flex-col gap-3"
            variants={listVariants(0.14)}
            initial="hidden"
            animate="visible"
        >
            <motion.div variants={itemUp} className="rounded-md border border-ink-800 bg-ink-900 p-3">
                <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-white">Ana Ribeiro</p>
                    {phase === 0 && (
                        <span className="flex items-center gap-2 font-mono text-[11px] text-ink-300">
                            IA analisando
                            <TypingDots />
                        </span>
                    )}
                </div>
                <ul className="mt-3 flex min-h-[76px] flex-col gap-2.5">
                    <AnimatePresence>
                        {phase >= 1 &&
                            ANSWERS.map((a, i) => (
                                <motion.li
                                    key={a.pergunta}
                                    initial={reduced ? false : { opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.3, delay: reduced ? 0 : i * 0.18, ease: EASE_PREMIUM }}
                                >
                                    <p className="text-xs text-ink-300">{a.pergunta}</p>
                                    <p className="mt-0.5 text-sm font-medium text-white">{a.resposta}</p>
                                </motion.li>
                            ))}
                    </AnimatePresence>
                </ul>
            </motion.div>
            {phase >= 2 && (
                <motion.div
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: EASE_PREMIUM }}
                    className="rounded-md border border-ink-800 bg-ink-900 p-3"
                >
                    <div className="flex items-baseline justify-between">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-300">Score IA</span>
                        <CountUp
                            to={87}
                            format={(v) => `${Math.round(v)} de 100`}
                            className="num text-sm text-white"
                        />
                    </div>
                    <div className="mt-2 h-1.5 w-full rounded-[4px] bg-ink-800" aria-hidden="true">
                        <motion.div
                            className="h-1.5 rounded-[4px] bg-[#00CC6A]"
                            initial={reduced ? { width: '87%' } : { width: 0 }}
                            animate={{ width: '87%' }}
                            transition={{ duration: 1.1, delay: 0.15, ease: EASE_PREMIUM }}
                            style={{ maxWidth: '100%' }}
                        />
                    </div>
                </motion.div>
            )}
        </motion.div>
    );
};

