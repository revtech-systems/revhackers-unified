import React from 'react';

/** Logo RevHackers inline para títulos. dark=true em fundo preto (logo branco); padrão em fundo claro (logo preto). Texto acessível preservado. */
export const RhWordmark: React.FC<{ dark?: boolean; className?: string }> = ({ dark = false, className = '' }) => (
    <>
        <span className="sr-only">RevHackers</span>
        <img src="/brand/revhackers-wordmark-white.png" alt="" aria-hidden="true" className={`inline-block h-[0.82em] w-auto translate-y-[0.04em] align-baseline ${dark ? '' : 'brightness-0'} ${className}`} />
    </>
);
