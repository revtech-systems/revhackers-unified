import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/shared/SEO';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';
import { Section } from '@/fnhome/components/ui/Section';
import { Container } from '@/fnhome/components/ui/Container';
import { Heading } from '@/fnhome/components/ui/Heading';
import { Eyebrow } from '@/fnhome/components/ui/Eyebrow';
import { Reveal } from '@/fnhome/components/ui/Reveal';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { LogoStrip } from '@/fnhome/components/home/v2/BelkinsExtra';
import { WeekV2 } from '@/fnhome/components/home/v2/WeekV2';
import { FaqV2 } from '@/fnhome/components/home/v2/FaqV2';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';

/** Frentes e passos reais, vindos de /servicos e /servicos/:slug já publicados. */
const FRENTES = [
    { slug: 'ai-operations', t: 'IA no atendimento', d: 'Agentes treinados com o seu playbook qualificam leads, respondem dúvidas e agendam direto na agenda do seu time.', steps: ['Treinamento da IA', 'Setup de fluxos', 'Ativação', 'Passagem ou venda'] },
    { slug: 'ecossistema-crm', t: 'CRM e operação comercial', d: 'Seu CRM (HubSpot, Salesforce ou Pipedrive) estruturado com estágios, automações de follow-up e dashboards.', steps: ['Mapeamento de processos', 'Limpeza de dados', 'Implementação técnica', 'Playbook de vendas'] },
    { slug: 'tracao-midia-paga', t: 'Tração e mídia paga', d: 'Campanhas B2B para as contas que você quer fechar, com rastreamento da origem de cada contrato.', steps: ['Auditoria de contas', 'Setup de rastreamento', 'Lançamento de campanhas', 'Otimização diária'] },
    { slug: 'founder-led-growth', t: 'Founder-led growth', d: 'A autoridade do fundador e o site da empresa como canais de aquisição B2B.', steps: ['Diagnóstico de perfil', 'Linha editorial', 'Produção e distribuição', 'Conversão'] },
];


const G = '#00CC6A';
const line = 'rgba(255,255,255,0.28)';
/** Ilustração de topo de cada frente: SVG simples, estático. */
const FrenteArt = ({ k }: { k: number }) => (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
        {k === 0 && (<g fill="none" strokeWidth="1">
            <rect x="34" y="24" width="104" height="26" rx="13" fill="rgba(255,255,255,0.05)" stroke={line} />
            <rect x="102" y="62" width="104" height="26" rx="13" fill="rgba(0,204,106,0.3)" stroke={G} />
            <circle cx="52" cy="37" r="3" fill="#fff" /><circle cx="64" cy="37" r="3" fill="#fff" opacity=".6" /><circle cx="76" cy="37" r="3" fill="#fff" opacity=".3" />
            <path d="M120 75 H188" stroke="#fff" strokeOpacity=".7" /><path d="M120 75 H160" stroke="#fff" />
            <circle cx="34" cy="98" r="5" fill={G} stroke="none" />
        </g>)}
        {k === 1 && (<g strokeWidth="1">
            <rect x="40" y="76" width="160" height="22" rx="6" fill="rgba(255,255,255,0.04)" stroke={line} />
            <rect x="60" y="48" width="120" height="22" rx="6" fill="rgba(255,255,255,0.06)" stroke={line} />
            <rect x="80" y="20" width="80" height="22" rx="6" fill="rgba(0,204,106,0.35)" stroke={G} />
        </g>)}
        {k === 2 && (<g>
            {[0, 1, 2, 3, 4].map((n) => (<rect key={n} x={44 + n * 36} y={96 - (n + 1) * 15} width="20" height={(n + 1) * 15} rx="4" fill={n === 4 ? G : 'rgba(255,255,255,0.14)'} />))}
            <path d="M44 84 L80 72 L116 62 L152 44 L188 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="3 4" />
        </g>)}
        {k === 3 && (<g fill="none" stroke={line} strokeWidth="1">
            <circle cx="120" cy="60" r="16" fill="rgba(0,204,106,0.3)" stroke={G} />
            {[[50, 28], [190, 28], [50, 94], [190, 94]].map(([x, y], i) => (<g key={i}><path d={`M120 60 L${x} ${y}`} /><circle cx={x} cy={y} r="7" fill="rgba(255,255,255,0.06)" /></g>))}
        </g>)}
    </svg>
);

const ServicosFn = () => (
    <div className="min-h-screen bg-white">
        <SEO
            title="Serviços"
            description="IA no atendimento, CRM, mídia paga e founder-led growth, conduzidos pela RevHackers dentro da sua operação B2B."
            canonical="https://revhackers.com.br/servicos"
        />
        <Header />
        <main>
            <PageHero
                title={<>Quatro frentes, uma operação de <span className="text-[#00CC6A]">ABM</span> rodando junto.</>}
                sub="Estratégia, execução e rotina semanal conduzidas pela RevHackers, dentro do seu CRM e com a sua aprovação."
            />
            <LogoStrip />

            <Section tone="light">
                <Container>
                    <Reveal className="mx-auto max-w-[760px] text-center">
                        <Eyebrow>O que fazemos</Eyebrow>
                        <Heading level="section" as="h2" className="mt-4 text-inherit">Cada frente com passos claros.</Heading>
                    </Reveal>
                    <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2 md:gap-6">
                        {FRENTES.map((f, n) => (
                            <Reveal key={f.slug} className="h-full">
                                <div className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-black p-3 text-white">
                                    <div className="relative h-[150px] overflow-hidden rounded-xl border border-white/10 md:h-[170px]" style={{ background: 'linear-gradient(180deg, rgba(0,204,106,0.28) 0%, rgba(0,204,106,0.06) 45%, #0b0b0b 100%)' }}>
                                        <FrenteArt k={n} />
                                    </div>
                                    <div className="flex flex-1 flex-col px-4 pb-5 pt-5 md:px-5">
                                        <p className="text-sm font-semibold text-[#00CC6A]">Frente {n + 1}</p>
                                        <h3 className="mt-1 text-2xl font-bold leading-tight tracking-tight text-white">{f.t}</h3>
                                        <p className="mt-2 text-base leading-relaxed text-ink-300">{f.d}</p>
                                        <ul className="mt-4 flex flex-wrap gap-2">
                                            {f.steps.map((st) => (
                                                <li key={st} className="rounded-full border border-white/15 px-3 py-1 text-xs text-ink-200">{st}</li>
                                            ))}
                                        </ul>
                                        <Link to={`/servicos/${f.slug}`} className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-white underline-offset-4 hover:underline">
                                            Ver detalhes <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                                        </Link>
                                    </div>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </Container>
            </Section>

            <WeekV2 />
            <FaqV2 />
            <FinalCtaV2 />
        </main>
        <Footer dark />
    </div>
);

export default ServicosFn;
