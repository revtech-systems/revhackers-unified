import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Button } from '../../ui/Button';

/** Hero da home: título, CTAs e fluxo animado de cadência com CRM (simulação ilustrativa). */
export const HeroV2: React.FC = () => {
    const navigate = useNavigate();

    return (
        <Section tone="dark" className="pt-28 pb-12 md:pt-36 md:pb-16" style={{ background: '#000' }}>
            <Container>
                <div className="flex max-w-[1180px] flex-col items-start text-left">
                    <Heading
                        level="display"
                        as="h1"
                        className="text-left text-inherit text-[36px] font-extrabold leading-[1.1] tracking-[-0.02em] md:text-[72px] md:leading-[1.04]"
                    >
                            Mais reuniões com<br className="md:hidden" />{' '}as contas<br className="md:hidden" />{' '}que importam,<br className="md:hidden" />{' '}em <span className="text-[#00CC6A]">90 dias</span>.
                        
                    </Heading>
                    <p className="mt-8 max-w-[640px] text-lg leading-relaxed text-ink-300 md:text-xl">
                        Implementamos a máquina de vendas: automações e outreach hiper personalizado
                        com IA, dentro do seu CRM, para colocar seus executivos na mesa das maiores contas do seu setor.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button variant="primary" onClick={() => navigate('/booking')}>
                            Agendar diagnóstico de 30 minutos
                        </Button>
                        <Button variant="secondary" onClick={() => navigate('/metodologia')}>
                            Ver como funciona
                        </Button>
                    </div>
                </div>

            </Container>
        </Section>
    );
};
