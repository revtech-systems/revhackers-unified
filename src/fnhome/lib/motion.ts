import type { Transition, Variants } from 'framer-motion';

/**
 * Motion tokens — Funnels Design System
 *
 * Fonte única de verdade para animações do site (Motion for React / framer-motion).
 * Estética: SaaS premium minimalista — opacity, translateY curto, scale leve.
 * Nada de bounce, glow ou tilt agressivo. Reduced motion é tratado globalmente
 * via <MotionConfig reducedMotion="user"> no App.tsx.
 */

/** Easing padrão do site (ease-out expo suave) — já usado em Reveal e mockups. */
export const EASE_PREMIUM: [number, number, number, number] = [0.16, 1, 0.3, 1];

/** Durações canônicas (s). fast = micro-interações, base = entradas, slow = imagens/mockups. */
export const DUR = { fast: 0.25, base: 0.4, slow: 0.8 } as const;

/** Transição padrão para entradas de conteúdo. */
export const transitionBase: Transition = { duration: DUR.base, ease: EASE_PREMIUM };

/** Transição para micro-interações (hover, press, indicadores). */
export const transitionFast: Transition = { duration: DUR.fast, ease: EASE_PREMIUM };

/** Spring discreto para layout animations (tabs, pills, indicadores com layoutId). */
export const springLayout: Transition = { type: 'spring', stiffness: 380, damping: 32 };

/** Viewport padrão para whileInView — anima uma única vez, com leve antecipação. */
export const viewportOnce = { once: true, margin: '0px 0px -60px 0px' } as const;

/** Fade + translateY sutil. Uso: variants={fadeUp} initial="hidden" animate/whileInView="visible". */
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 12 },
    visible: { opacity: 1, y: 0, transition: transitionBase },
};

/** Fade puro, sem deslocamento. */
export const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: transitionBase },
};

/** Scale leve para screenshots e mockups grandes. */
export const scaleIn: Variants = {
    hidden: { opacity: 0, scale: 0.97 },
    visible: { opacity: 1, scale: 1, transition: { duration: DUR.slow, ease: EASE_PREMIUM } },
};

/**
 * Container de stagger discreto. Os filhos devem usar variants com chaves
 * hidden/visible (ex.: fadeUp) — herdam a orquestração automaticamente.
 */
export const staggerContainer = (stagger = 0.08, delayChildren = 0): Variants => ({
    hidden: {},
    visible: { transition: { staggerChildren: stagger, delayChildren } },
});

/** Hover sutil de card — lift de 2px, sem sombra artificial. Uso: whileHover={cardHover}. */
export const cardHover = { y: -2, transition: transitionFast };

/** Expansão/recolhimento (FAQ, acordeões). Uso com AnimatePresence initial={false}. */
export const expandCollapse: Variants = {
    collapsed: { height: 0, opacity: 0, transition: { duration: 0.35, ease: EASE_PREMIUM } },
    expanded: { height: 'auto', opacity: 1, transition: { duration: 0.45, ease: EASE_PREMIUM } },
};

/** Entrada/saída de popovers, dropdowns e modais. */
export const popIn: Variants = {
    hidden: { opacity: 0, scale: 0.97, y: 8 },
    visible: { opacity: 1, scale: 1, y: 0, transition: transitionFast },
    exit: { opacity: 0, scale: 0.97, y: 8, transition: { duration: 0.18, ease: 'easeIn' } },
};

