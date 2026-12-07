import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM, DUR, viewportOnce, fadeUp, staggerContainer, cardHover } from '../../lib/motion';

export const Reveal: React.FC<{ children?: React.ReactNode; delay?: number; className?: string; distance?: number }> = ({ children, delay = 0, className = "", distance = 12 }) => {
    const reduced = useReducedMotion();
    if (reduced) {
        return <div className={className}>{children}</div>;
    }
    return (
        <motion.div
            initial={{ opacity: 0, y: distance }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={viewportOnce}
            transition={{ duration: DUR.base, delay: delay / 1000, ease: EASE_PREMIUM }}
            className={className}
        >
            {children}
        </motion.div>
    );
};

/**
 * Par StaggerContainer + StaggerItem — entrada em cascata discreta para grids de cards.
 * O container orquestra; cada item herda o estado (não precisa de initial/whileInView próprios).
 *
 *   <StaggerContainer className="grid ...">
 *     {items.map(i => <StaggerItem key={i} hoverLift>...</StaggerItem>)}
 *   </StaggerContainer>
 */
export const StaggerContainer: React.FC<{ children?: React.ReactNode; className?: string; stagger?: number; delay?: number }> = ({ children, className = "", stagger = 0.08, delay = 0 }) => {
    return (
        <motion.div
            variants={staggerContainer(stagger, delay)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className={className}
        >
            {children}
        </motion.div>
    );
};

export const StaggerItem: React.FC<{ children?: React.ReactNode; className?: string; hoverLift?: boolean }> = ({ children, className = "", hoverLift = false }) => {
    return (
        <motion.div
            variants={fadeUp}
            whileHover={hoverLift ? cardHover : undefined}
            className={className}
        >
            {children}
        </motion.div>
    );
};

