import { LOGO_BOX } from '@/data/logoBoxes';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Button } from '../../ui/Button';
import { Reveal } from '../../ui/Reveal';
import { casesData } from '../../../../data/cases';

const LEVA = [
    'As 3 maiores perdas entre lead, reunião e venda',
    'O que consertar primeiro, em ordem de impacto',
    'Plano de 90 dias com meta de receita',
];
const LOGOS = ['fmu-virtual', 'anhembi-morumbi', 'cruzeiro-sul', 'bldn', 'placlux', 'toefl'];

export const FinalCtaV2 = () => {
    const navigate = useNavigate();
    const cases = casesData as Record<string, { title: string; logo: string }>;

    return (
        <Section tone="dark" className="keep-glow py-24 md:py-32" style={{ backgroundImage: 'radial-gradient(60% 70% at 85% 0%, rgba(0,204,106,0.16), transparent 70%)' }}>
            <Container>
                <Reveal>
                    <div className="grid items-center gap-12 lg:grid-cols-2">
                        <div>
                            <Eyebrow className="mb-4">Próximo passo</Eyebrow>
                            <Heading level="section" className="mb-5 text-inherit !text-center">
                                Sua máquina de prospecção com IA, gerando reuniões com as contas certas.
                            </Heading>
                            <p className="mb-8 max-w-[520px] text-base leading-relaxed text-ink-300 md:text-lg">
                                Diagnóstico gratuito de 30 minutos: olhamos a sua operação e apontamos onde a receita está vazando.
                            </p>
                            <div className="mb-8 flex items-center gap-4">
                                <img src="/uploads/giulliano-founder-square.png" alt="Giulliano Alves, fundador da RevHackers" className="h-16 w-16 rounded-full object-cover ring-2 ring-[#00CC6A]" />
                                <p className="text-sm leading-relaxed text-ink-300">
                                    <span className="block font-semibold text-white">Eu mesmo conduzo seu diagnóstico.</span>
                                    Giulliano Alves, fundador, com agentes de IA na operação.
                                </p>
                            </div>
                            <div className="flex flex-col gap-4 sm:flex-row">
                                <Button variant="primary" onClick={() => navigate('/booking')}>
                                    Agendar diagnóstico de 30 minutos
                                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                                </Button>
                                <Button variant="secondary" onClick={() => navigate('/metodologia')}>
                                    Ver metodologia
                                </Button>
                            </div>
                        </div>
                        <div className="space-y-5">
                            <div className="rounded-3xl border border-white/15 bg-black/60 p-7">
                                <p className="text-sm font-semibold text-[#00CC6A]">O que você leva da sessão</p>
                                <ul className="mt-4 space-y-3">
                                    {LEVA.map((x) => (
                                        <li key={x} className="flex items-start gap-3 text-base leading-relaxed text-white">
                                            <Check className="mt-1 h-4 w-4 shrink-0 text-[#00CC6A]" strokeWidth={2} />
                                            {x}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <figure className="rounded-3xl border border-white/15 bg-black/60 p-7">
                                <blockquote className="text-base leading-relaxed text-white">
                                    “Contratei a RevHackers e o Giulliano fez um excelente trabalho. Criou nossa máquina de prospecção com IA e já nos gerou reuniões nos primeiros 30 dias.”
                                </blockquote>
                                <figcaption className="mt-4 flex items-center gap-3 text-sm">
                                    <img src="/uploads/daniel-lestinge.png" alt="Foto de Daniel Lestinge" className="h-10 w-10 rounded-full object-cover object-top" />
                                    <span className="text-ink-300"><span className="block font-semibold text-white">Daniel Lestinge</span>CEO, BlueForecast</span>
                                </figcaption>
                                <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/10 pt-5">
                                    {LOGOS.map((k) => cases[k] ? (
                                        <div key={k} className="flex h-12 items-center justify-center rounded-xl bg-white px-2">
                                            <img src={LOGO_BOX[cases[k].logo]?.src || cases[k].logo} alt={`Logo ${cases[k].title}`} className="max-h-7 max-w-full object-contain" />
                                        </div>
                                    ) : null)}
                                </div>
                            </figure>
                        </div>
                    </div>
                </Reveal>
            </Container>
        </Section>
    );
};
