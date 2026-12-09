import * as React from 'react';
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
/** Carrossel: cada slide mostra o logo do cliente com o depoimento daquela empresa.
 *  So entram cases com depoimento visivel em producao (sem numeros pendentes de liberacao).
 *  Cruzeiro do Sul fica de fora: o depoimento tem percentuais ainda nao liberados. */
const DEPO_KEYS = ['fmu-virtual', 'anhembi-morumbi', 'bldn', 'placlux', 'toefl'];
type Slide = { quote: string; author: string; role: string; image?: string; logo: string; company: string };
type CaseRec = { title: string; logo: string; quote?: string; author?: string; role?: string; authorImage?: string };

const DepoCarousel: React.FC<{ slides: Slide[] }> = ({ slides }) => {
    const [i, setI] = React.useState(0);
    const [paused, setPaused] = React.useState(false);
    React.useEffect(() => {
        if (paused || slides.length < 2) return;
        if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const t = window.setInterval(() => setI((v) => (v + 1) % slides.length), 5000);
        return () => window.clearInterval(t);
    }, [paused, slides.length]);
    return (
        <figure
            className="rounded-3xl border border-white/15 bg-black/60 p-7"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            aria-roledescription="carrossel"
            aria-label="Depoimentos de clientes"
        >
            <div className="grid" aria-live="polite">
                {slides.map((s, k) => (
                    <div
                        key={s.company}
                        aria-hidden={k !== i}
                        className={`col-start-1 row-start-1 flex flex-col justify-center transition-opacity duration-700 ease-out ${k === i ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                    >
                        <div className="flex h-12 items-center justify-center">
                            <span className="flex h-12 items-center justify-center rounded-xl bg-white px-4">
                                <img src={LOGO_BOX[s.logo]?.src || s.logo} alt={`Logo ${s.company}`} className="max-h-7 max-w-[140px] object-contain" />
                            </span>
                        </div>
                        <blockquote className="mt-5 text-base leading-relaxed text-white">“{s.quote}”</blockquote>
                        <figcaption className="mt-4 flex items-center gap-3 text-sm">
                            {s.image ? <img src={s.image} alt={`Foto de ${s.author}`} className="h-10 w-10 rounded-full object-cover object-top" /> : null}
                            <span className="text-ink-300"><span className="block font-semibold text-white">{s.author}</span>{s.role}</span>
                        </figcaption>
                    </div>
                ))}
            </div>
            <div className="mt-6 flex justify-center gap-2 border-t border-white/10 pt-5">
                {slides.map((s, k) => (
                    <button
                        key={s.company}
                        type="button"
                        aria-label={`Depoimento ${k + 1} de ${slides.length}: ${s.company}`}
                        aria-current={k === i}
                        onClick={() => setI(k)}
                        className={`h-1.5 rounded-full transition-all ${k === i ? 'w-6 bg-[#00CC6A]' : 'w-1.5 bg-white/25 hover:bg-white/50'}`}
                    />
                ))}
            </div>
        </figure>
    );
};

export const FinalCtaV2 = () => {
    const navigate = useNavigate();
    const cases = casesData as Record<string, CaseRec>;
    const slides = React.useMemo<Slide[]>(() => {
        const list: Slide[] = [{
            quote: 'Contratei a RevHackers e o Giulliano fez um excelente trabalho. Criou nossa máquina de prospecção com IA e já nos gerou reuniões nos primeiros 30 dias.',
            author: 'Daniel Lestinge',
            role: 'CEO, BlueForecast',
            image: '/uploads/daniel-lestinge.png',
            logo: cases['blueforecast']?.logo || '',
            company: 'BlueForecast',
        }];
        DEPO_KEYS.forEach((k) => {
            const c = cases[k];
            // PlacLux: authorImage no cadastro e a foto da BLDN (dado duplicado), entao o slide vai sem foto.
            if (c && c.quote && c.author) list.push({ quote: c.quote, author: c.author, role: c.role || '', image: k === 'placlux' ? undefined : c.authorImage, logo: c.logo, company: c.title });
        });
        return list;
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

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
                            <DepoCarousel slides={slides} />
                        </div>
                    </div>
                </Reveal>
            </Container>
        </Section>
    );
};
