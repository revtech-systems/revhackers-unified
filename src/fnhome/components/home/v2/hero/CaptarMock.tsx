import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { LiveDot } from './Motion';
import { DUR, EASE_PREMIUM } from '../../../../lib/motion';

const LEADS = [
    { origem: 'Formulário do site', nome: 'Ana Ribeiro' },
    { origem: 'Anúncio Google', nome: 'Bruno Lima' },
    { origem: 'WhatsApp', nome: 'Carla Mendes' },
    { origem: 'Instagram', nome: 'Dária Souza' },
    { origem: 'Indicação', nome: 'Elisa Prado' },
];

const VISIBLE = 3;
const TICK_MS = 3000;

/**
 * Mock da etapa Captação: ticker ao vivo. A cada 3s um lead novo desliza
 * para o topo e o mais antigo sai; a lista nunca fica parada.
 */
export const CaptarMock: React.FC = () => {
    const reduced = useReducedMotion();
    const [head, setHead] = useState(0);

    useEffect(() => {
        if (reduced) return;
        const id = window.setInterval(() => setHead((h) => h + 1), TICK_MS);
        return () => window.clearInterval(id);
    }, [reduced]);

    const visible = Array.from({ length: VISIBLE }, (_, i) => {
        const pos = head + i;
        return { ...LEADS[pos % LEADS.length], key: `${LEADS[pos % LEADS.length].nome}-${Math.floor(pos / LEADS.length)}` };
    });

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 px-1">
                <LiveDot />
                <p className="font-mono text-[11px] text-ink-300">Leads chegando agora</p>
            </div>
            <motion.ul className="flex flex-col gap-2" aria-label="Leads recebidos" layout={reduced ? false : true}>
                <AnimatePresence initial={false}>
                    {visible.map((s, i) => (
                        <motion.li
                            key={s.key}
                            layout={reduced ? false : true}
                            initial={reduced ? false : { opacity: 0, y: -12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduced ? undefined : { opacity: 0, scale: 0.98 }}
                            transition={{ duration: DUR.fast, ease: EASE_PREMIUM }}
                            className="flex items-center justify-between gap-3 rounded-md border border-ink-800 bg-ink-900 px-3 py-2.5"
                        >
                            <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-white">{s.nome}</p>
                                <p className="truncate font-mono text-[11px] text-ink-300">{s.origem}</p>
                            </div>
                            {i === 0 && (
                                <span className="flex shrink-0 items-center gap-1.5 font-mono text-[11px] text-[#00CC6A]">
                                    <LiveDot />
                                    Novo
                                </span>
                            )}
                        </motion.li>
                    ))}
                </AnimatePresence>
            </motion.ul>
        </div>
    );
};

