import React from 'react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Eyebrow } from '../../ui/Eyebrow';
import { Reveal, StaggerContainer, StaggerItem } from '../../ui/Reveal';

interface TeamCard {
  title: string;
  items: string[];
}

/** Públicos atendidos, derivados da copy de serviços e metodologia do site. */
const TEAMS: readonly TeamCard[] = [
  {
    title: 'Para o fundador',
    items: [
      'Operação comercial que não depende dele',
      'Previsibilidade de receita',
      'Decisão por dados, não por feeling',
    ],
  },
  {
    title: 'Para vendas',
    items: [
      'Pipeline limpo e priorizado',
      'Follow-up automático',
      'Reunião de pipeline com dados',
    ],
  },
  {
    title: 'Para marketing',
    items: [
      'Origem e atribuição claras',
      'Mídia conectada ao CRM',
      'ROI auditável por canal',
    ],
  },
  {
    title: 'Para CS e operações',
    items: [
      'Handoff sem perda de contexto',
      'Dados unificados do cliente',
      'Rotina registrada no CRM',
    ],
  },
];

export const TeamsV2: React.FC = () => (
  <Section tone="light">
    <Container>
      <Reveal className="mx-auto max-w-[760px] text-center">
        <Eyebrow>Para quem é</Eyebrow>
        <Heading level="section" as="h2" className="mt-4">
          Feito para quem carrega a meta.
        </Heading>
      </Reveal>

      <StaggerContainer className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {TEAMS.map((team) => (
          <StaggerItem key={team.title} className="h-full">
            <article className="flex h-full flex-col gap-6 border-t border-ink-100 pt-6">
              <Heading level="card" as="h3">
                {team.title}
              </Heading>
              <ul className="flex flex-col gap-3">
                {team.items.map((item) => (
                  <li key={item} className="text-sm leading-relaxed text-ink-600">
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Container>
  </Section>
);
