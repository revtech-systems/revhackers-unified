import React from 'react';
import { LOGO_BOX } from '@/data/logoBoxes';

/** Logo de case com caixa justa e tamanho por peso visual (mesma area aparente em todos). Sem entrada no mapa, cai no tamanho livre antigo. */
export const CaseLogo: React.FC<{ src: string; alt: string; loading?: 'lazy' | 'eager'; draggable?: boolean; className?: string }> = ({ src, alt, loading, draggable, className }) => {
    const b = LOGO_BOX[src];
    if (!b) return <img src={src} alt={alt} loading={loading} draggable={draggable} className={className || 'max-h-full max-w-[140px] object-contain'} />;
    return <img src={b.src} alt={alt} loading={loading} draggable={draggable} width={b.w} height={b.h} style={{ width: b.w, height: b.h }} className="max-w-full shrink-0 object-contain" />;
};
