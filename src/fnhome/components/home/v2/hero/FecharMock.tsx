import React from 'react';
import { motion } from 'framer-motion';
import { CountUp, itemUp, listVariants } from './Motion';

const BRL = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

/** Mock da etapa Fechado: valor com count-up, rodapé entra em seguida. */
export const FecharMock: React.FC = () => (
    <motion.div
        className="flex flex-col gap-3 rounded-md border border-ink-800 bg-ink-900 p-4"
        variants={listVariants(0.2, 0)}
        initial="hidden"
        animate="visible"
    >
        <motion.span variants={itemUp} className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#00CC6A]">
            Negócio fechado
        </motion.span>
        <motion.div variants={itemUp}>
            <CountUp to={12400} format={(v) => BRL.format(Math.round(v))} className="num text-3xl text-white md:text-4xl" />
        </motion.div>
        <motion.div variants={itemUp} className="flex items-center justify-between gap-3 border-t border-ink-800 pt-3">
            <span className="text-xs text-ink-300">Origem: Anúncio Google</span>
            <span className="font-mono text-[10px] text-ink-300">simulação ilustrativa</span>
        </motion.div>
    </motion.div>
);

