import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '../../../lib/cn';
import { EASE_PREMIUM } from '../../../lib/motion';
import type { PillarCard } from './PillarsV2.data';

/**
 * Cartão flutuante sobre a captura de um pilar. Mock de UI recriado em HTML:
 * decorativo (aria-hidden) e rotulado como simulação.
 * Conteúdo entra em cascata ao aparecer na tela; barras preenchem, pontos
 * dos agentes pulsam e o cartão flutua devagar. Tudo estático sob reduced motion.
 */
export const PillarFloatingCard: React.FC<{ card: PillarCard; className?: string }> = ({ card, className = '' }) => {
    const reduced = useReducedMotion();

    return (
        <motion.div
            aria-hidden="true"
            animate={reduced ? undefined : { y: [0, -4, 0] }}
            transition={reduced ? undefined : { duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className={cn('rounded-md border border-ink-100 bg-canvas p-4 text-ink-900 shadow-sm', className)}
        >
            <div className="flex items-center justify-between gap-3 border-b border-ink-100 pb-3">
                <span className="text-sm font-bold">{card.title}</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-ink-500">simulação</span>
            </div>

            <div className="pt-3">
                {card.kind === 'lead' && (
                    <dl className="space-y-2">
                        {card.rows.map((row, i) => (
                            <motion.div
                                key={row.label}
                                initial={reduced ? false : { opacity: 0, x: -8 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.6 }}
                                transition={{ duration: 0.35, delay: i * 0.12, ease: EASE_PREMIUM }}
                                className="flex items-baseline justify-between gap-4 text-xs"
                            >
                                <dt className="text-ink-500">{row.label}</dt>
                                <dd className="font-medium text-ink-900">{row.value}</dd>
                            </motion.div>
                        ))}
                    </dl>
                )}

                {card.kind === 'agents' && (
                    <ul className="space-y-2">
                        {card.names.map((name, i) => (
                            <motion.li
                                key={name}
                                initial={reduced ? false : { opacity: 0, x: -8 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true, amount: 0.6 }}
                                transition={{ duration: 0.35, delay: i * 0.15, ease: EASE_PREMIUM }}
                                className="flex items-center gap-2 text-xs text-ink-900"
                            >
                                {reduced ? (
                                    <span className="h-1.5 w-1.5 rounded-full bg-[#00853F]" />
                                ) : (
                                    <motion.span
                                        className="h-1.5 w-1.5 rounded-full bg-[#00853F]"
                                        animate={{ opacity: [1, 0.35, 1], scale: [1, 0.8, 1] }}
                                        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 }}
                                    />
                                )}
                                {name}
                            </motion.li>
                        ))}
                    </ul>
                )}

                {card.kind === 'stages' && (
                    <ul className="space-y-3">
                        {card.stages.map((stage, i) => (
                            <li key={stage.label} className="text-xs">
                                <span className="mb-1 block text-ink-600">{stage.label}</span>
                                <div className="h-2 rounded-[4px] bg-ink-100">
                                    {reduced ? (
                                        <div className="h-2 rounded-[4px] bg-ink-900" style={{ width: `${stage.width}%` }} />
                                    ) : (
                                        <motion.div
                                            className="h-2 rounded-[4px] bg-ink-900"
                                            initial={{ width: 0 }}
                                            whileInView={{ width: `${stage.width}%` }}
                                            viewport={{ once: true, amount: 0.6 }}
                                            transition={{ duration: 0.8, delay: 0.1 + i * 0.15, ease: EASE_PREMIUM }}
                                        />
                                    )}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.div>
    );
};

