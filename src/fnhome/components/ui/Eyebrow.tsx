import React from 'react';
import { cn } from '../../lib/cn';

/**
 * Eyebrow — label de seção centralizado (Clean SaaS).
 * Refinar AQUI muda o ritmo de toda a página de uma vez.
 * Sem marcador decorativo; mono como fonte de marca. Superfície escura via `.surface-dark`.
 */
export const Eyebrow: React.FC<{
    children: React.ReactNode;
    className?: string;
}> = ({ children, className = '' }) => (
    <span
        className={cn(
            'block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-500 [.surface-dark_&]:text-ink-300',
            className,
        )}
    >
        {children}
    </span>
);

