import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Eyebrow } from '../../ui/Eyebrow';
import { Button } from '../../ui/Button';
import { Reveal } from '../../ui/Reveal';
import { cn } from '../../../lib/cn';
import type { Pillar } from './PillarsV2.data';
import { StepsEditorial } from './StepsEditorial';

/**
 * Molde único de pilar: texto de um lado, simulação de produto com cartão
 * flutuante do outro. `side` indica o lado do visual no desktop; no mobile
 * o texto vem sempre primeiro.
 */
export const PillarTemplate: React.FC<{ pillar: Pillar }> = ({ pillar }) => {
    const navigate = useNavigate();
    const imageLeft = pillar.side === 'left';

    return (
        <Section tone={pillar.tone} id={`pilar-${pillar.id}`}>
            <Container>
                <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
                    <Reveal className={cn('lg:col-span-5', imageLeft ? 'lg:order-2' : 'lg:order-1')}>
                        <Eyebrow>{pillar.eyebrow}</Eyebrow>
                        <Heading level="sub" as="h2" className="mt-4">
                            {pillar.title}
                        </Heading>
                        <p className="mt-5 text-lg text-ink-600">{pillar.intro}</p>
                        <ul className="mt-6 space-y-3">
                            {pillar.bullets.map((item) => (
                                <li key={item} className="flex gap-3 text-base text-ink-600">
                                    <Check aria-hidden="true" strokeWidth={1.75} className="mt-1 h-4 w-4 shrink-0 text-[#00853F]" />
                                    <span>{item}</span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-8">
                            <Button variant="outline" onClick={() => navigate(pillar.href)}>
                                Ver como conduzimos
                                <ArrowRight aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                            </Button>
                        </div>
                    </Reveal>

                    <Reveal delay={120} className={cn('relative lg:col-span-7', imageLeft ? 'lg:order-1' : 'lg:order-2')}>
                        <StepsEditorial id={pillar.id} label={pillar.mockAlt} />
                    </Reveal>
                </div>
            </Container>
        </Section>
    );
};
