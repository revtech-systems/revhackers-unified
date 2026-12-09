import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { PAIN_POINTS } from './BeforeAfterV2.data';

/** Diagnóstico: as quatro dores que a instalação resolve. */
export const BeforeAfterV2 = () => (
    <Section tone="light">
        <Container>
            <Reveal>
                <div className="mb-12 mx-auto max-w-[760px] text-center">
                    <Eyebrow className="mb-5">O diagnóstico</Eyebrow>
                    <Heading level="section" className="text-center mb-5">
                        Você não tem um problema de ferramenta.
                    </Heading>
                    <p className="text-lg leading-relaxed text-ink-600">
                        Você tem um problema de vazamento de receita.
                    </p>
                </div>
            </Reveal>
            <div className="grid gap-4 md:grid-cols-2">
                {PAIN_POINTS.map((pain, i) => (
                    <Reveal key={pain.title} delay={i * 60}>
                        <div className="h-full rounded-md border border-ink-100 bg-canvas p-6 md:p-7">
                            <Heading level="card" as="h3" className="mb-2">
                                {pain.title}
                            </Heading>
                            <p className="text-sm leading-relaxed text-ink-600">{pain.desc}</p>
                        </div>
                    </Reveal>
                ))}
            </div>
        </Container>
    </Section>
);
