import React from 'react';

/**
 * Rostos fictícios gerados por IA (256px, ~9 KB cada). Uma foto por
 * identidade de depoimento; nomes fora do mapa caem no monograma.
 */
const AVATAR_BY_NAME: Record<string, string> = {
    'Rafael Monteiro': '/assets/testimonials/rafael-monteiro.jpg',
    'Camila Ribeiro': '/assets/testimonials/camila-ribeiro.jpg',
    'Thiago Salles': '/assets/testimonials/thiago-salles.jpg',
    'Diego Lemos': '/assets/testimonials/diego-lemos.jpg',
    'Bruno Carvalho': '/assets/testimonials/bruno-carvalho.jpg',
    'Paula Mendes': '/assets/testimonials/paula-mendes.jpg',
    'Juliana Castro': '/assets/testimonials/juliana-castro.jpg',
};

export const avatarSrc = (name: string): string | undefined => AVATAR_BY_NAME[name];

/**
 * Avatar — foto quando há `src`, monograma com iniciais como fallback.
 * Depoimentos usam identidades fictícias: rostos gerados por IA, nunca
 * fotos ou nomes de clientes reais (ver blocklist anti-slop §8).
 */
export const Avatar: React.FC<{
    name: string;
    size?: number;
    src?: string;
    className?: string;
}> = ({ name, size = 40, src, className = '' }) => {
    if (src) {
        return (
            <img
                src={src}
                alt={name}
                width={size}
                height={size}
                loading="lazy"
                decoding="async"
                style={{ width: size, height: size }}
                className={`shrink-0 rounded-full border border-hairline-strong object-cover ${className}`}
            />
        );
    }

    const initials = name
        .split(' ')
        .filter(Boolean)
        .map((part, i, arr) => (i === 0 || i === arr.length - 1 ? part[0] : ''))
        .join('')
        .toUpperCase();

    return (
        <span
            aria-hidden="true"
            style={{ width: size, height: size, fontSize: Math.round(size * 0.34) }}
            className={`inline-flex shrink-0 select-none items-center justify-center rounded-full border border-hairline-strong bg-ink-200 font-bold tracking-tight text-ink-900 ${className}`}
        >
            {initials}
        </span>
    );
};

