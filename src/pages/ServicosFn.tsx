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
                    <div className="mt-12 space-y-5 md:mt-16 md:space-y-6">
                        {FRENTES.map((f, n) => (
                            <Reveal key={f.slug}>
                                <div className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-6 md:p-10">
                                    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(40% 60% at 100% 0%, rgba(0,204,106,0.07), transparent 70%)' }} />
                                    <div className="relative grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
                                        <div>
                                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#00CC6A] text-sm font-semibold text-black">{n + 1}</span>
                                            <h3 className="mt-5 text-[26px] font-bold leading-tight tracking-tight text-black md:text-3xl">{f.t}</h3>
                                            <p className="mt-3 text-lg leading-relaxed text-ink-600">{f.d}</p>
                                            <Link to={`/servicos/${f.slug}`} className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-black underline-offset-4 hover:underline">
                                                Ver detalhes <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                                            </Link>
                                        </div>
                                        <ol className="relative grid gap-3 sm:grid-cols-2">
                                            {f.steps.map((st, k) => (
                                                <li key={st} className="flex items-center gap-4 rounded-xl border border-black/10 bg-[#f7f7f5] p-4 md:p-5">
                                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black text-xs font-semibold text-[#00CC6A]">{k + 1}</span>
                                                    <span className="text-base font-semibold leading-snug text-black">{st}</span>
                                                </li>
                                            ))}
                                        </ol>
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
