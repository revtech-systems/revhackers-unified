import React from 'react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Eyebrow } from '../../ui/Eyebrow';
import { Reveal, StaggerContainer, StaggerItem } from '../../ui/Reveal';
import { FEATURE_GRID } from './FeatureGridV2.data';

export const FeatureGridV2: React.FC = () => (
  <Section tone="muted" id="features-grid">
    <Container>
      <Reveal className="mx-auto max-w-[760px] text-center">
        <Eyebrow>O que instalamos para você</Eyebrow>
        <Heading level="section" as="h2" className="text-center">
          A engenharia de receita, peça por peça.
        </Heading>
      </Reveal>

      <StaggerContainer className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURE_GRID.map((feature) => (
          <StaggerItem key={feature.id} className="h-full">
            <article className="flex h-full flex-col gap-3 border-t border-ink-100 pt-6">
              <Heading level="card" as="h3">
                {feature.title}
              </Heading>
              <p className="text-sm leading-relaxed text-ink-600">{feature.description}</p>
            </article>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </Container>
  </Section>
);
