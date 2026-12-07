import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { casesData } from '../../../../data/cases';

const GOOGLE = "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z";
const _CF = "M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727";

const CLAUDE = "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z";

/** Faixa de tecnologias no rodapé da home (monocromática). Rótulo neutro: sem "parceiro oficial". Fonte dos nomes: rodapé e hero do site atual. */
export const StackStrip: React.FC = () => (
    <Section tone="dark" className="border-t border-white/10 py-10 md:py-12">
        <Container>
            <p className="text-center text-sm text-ink-400">Tecnologias que usamos</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-ink-300">
                <img src="/brand/funnels-logo-white.svg" alt="Funnels" className="h-7 w-auto opacity-70 brightness-0 invert" />
                <span className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d={CLAUDE} fill="currentColor" /></svg>
                    <span className="text-lg font-semibold">Claude</span>
                </span>
                <span className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d={GOOGLE} fill="currentColor" /></svg>
                    <span className="text-lg font-semibold">Google for Startups</span>
                </span>
            </div>
        </Container>
    </Section>
);

const KEYS = ['heineken', 'fmu-virtual', 'cruzeiro-sul', 'lindoya', 'anhembi-morumbi'];

/** Carrossel de cases: logo, título, 2 métricas publicadas na página do case, link. */
export const CasesCarousel: React.FC = () => (
    <Section tone="light">
        <Container>
            <Reveal className="flex flex-wrap items-end justify-between gap-4">
                <Heading level="section" as="h2" className="max-w-[640px] text-inherit">Como empresas conduzem ABM com a RevHackers.</Heading>
                <Link to="/cases" className="text-base font-semibold text-ink-900 underline-offset-4 hover:underline">Ver todos os cases</Link>
            </Reveal>
        </Container>
        <div className="mt-10 flex snap-x snap-mandatory scroll-pl-6 gap-5 overflow-x-auto px-6 pb-4 md:px-[max(2rem,calc((100vw-1180px)/2))]" style={{ scrollbarWidth: 'none' }}>
            {KEYS.map((k) => {
                const c = (casesData as Record<string, { title: string; category: string; logo: string }>)[k];
                if (!c) return null;
                return (
                    <Link key={k} to={`/cases/${k}`} className="grid min-h-[300px] w-[88%] shrink-0 snap-start grid-cols-1 gap-6 rounded-2xl border border-ink-200 p-7 transition-colors hover:border-[#00CC6A] md:w-[760px] md:grid-cols-[1fr_260px]">
                        <div className="flex flex-col justify-between">
                            <div>
                                <div className="flex h-10 items-center"><img src={c.logo} alt={`Logo ${c.title}`} className="max-h-full max-w-[140px] object-contain" /></div>
                                <p className="mt-6 text-2xl font-semibold leading-snug text-ink-900">{c.title}</p>
                                <p className="mt-1 text-sm text-ink-500">{c.category}</p>
                            </div>
                            <span className="mt-6 flex items-center gap-2 text-base font-semibold text-ink-900">Ler o case <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                        </div>
                        <div className="flex flex-col gap-3">
                            {((c as unknown as { metrics?: { value: string; label: string }[] }).metrics || []).slice(0, 2).map((m) => (
                                <div key={m.label} className="flex flex-1 flex-col justify-center rounded-lg border border-ink-200 px-5 py-4">
                                    <p className="text-3xl font-semibold text-ink-900">{m.value}</p>
                                    <p className="text-sm text-ink-500">{m.label}</p>
                                </div>
                            ))}
                        </div>
                    </Link>
                );
            })}
        </div>
    </Section>
);

/** Conteúdo: blog e materiais já existem; webinars e podcasts ficam marcados. */
export const ContentRow: React.FC = () => (
    <Section tone="light" className="pt-0">
        <Container>
            <Reveal><Heading level="section" as="h2" className="max-w-[640px] text-inherit">Conteúdo para quem decide receita.</Heading></Reveal>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
                <Link to="/blog" className="flex min-h-[160px] flex-col justify-between rounded-lg border border-ink-200 p-6 transition-colors hover:border-[#00CC6A]">
                    <p className="text-xl font-semibold text-ink-900">Blog</p>
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">Ler artigos <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                </Link>
                <Link to="/materiais" className="flex min-h-[160px] flex-col justify-between rounded-lg border border-ink-200 p-6 transition-colors hover:border-[#00CC6A]">
                    <p className="text-xl font-semibold text-ink-900">Materiais</p>
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">Ver materiais <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                </Link>
                <div className="flex min-h-[160px] flex-col justify-center rounded-lg border border-dashed border-ink-300 p-6 text-center">
                    <p className="text-sm font-semibold text-ink-700">Webinars e podcasts</p>
                    <p className="mt-1 text-sm text-ink-500">A preencher: só entra com episódios e datas reais.</p>
                </div>
            </div>
        </Container>
    </Section>
);
