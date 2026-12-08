import React from 'react';
import { Link } from 'react-router-dom';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';

/** Hero preto de página interna: título, subtítulo e CTA. */
export const PageHero: React.FC<{ title: React.ReactNode; sub?: React.ReactNode; cta?: string | null; compact?: boolean }> = ({ title, sub, cta = 'Agendar diagnóstico de 30 minutos', compact = false }) => (
    <Section tone="dark" className={compact ? 'pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden' : 'pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden'} style={{ background: '#000' }}>
        <div aria-hidden="true" className="keep-glow pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 50% 0%, rgba(0,204,106,0.14), rgba(0,0,0,0) 70%)' }} />
        <Container className="relative">
            <div className="max-w-[900px]">
                <Heading level="display" as="h1" className="text-left text-inherit text-[36px] font-extrabold leading-[1.08] tracking-[-0.02em] md:text-[64px]">{title}</Heading>
                {sub && <p className="mt-6 max-w-[680px] text-lg leading-relaxed text-ink-300 md:text-xl">{sub}</p>}
                {cta && <Link to="/booking" className="mt-8 inline-flex h-12 items-center rounded-lg bg-[#00CC6A] px-6 text-sm font-semibold text-black">
                    {cta}
                </Link>}
            </div>
        </Container>
    </Section>
);
