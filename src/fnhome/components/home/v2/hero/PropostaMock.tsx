import React, { useEffect, useState } from 'react';
import { LayoutGroup, motion, useReducedMotion } from 'framer-motion';
import { CountUp, itemUp, listVariants } from './Motion';
import { EASE_PREMIUM } from '../../../../lib/motion';

const FUNNEL = [
    { label: 'Novo', width: '84%', total: 128 },
    { label: 'Qualificado', width: '62%', total: 79 },
    { label: 'Proposta', width: '38%', total: 31 },
    { label: 'Fechado', width: '22%', total: 12 },
];

interface Card {
    nome: string;
    valor: string;
}

const BASE_COLUMNS: { titulo: string; cards: Card[] }[] = [
    {
        titulo: 'Qualificado',
        cards: [
            { nome: 'Ana Ribeiro', valor: 'R$ 12,4 mil' },
            { nome: 'Carla Mendes', valor: 'R$ 15,2 mil' },
        ],
    },
    { titulo: 'Proposta enviada', cards: [{ nome: 'Bruno Lima', valor: 'R$ 8,9 mil' }] },
    { titulo: 'Negociação', cards: [{ nome: 'Dária Souza', valor: 'R$ 6,7 mil' }] },
];

/**
 * Mock da etapa Proposta: funil preenche em cascata, colunas entram em seguida
 * e dois cards deslizam pelo pipeline (shared layout): Ana vai para
 * "Proposta enviada", depois Bruno avança para "Negociação".
 */
export const PropostaMock: React.FC = () => {
    const reduced = useReducedMotion();
    const [moves, setMoves] = useState(reduced ? 2 : 0);

    useEffect(() => {
        if (reduced) {
            setMoves(2);
            return;
        }
        const t1 = window.setTimeout(() => setMoves(1), 1600);
        const t2 = window.setTimeout(() => setMoves(2), 4500);
        return () => {
            window.clearTimeout(t1);
            window.clearTimeout(t2);
        };
    }, [reduced]);

    const ana = { nome: 'Ana Ribeiro', valor: 'R$ 12,4 mil' };
    const bruno = { nome: 'Bruno Lima', valor: 'R$ 8,9 mil' };
    const carla = { nome: 'Carla Mendes', valor: 'R$ 15,2 mil' };
    const daria = { nome: 'Dária Souza', valor: 'R$ 6,7 mil' };
    const columns =
        moves === 0
            ? BASE_COLUMNS
            : moves === 1
              ? [
                    { titulo: 'Qualificado', cards: [carla] },
                    { titulo: 'Proposta enviada', cards: [ana, bruno] },
                    { titulo: 'Negociação', cards: [daria] },
                ]
              : [
                    { titulo: 'Qualificado', cards: [carla] },
                    { titulo: 'Proposta enviada', cards: [ana] },
                    { titulo: 'Negociação', cards: [bruno, daria] },
                ];

    return (
        <LayoutGroup>
            <motion.div
                className="flex flex-col gap-2"
                variants={listVariants(0.14)}
                initial="hidden"
                animate="visible"
                aria-label="Pipeline de vendas"
            >
                <motion.div variants={itemUp} className="rounded-md border border-ink-800 bg-ink-900 p-3">
                    <div className="flex flex-col gap-1.5">
                        {FUNNEL.map((row, i) => (
                            <div key={row.label} className="flex items-center gap-2">
                                <span className="w-[76px] shrink-0 truncate font-mono text-[10px] text-ink-300">
                                    {row.label}
                                </span>
                                <div className="h-1.5 flex-1 rounded-[4px] bg-ink-800" aria-hidden="true">
                                    <motion.div
                                        className="h-1.5 rounded-[4px] bg-[#00CC6A]"
                                        initial={reduced ? { width: row.width } : { width: 0 }}
                                        animate={{ width: row.width }}
                                        transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: EASE_PREMIUM }}
                                    />
                                </div>
                                <CountUp
                                    to={row.total}
                                    format={(v) => `${Math.round(v)}`}
                                    delay={0.15 + i * 0.12}
                                    className="num w-7 shrink-0 text-right font-mono text-[10px] text-ink-300"
                                />
                            </div>
                        ))}
                    </div>
                </motion.div>

                <div className="grid grid-cols-3 gap-2">
                    {columns.map((col) => {
                        const dropTarget = moves === 2 ? 'Negociação' : moves === 1 ? 'Proposta enviada' : null;
                        const isDropTarget = col.titulo === dropTarget;
                        return (
                            <motion.div key={col.titulo} variants={itemUp} className="min-w-0">
                            <motion.div
                                animate={
                                    isDropTarget && !reduced
                                        ? { borderColor: ['rgba(131,255,13,0.35)', 'rgba(131,255,13,0.9)', 'rgba(131,255,13,0.35)'] }
                                        : { borderColor: 'rgba(255,255,255,0.08)' }
                                }
                                transition={isDropTarget && !reduced ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
                                className="flex min-w-0 flex-col gap-2 rounded-md border bg-ink-900 p-2"
                            >
                                <p className="truncate font-mono text-[10px] uppercase tracking-[0.12em] text-ink-300">
                                    {col.titulo}
                                </p>
                                {col.cards.map((card) => (
                                    <motion.div
                                        key={card.nome}
                                        layout={!reduced}
                                        layoutId={`kanban-${card.nome}`}
                                        transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                        className="rounded-[4px] border border-ink-800 bg-[#111111] p-2"
                                    >
                                        <p className="truncate text-xs font-semibold text-white">{card.nome}</p>
                                        <p className="num truncate font-mono text-[10px] text-ink-300">{card.valor}</p>
                                    </motion.div>
                                ))}
                            </motion.div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>
        </LayoutGroup>
    );
};

