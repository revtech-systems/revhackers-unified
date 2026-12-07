import React from 'react';
import { cn } from '../../lib/cn';

type SectionTone = 'light' | 'muted' | 'dark';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    id?: string;
    className?: string;
    children?: React.ReactNode;
    tone?: SectionTone;
}

const TONES: Record<SectionTone, string> = {
    light: 'bg-canvas text-ink-900 border-t border-ink-100',
    muted: 'bg-ink-50 text-ink-900 border-t border-ink-100',
    dark: 'surface-dark border-t border-ink-800',
};

export const Section: React.FC<SectionProps> = ({ id, className = '', tone = 'light', children, ...props }) => (
    <section id={id} className={cn('py-16 md:py-24 relative', TONES[tone], className)} {...props}>
        {children}
    </section>
);

