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
import { HeroLogos } from '@/fnhome/components/home/v2/hero/HeroLogos';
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
                sub="Estratégia, execução e rotina semanal conduzidas por especialistas, dentro do seu CRM e com a sua aprovação."
            />
            <Section tone="dark" className="pt-0 md:pt-0"><Container><HeroLogos /></Container></Section>

            <Section tone="light">
                <Container>
                    <Reveal className="max-w-[720px]">
                        <Eyebrow>O que fazemos</Eyebrow>
                        <Heading level="section" as="h2" className="mt-4 text-inherit">Cada frente com passos claros.</Heading>
                    </Reveal>
                    <div className="mt-12">
                        {FRENTES.map((f, n) => (
                            <Reveal key={f.slug}>
                                <div className="grid gap-8 border-t border-ink-200 py-10 md:grid-cols-[1fr_1fr] md:gap-16 md:py-14">
                                    <div>
                                        <p className="text-sm text-ink-500">Frente {n + 1}</p>
                                        <h3 className="mt-2 text-3xl font-semibold leading-tight text-ink-900">{f.t}</h3>
                                        <p className="mt-4 text-lg leading-relaxed text-ink-600">{f.d}</p>
                                        <Link to={`/servicos/${f.slug}`} className="mt-6 inline-flex items-center gap-2 text-base font-semibold text-ink-900 underline-offset-4 hover:underline">
                                            Ver detalhes <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
                                        </Link>
                                    </div>
                                    <ol>
                                        {f.steps.map((s, k) => (
                                            <li key={s} className="flex items-baseline gap-5 border-b border-ink-200 py-4 first:pt-0">
                                                <span className="w-8 text-2xl font-light text-ink-300">{String(k + 1).padStart(2, '0')}</span>
                                                <span className="text-lg font-semibold text-ink-900">{s}</span>
                                            </li>
                                        ))}
                                    </ol>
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
