import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Button } from '../../ui/Button';
import { CadenceFlow } from './hero/CadenceFlow';
import { HeroDeliverables } from './hero/HeroDeliverables';
import { HeroTeam } from './hero/HeroTeam';
import { HeroLogos } from './hero/HeroLogos';

/** Hero da home: título, CTAs e fluxo animado de cadência com CRM (simulação ilustrativa). */
export const HeroV2: React.FC = () => {
    const navigate = useNavigate();
    // Previews de direção: ?hero=a | ?hero=b (remover antes de produção).
    const variant = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('hero') : null;

    return (
        <Section tone="dark" className="pt-28 pb-12 md:pt-36 md:pb-16">
            <Container>
                <div className="mx-auto flex max-w-[1180px] flex-col items-center text-center">
                    <Heading
                        level="display"
                        as="h1"
                        className="text-inherit text-[38px] font-extrabold leading-[1.12] tracking-[0] md:text-[50px] md:leading-[1.12]"
                    >
                        {variant === 'b' ? (<>
                        <span className="sr-only">Mais reuniões com as contas que importam, em 90 dias.</span>
                        <span className="hidden md:block" aria-hidden="true">
                            <span className="block">Mais reuniões com as contas</span>
                            <span className="block">que importam, em <span className="text-[#00CC6A]">90 dias</span>.</span>
                        </span>
                        <span className="block md:hidden" aria-hidden="true">
                            <span className="block text-[36px]">Mais reuniões com</span>
                            <span className="block text-[36px]">as contas que</span>
                            <span className="block text-[36px]">importam, em</span>
                            <span className="block text-[36px]"><span className="text-[#00CC6A]">90 dias</span>.</span>
                        </span></>) : (<>
                    <span className="sr-only">Sua máquina de prospecção ABM com IA, rodando em 90 dias.</span>
                        <span className="hidden md:block" aria-hidden="true">
                            <span className="block">Sua máquina de prospecção ABM com IA,</span>
                            <span className="block">rodando em <span className="text-[#00CC6A]">90 dias</span>.</span>
                        </span>
                        <span className="block md:hidden" aria-hidden="true">
                            <span className="block text-[38px]">Sua máquina de</span>
                            <span className="block text-[34px]">prospecção ABM</span>
                            <span className="block text-[30px]">com IA, rodando</span>
                            <span className="block text-[26px]">em <span className="text-[#00CC6A]">90 dias</span>.</span>
                        </span></>)}
                    </Heading>
                    <p className="mt-6 max-w-[700px] text-lg leading-relaxed text-ink-300 md:text-xl">
                        Construímos a engenharia de GTM e ABM dentro do seu CRM para colocar
                        seus executivos na mesa das maiores contas do seu setor.
                    </p>
                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                        <Button variant="primary" onClick={() => navigate('/booking')}>
                            Agendar diagnóstico de 30 minutos
                            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                        </Button>
                        <Button variant="secondary" onClick={() => navigate('/metodologia')}>
                            Ver como funciona
                            <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                        </Button>
                    </div>
                </div>

                {variant === 'a' && (<><HeroDeliverables /><HeroLogos /></>)}
                {variant === 'b' && (<>
                    <p className="mt-8 text-center text-[13px] text-ink-300">
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 px-3.5 py-1.5">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#00CC6A]" />
                            Operação conduzida por Giulliano Alves, fundador, com agentes de IA
                        </span>
                    </p>
                    <HeroLogos /></>)}
                {variant !== 'a' && variant !== 'b' && (
                    <div className="mt-12 md:mt-16">
                        <CadenceFlow />
                    </div>
                )}
            </Container>
        </Section>
    );
};
