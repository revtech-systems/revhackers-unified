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
            'block text-sm font-semibold text-[#00853F] [.surface-dark_&]:text-[#00CC6A]',
            className,
        )}
    >
        {children}
    </span>
);

