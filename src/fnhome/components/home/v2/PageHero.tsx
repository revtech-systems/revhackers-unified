import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';

/** Hero preto de página interna: título, subtítulo e CTA. */
export const PageHero: React.FC<{ title: React.ReactNode; sub?: React.ReactNode; cta?: string | null; compact?: boolean }> = ({ title, sub, cta = 'Agendar diagnóstico de 30 minutos', compact = false }) => (
    <Section tone="dark" className={compact ? 'pt-32 pb-12 md:pt-40 md:pb-16 overflow-hidden' : 'pt-32 pb-16 md:pt-40 md:pb-20 overflow-hidden'} style={{ background: '#000' }}>
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 50% 0%, rgba(0,204,106,0.14), rgba(0,0,0,0) 70%)' }} />
        <Container className="relative">
            <div className="mx-auto max-w-[900px] text-center">
                <Heading level="display" as="h1" className="text-inherit text-[34px] font-extrabold leading-[1.12] md:text-[50px]">{title}</Heading>
                {sub && <p className="mx-auto mt-6 max-w-[680px] text-lg leading-relaxed text-ink-300 md:text-xl">{sub}</p>}
                {cta && <Link to="/booking" className="mt-8 inline-flex h-12 items-center rounded-lg bg-[#00CC6A] px-6 text-sm font-semibold text-black">
                    {cta}<ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                </Link>}
            </div>
        </Container>
    </Section>
);
