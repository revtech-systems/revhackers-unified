import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal, StaggerContainer, StaggerItem } from '../../ui/Reveal';

/** Os três marcos do ciclo inicial de 90 dias (mesma estrutura da FAQ). */
const MARCOS = [
    {
        name: 'Diagnóstico',
        text: 'Mapeamos funil, dados, ferramentas e o ponto onde a receita vaza, junto com o seu time.',
        deliver: 'Diagnóstico e plano de 90 dias',
    },
    {
        name: 'Fundação',
        text: 'Desenhamos e instalamos CRM, rastreio e automações dentro do seu ambiente, com especialistas na conta.',
        deliver: 'Ecossistema de receita funcionando',
    },
    {
        name: 'Escala',
        text: 'Operamos ao lado do seu time, ajustamos toda semana e passamos a rotina quando ela anda sozinha.',
        deliver: 'Operação rodando e time treinado',
    },
] as const;

export const WeekV2 = () => (
    <Section tone="dark">
        <Container>
            <Reveal className="mx-auto max-w-[760px] text-center">
                <Eyebrow>Como conduzimos</Eyebrow>
                <Heading level="section" as="h2" className="mt-4 text-inherit">
                    Três marcos em 90 dias, com especialista ao seu lado.
                </Heading>
            </Reveal>

            <StaggerContainer className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
                {MARCOS.map((m, i) => (
                    <StaggerItem key={m.name} className="h-full">
                        <div className="flex h-full flex-col gap-3 border-t border-ink-800 pt-6">
                            <p className="text-sm font-semibold text-[#00CC6A]">Marco {i + 1}</p>
                            <Heading level="card" as="h3" className="text-inherit">
                                {m.name}
                            </Heading>
                            <p className="text-sm leading-relaxed text-ink-300">{m.text}</p>
                            <p className="mt-auto pt-2 text-sm text-white">
                                <span className="text-ink-300">Entregável: </span>
                                {m.deliver}
                            </p>
                        </div>
                    </StaggerItem>
                ))}
            </StaggerContainer>
        </Container>
    </Section>
);
