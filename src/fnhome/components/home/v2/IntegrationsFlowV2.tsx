import { useEffect, useRef, useState, type RefObject } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Button } from '../../ui/Button';
import { Reveal } from '../../ui/Reveal';

// Copy: LITERAL de components/features/IntegrationHero.tsx (INTEGRATIONS_LIST e textos da seção).
const INTEGRATIONS = [
    { name: 'HubSpot, Salesforce e Pipedrive', cat: 'CRM', desc: 'Implementação e migração alinhadas ao processo real de vendas.' },
    { name: 'Meta & Google Ads', cat: 'Mídia', desc: 'Campanhas com atribuição de receita de ponta a ponta.' },
    { name: 'WhatsApp e E-mail', cat: 'Canais', desc: 'Conversas e cadências registradas na timeline do contato.' },
    { name: 'Dashboards de receita', cat: 'Dados', desc: 'CAC, LTV, churn e velocidade de pipeline na mesma tela.' },
    { name: 'Webhooks & API', cat: 'Desenvolvimento', desc: 'Sistemas internos e legados conectados sem fricção.' },
    { name: 'Agentes de IA', cat: 'IA', desc: 'Qualificação, enriquecimento e follow-up automatizados.' },
];

// Observa visibilidade para pausar os pontos fora da tela (sem re-render por frame).
const useInView = (ref: RefObject<HTMLElement>) => {
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;
        const obs = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
        obs.observe(el);
        return () => obs.disconnect();
    }, [ref]);
    return inView;
};

export const IntegrationsFlowV2 = () => {
    const navigate = useNavigate();
    const listRef = useRef<HTMLDivElement>(null);
    const inView = useInView(listRef);
    const reduced = useReducedMotion();
    const running = inView && !reduced;

    return (
        <Section tone="muted">
            <Container>
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
                    <div className="lg:col-span-5 lg:sticky lg:top-[88px] lg:flex lg:h-[calc(100vh-88px)] lg:items-center lg:self-start">
                        <Reveal>
                            <Eyebrow>Stack conectada</Eyebrow>
                            <Heading level="section" as="h2" className="mt-4 text-left">
                                Integramos as ferramentas que você já usa.
                            </Heading>
                            <p className="mt-5 text-base leading-relaxed text-ink-600">
                                Nada de trocar de stack à força: conectamos CRM, mídia, WhatsApp e
                                sistemas internos em uma operação só, com dados auditáveis.
                            </p>
                            <div className="mt-8">
                                <Button variant="primary" onClick={() => navigate('/metodologia')}>
                                    Conhecer a metodologia
                                    <ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} />
                                </Button>
                            </div>
                        </Reveal>
                    </div>

                    <div className="lg:col-span-7 min-w-0">
                        <Reveal delay={100}>
                            <div ref={listRef} className="relative">
                                <span aria-hidden="true" className="absolute left-3 top-0 bottom-0 w-px bg-ink-300" />
                                <ul className="space-y-4 lg:space-y-24 lg:py-[12vh]">
                                    {INTEGRATIONS.map((item, i) => (
                                        <motion.li key={item.name} className="relative pl-10" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -12% 0px' }} transition={{ duration: 0.5, ease: 'easeOut' }}>
                                            <span
                                                aria-hidden="true"
                                                className="absolute left-3 top-1/2 h-px w-7 bg-ink-300"
                                            />
                                            {running && (
                                                <motion.span
                                                    aria-hidden="true"
                                                    className="absolute left-[9px] top-1/2 -mt-[3px] h-1.5 w-1.5 rounded-full bg-[#00853F]"
                                                    animate={{ x: [0, 24] }}
                                                    transition={{
                                                        duration: 1.4,
                                                        repeat: Infinity,
                                                        ease: 'linear',
                                                        delay: i * 0.35,
                                                    }}
                                                />
                                            )}
                                            <div className="rounded-md border border-ink-100 bg-canvas p-5 transition-colors hover:border-ink-900">
                                                <div className="mb-2 flex items-center justify-between gap-3">
                                                    <span className="rounded-[4px] bg-ink-50 px-2 py-0.5 font-mono text-xs font-semibold text-ink-600">
                                                        {item.cat}
                                                    </span>
                                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#00853F]" strokeWidth={1.75} aria-hidden="true" />
                                                </div>
                                                <Heading level="card" as="h3">
                                                    {item.name}
                                                </Heading>
                                                <p className="mt-1 text-sm leading-relaxed text-ink-600">{item.desc}</p>
                                            </div>
                                        </motion.li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </Container>
        </Section>
    );
};

