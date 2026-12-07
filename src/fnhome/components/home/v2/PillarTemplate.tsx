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
import type { Pillar, PillarMockId } from './PillarsV2.data';
import { PillarFloatingCard } from './PillarFloatingCard';
import { CaptarMock } from './hero/CaptarMock';
import { QualificarMock } from './hero/QualificarMock';
import { AtenderMock } from './hero/AtenderMock';
import { PropostaMock } from './hero/PropostaMock';

const MOCKS: Record<PillarMockId, React.FC> = {
    captar: CaptarMock,
    qualificar: QualificarMock,
    atender: AtenderMock,
    proposta: PropostaMock,
};

/**
 * Molde único de pilar: texto de um lado, simulação de produto com cartão
 * flutuante do outro. `side` indica o lado do visual no desktop; no mobile
 * o texto vem sempre primeiro.
 */
export const PillarTemplate: React.FC<{ pillar: Pillar }> = ({ pillar }) => {
    const navigate = useNavigate();
    const imageLeft = pillar.side === 'left';
    const Mock = MOCKS[pillar.mock];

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
                                Saiba mais
                                <ArrowRight aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                            </Button>
                        </div>
                    </Reveal>

                    <Reveal delay={120} className={cn('relative lg:col-span-7', imageLeft ? 'lg:order-1' : 'lg:order-2')}>
                        <div
                            className="overflow-hidden rounded-md border border-ink-800 bg-[#111111]"
                            role="img"
                            aria-label={pillar.mockAlt}
                        >
                            <div className="flex h-8 items-center justify-between border-b border-ink-800 px-4">
                                <div className="flex gap-1.5" aria-hidden="true">
                                    <span className="h-1.5 w-1.5 rounded-full bg-ink-800" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-ink-800" />
                                    <span className="h-1.5 w-1.5 rounded-full bg-ink-800" />
                                </div>
                                <span className="font-mono text-[11px] text-ink-300">simulação ilustrativa</span>
                                <span className="w-8" aria-hidden="true" />
                            </div>
                            <div className="relative aspect-[16/10] overflow-hidden p-5 md:p-8">
                                <div className="mx-auto flex h-full max-w-[420px] items-center" aria-hidden="true">
                                    <div className="w-full">
                                        <Mock />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <PillarFloatingCard
                            card={pillar.card}
                            className="mt-4 md:mt-0 md:absolute md:bottom-6 md:left-6 md:w-72"
                        />
                    </Reveal>
                </div>
            </Container>
        </Section>
    );
};
