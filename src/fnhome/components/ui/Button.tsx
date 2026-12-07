import React from 'react';
import { cn } from '../../lib/cn';

// Variante `dark` removida em 2026-11: todo CTA do site usa `primary` (verde).
// secondary/outline/ghost servem acoes subordinadas, nunca o CTA principal.
type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';

// md = CTA padrao (cards de preco, formularios); lg = CTA de banner/seccao.
type ButtonSize = 'md' | 'lg';

// Primary = padrao unico de CTA (tabela de precos): verde #00CC6A, raio 12px,
// lift + sombra verde suave no hover, press tatil no active. Igual no light e dark.
// Foco: outline global de index.css (`*:focus-visible`, 2px; verde sobre `.surface-dark`).
const BASE =
    'inline-flex items-center justify-center rounded-[12px] font-semibold text-center cursor-pointer select-none transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99] disabled:pointer-events-none';

const SIZES: Record<ButtonSize, string> = {
    md: 'text-[15px] py-3.5 px-7',
    lg: 'text-[16px] py-4 px-8',
};

const VARIANTS: Record<ButtonVariant, string> = {
    primary:
        'bg-[#00CC6A] hover:shadow-[0_4px_12px_#00CC6A4d]',
    secondary:
        'bg-white border border-hairline-strong hover:border-ink-200 [.surface-dark_&]:bg-transparent [.surface-dark_&]:border-white/25 [.surface-dark_&]:hover:border-white/60',
    outline:
        'bg-transparent border border-hairline-strong hover:border-ink-900 [.surface-dark_&]:border-white/25 [.surface-dark_&]:hover:border-white',
    ghost:
        'bg-transparent border border-transparent hover:bg-surface-1 [.surface-dark_&]:hover:bg-white/10',
};

// Cor de texto separada para permitir que `text-inherit` vença (ver abaixo).
const TEXT: Record<ButtonVariant, string> = {
    primary: 'text-ink-900',
    secondary: 'text-ink-900 [.surface-dark_&]:text-white',
    outline: 'text-ink-900 [.surface-dark_&]:text-white',
    ghost: 'text-ink-600 [.surface-dark_&]:text-white/70',
};

const INHERITS_TEXT = /(^|\s)text-inherit(\s|$)/;

type ButtonOwnProps = {
    variant?: ButtonVariant;
    size?: ButtonSize;
    /** Spinner visivel + aria-busy; no `<button>` tambem bloqueia o clique (disabled) sem esmaecer. */
    loading?: boolean;
    className?: string;
    children?: React.ReactNode;
};

type ButtonProps<C extends React.ElementType> = ButtonOwnProps & {
    /**
     * Elemento ou componente renderizado. Padrao `button`.
     * Link externo: `as="a" href`. Navegacao SPA: `as={Link} to` (react-router).
     */
    as?: C;
} & Omit<React.ComponentPropsWithoutRef<C>, keyof ButtonOwnProps | 'as'>;

export const Button = <C extends React.ElementType = 'button'>({
    as,
    variant = 'primary',
    size = 'md',
    loading = false,
    className = '',
    children,
    ...rest
}: ButtonProps<C>) => {
    const Component: React.ElementType = as ?? 'button';
    const isNativeButton = Component === 'button';
    // Com `text-inherit`, a cor do variante é omitida (inclusive a regra de superfície escura).
    const omitText = INHERITS_TEXT.test(className);
    const classes = cn(
        BASE,
        SIZES[size],
        VARIANTS[variant],
        !omitText && TEXT[variant],
        loading ? 'pointer-events-none' : 'disabled:opacity-50',
        className,
    );

    return (
        <Component
            {...(isNativeButton ? { type: 'button' } : {})}
            {...rest}
            {...(loading ? { 'aria-busy': true, ...(isNativeButton ? { disabled: true } : {}) } : {})}
            className={classes}
        >
            {loading && (
                <span
                    aria-hidden="true"
                    className="mr-2 h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
                />
            )}
            {children}
        </Component>
    );
};

