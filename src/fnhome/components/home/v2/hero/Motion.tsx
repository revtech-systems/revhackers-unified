import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { DUR, EASE_PREMIUM } from '../../../../lib/motion';

/** Ponto "ao vivo": pulso contínuo e lento. Com reduced motion, ponto estático. */
export const LiveDot: React.FC<{ className?: string }> = ({ className = '' }) => {
    const reduced = useReducedMotion();
    const cls = `inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[#00CC6A] ${className}`;
    if (reduced) return <span aria-hidden="true" className={cls} />;
    return (
        <motion.span
            aria-hidden="true"
            className={cls}
            animate={{ opacity: [1, 0.35, 1], scale: [1, 0.8, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        />
    );
};

/**
 * Primitivas de motion do demo do hero (HeroV2).
 * Entradas em cascata + count-up com ease-out cúbico, sem bounce ou shimmer.
 * Reduced motion: transforms são neutralizados pelo MotionConfig global;
 * o CountUp rende o valor final direto.
 */

/** Container de cascata: filhos com variants hidden/visible entram em sequência. */
export const listVariants = (stagger = 0.12, delay = 0.05): Variants => ({
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

/** Item padrão: fade + subida curta. */
export const itemUp: Variants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0, transition: { duration: DUR.fast, ease: EASE_PREMIUM } },
};

/** Item lateral (chat): entra do próprio lado. */
export const itemSide = (side: 'in' | 'out'): Variants => ({
    hidden: { opacity: 0, x: side === 'out' ? 12 : -12 },
    visible: { opacity: 1, x: 0, transition: { duration: DUR.fast, ease: EASE_PREMIUM } },
});

interface CountUpProps {
    to: number;
    format: (v: number) => string;
    duration?: number;
    delay?: number;
    className?: string;
}

/** Três pontinhos "digitando", em cascata contínua. Estático sob reduced motion. */
export const TypingDots: React.FC = () => {
    const reduced = useReducedMotion();
    return (
        <span className="inline-flex items-center gap-1" aria-hidden="true">
            {[0, 1, 2].map((i) =>
                reduced ? (
                    <span key={i} className="inline-block h-1.5 w-1.5 rounded-full bg-ink-300" />
                ) : (
                    <motion.span
                        key={i}
                        className="inline-block h-1.5 w-1.5 rounded-full bg-ink-300"
                        animate={{ opacity: [0.25, 1, 0.25], y: [0, -2, 0] }}
                        transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.18, ease: 'easeInOut' }}
                    />
                )
            )}
        </span>
    );
};

/** Número animado 0 → to via rAF, uma vez por montagem. */
export const CountUp = ({ to, format, duration = 1.1, delay = 0.15, className }: CountUpProps) => {
    const reduced = useReducedMotion();
    const [val, setVal] = useState(reduced ? to : 0);
    const raf = useRef(0);

    useEffect(() => {
        if (reduced) {
            setVal(to);
            return;
        }
        let start: number | null = null;
        const t0 = performance.now() + delay * 1000;
        const tick = (now: number) => {
            if (now < t0) {
                raf.current = requestAnimationFrame(tick);
                return;
            }
            if (start === null) start = now;
            const p = Math.min(1, (now - start) / (duration * 1000));
            setVal(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) raf.current = requestAnimationFrame(tick);
        };
        raf.current = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(raf.current);
    }, [to, duration, delay, reduced]);

    return <span className={className}>{format(val)}</span>;
};

