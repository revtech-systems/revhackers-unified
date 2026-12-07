import React from 'react';

interface ProductWindowProps {
    children: React.ReactNode;
    windowRef: React.RefObject<HTMLDivElement>;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
    onFocus: () => void;
    onBlur: (e: React.FocusEvent<HTMLDivElement>) => void;
}

/** Janela de produto do hero. Sólida, sem sombra com blur. */
export const ProductWindow: React.FC<ProductWindowProps> = ({
    children,
    windowRef,
    onMouseEnter,
    onMouseLeave,
    onFocus,
    onBlur,
}) => (
    <div
        ref={windowRef}
        className="overflow-hidden rounded-md border border-ink-800 bg-[#111111]"
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        onFocus={onFocus}
        onBlur={onBlur}
    >
        <div className="flex items-center justify-between gap-4 border-b border-ink-800 px-4 py-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-ink-800" />
                <span className="h-2 w-2 rounded-full bg-ink-800" />
                <span className="h-2 w-2 rounded-full bg-ink-800" />
            </div>
            <span className="truncate font-mono text-[11px] text-ink-300">revhackers.com.br</span>
            <span className="font-mono text-[11px] text-ink-300">simulação ilustrativa</span>
        </div>
        {children}
    </div>
);

