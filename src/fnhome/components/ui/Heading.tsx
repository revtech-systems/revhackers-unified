import React from 'react';
import { cn } from '../../lib/cn';

/**
 * Heading — escala tipográfica centralizada (Clean SaaS).
 * Refinar a escala AQUI muda a hierarquia de todas as seções de uma vez.
 *
 * Níveis:
 *   display — herói (maior, mais peso)
 *   section — título principal de seção
 *   sub     — título de seção secundária
 *   card    — título dentro de card/item
 *
 * Cor: `text-ink-900` (branco em superfície escura). `className="text-inherit"` herda a cor do pai.
 * Aceita children (preserva os spans de ênfase tipo `<span className="text-ink-300">`).
 */
const LEVELS = {
    display: 'text-[40px] md:text-[60px] font-bold tracking-[-0.02em] leading-[1.08]',
    section: 'text-[32px] md:text-[48px] font-bold tracking-[-0.02em] leading-[1.1]',
    sub:     'text-[26px] md:text-[34px] font-bold tracking-[-0.015em] leading-[1.15]',
    card:    'text-[17px] md:text-[19px] font-semibold tracking-[-0.01em] leading-snug',
} as const;

const COLOR = 'text-ink-900 [.surface-dark_&]:text-white';
const LEFT = /(^|\s)text-left(\s|$)/;
const INHERITS_TEXT = /(^|\s)text-inherit(\s|$)/;

export const Heading: React.FC<{
    level?: keyof typeof LEVELS;
    as?: 'h1' | 'h2' | 'h3';
    className?: string;
    children: React.ReactNode;
}> = ({ level = 'section', as = 'h2', className = '', children }) => {
    const Tag = as;
    const center = (level === 'section' || level === 'sub') && !LEFT.test(className) ? 'text-center mx-auto' : '';
    const color = INHERITS_TEXT.test(className) ? '' : COLOR;
    return (
        <Tag className={cn('font-sans text-balance', center, color, LEVELS[level], className)}>
            {children}
        </Tag>
    );
};

