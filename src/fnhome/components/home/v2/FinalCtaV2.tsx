import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Button } from '../../ui/Button';
import { Reveal } from '../../ui/Reveal';

export const FinalCtaV2 = () => {
    const navigate = useNavigate();

    return (
        <Section tone="dark" className="py-24 md:py-32">
            <Container className="max-w-[880px] text-center">
                <Reveal>
                    <Eyebrow className="mb-4">Próximo passo</Eyebrow>
                    <Heading level="section" className="mb-5 text-inherit">
                        Sua operação rodando como um sistema.{' '}
                        <span className="text-ink-300">Sem ferramentas soltas.</span>
                    </Heading>
                    <p className="mx-auto mb-10 max-w-[560px] text-base leading-relaxed text-ink-300 md:text-lg">
                        Diagnóstico gratuito de 30 minutos: olhamos a sua operação e apontamos
                        onde a receita está vazando.
                    </p>
                    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
                        <Button variant="primary" onClick={() => navigate('/booking')}>
                            Agendar diagnóstico
                            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                        </Button>
                        <Button variant="secondary" onClick={() => navigate('/metodologia')}>
                            Ver metodologia
                        </Button>
                    </div>
                    <p className="mt-8 text-xs text-ink-300">
                        Diagnóstico gratuito · 30 minutos · Sem compromisso
                    </p>
                </Reveal>
            </Container>
        </Section>
    );
};
