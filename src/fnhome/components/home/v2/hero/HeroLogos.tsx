import React from 'react';
import { CLIENT_LOGOS } from '../../../../constants/clients';

/** Faixa de logos de clientes já exibidos no site, em branco sobre fundo preto. */
export const HeroLogos: React.FC = () => (
    <div className="mt-14 md:mt-20">
        <p className="text-center text-sm text-ink-400">Empresas que confiam na RevHackers</p>
        <div className="mx-auto mt-6 grid max-w-[1100px] grid-cols-3 items-center gap-x-6 gap-y-6 md:grid-cols-7">
            {CLIENT_LOGOS.slice(0, 7).map((l) => (
                <div key={l.name} className="flex h-9 items-center justify-center">
                    <img src={l.src} alt={`Logo ${l.name}`} loading="lazy" className="max-h-full max-w-[110px] object-contain opacity-60 brightness-0 invert" />
                </div>
            ))}
        </div>
    </div>
);
