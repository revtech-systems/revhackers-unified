import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { LiveDot, TypingDots } from './Motion';
import { DUR, EASE_PREMIUM } from '../../../../lib/motion';

type Side = 'in' | 'out';

const MESSAGES: { side: Side; text: string; pause: number }[] = [
    { side: 'in', text: 'Oi, vi o anúncio. Quanto custa?', pause: 700 },
    { side: 'out', text: 'Olá, Ana! Posso te mostrar o plano ideal. Qual o tamanho do seu time?', pause: 1700 },
    { side: 'in', text: 'Somos 12 vendedores.', pause: 700 },
    { side: 'out', text: 'Ótimo. Vou sugerir um horário com o Giulliano, fundador.', pause: 1700 },
];

/**
 * Mock da etapa Conversa: mensagens reveladas por tempo, com "digitando..."
 * antes de cada resposta da IA. Pausas somem sob reduced motion.
 */
export const AtenderMock: React.FC = () => {
    const reduced = useReducedMotion();
    const [shown, setShown] = useState(reduced ? MESSAGES.length : 0);

    useEffect(() => {
        if (reduced) {
            setShown(MESSAGES.length);
            return;
        }
        if (shown >= MESSAGES.length) return;
        const id = window.setTimeout(() => setShown((s) => s + 1), MESSAGES[shown].pause);
        return () => window.clearTimeout(id);
    }, [shown, reduced]);

    const next = MESSAGES[shown];
    const typing = !reduced && shown > 0 && shown < MESSAGES.length && next.side === 'out';

    return (
        <div className="flex flex-col gap-2 rounded-md border border-ink-800 bg-ink-900 p-3">
            <p className="flex items-center gap-2 font-mono text-[11px] text-ink-300">
                <LiveDot />
                WhatsApp · Ana Ribeiro · online
            </p>
            <ul className="mt-1 flex min-h-[190px] flex-col justify-end gap-2">
                {MESSAGES.slice(0, shown).map((m) => {
                    return (
                        <motion.li
                            key={m.text}
                            initial={reduced ? false : { opacity: 0, x: m.side === 'out' ? 12 : -12 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: DUR.fast, ease: EASE_PREMIUM }}
                            className={m.side === 'out' ? 'flex justify-end' : 'flex justify-start'}
                        >
                            <p
                                className={
                                    m.side === 'out'
                                        ? 'max-w-[85%] rounded-md bg-[#00CC6A] px-3 py-2 text-xs text-ink-900'
                                        : 'max-w-[85%] rounded-md border border-ink-800 bg-[#111111] px-3 py-2 text-xs text-ink-300'
                                }
                            >
                                {m.text}
                            </p>
                        </motion.li>
                    );
                })}
                {typing && (
                    <motion.li
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: DUR.fast, ease: EASE_PREMIUM }}
                        className="flex justify-end"
                        aria-hidden="true"
                    >
                        <span className="rounded-md bg-[#00CC6A]/15 px-3 py-2.5">
                            <TypingDots />
                        </span>
                    </motion.li>
                )}
            </ul>
        </div>
    );
};

