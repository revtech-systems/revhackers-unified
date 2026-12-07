import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { EASE_PREMIUM } from '../../../lib/motion';
import { ASSETS } from '../../../constants/assets';
import { PropostaMock } from './hero/PropostaMock';
import { QualificarMock } from './hero/QualificarMock';
import { AtenderMock } from './hero/AtenderMock';

/** Logo inline no headline; se o asset falhar, cai para "RevHackers" em verde. */
const WeekLogo = () => {
    const [ok, setOk] = useState(true);
    if (!ok) return <span className="text-[#00CC6A]">RevHackers</span>;
    return (
        <img
            src={ASSETS.logoWhite}
            alt="RevHackers"
            onError={() => setOk(false)}
            className="mx-0.5 inline h-[0.82em] w-auto select-none align-baseline"
            draggable={false}
        />
    );
};

const STEPS = [
    {
        label: 'CRM no centro',
        title: 'Pipeline visível de ponta a ponta',
        text: 'Marketing, vendas e CS no mesmo banco de dados. Nenhum lead se perde.',
        mock: 'proposta',
        tabLabel: 'simulação · pipeline',
    },
    {
        label: 'IA na operação',
        title: 'Qualificação automática, 24/7',
        text: 'Agentes de IA fazem as primeiras perguntas, dão score e preparam o handoff.',
        mock: 'qualificar',
        tabLabel: 'simulação · qualificação',
    },
    {
        label: 'Rotina comercial',
        title: 'Follow-up que não depende de memória',
        text: 'WhatsApp, e-mail e tarefas disparados por automação, com tudo registrado.',
        mock: 'atender',
        tabLabel: 'simulação · conversa',
    },
] as const;

const MOCK_COMPONENTS = {
    proposta: PropostaMock,
    qualificar: QualificarMock,
    atender: AtenderMock,
} as const;

export const WeekV2 = () => {
    const [active, setActive] = useState(0);
    const reduced = useReducedMotion();
    const step = STEPS[active];
    const Mock = MOCK_COMPONENTS[step.mock];

    return (
        <Section tone="dark">
            <Container>
                <Reveal className="mx-auto max-w-[760px] text-center">
                    <Eyebrow>DEPOIS DA INSTALAÇÃO</Eyebrow>
                    <Heading level="section" as="h2" className="mt-4 text-inherit">
                        Sua operação, com a <WeekLogo /> rodando.
                    </Heading>
                </Reveal>

                <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                    <div className="lg:col-span-4 min-w-0">
                        <ol className="border-t border-ink-800">
                            {STEPS.map((s, i) => {
                                const isActive = i === active;
                                return (
                                    <li key={s.label} className="border-b border-ink-800">
                                        <button
                                            type="button"
                                            aria-pressed={isActive}
                                            onClick={() => setActive(i)}
                                            className={`relative w-full cursor-pointer rounded-md px-4 py-5 text-left transition-opacity duration-300 ${
                                                isActive ? 'text-white' : 'text-ink-300 opacity-85 hover:opacity-100'
                                            }`}
                                        >
                                            {isActive && (
                                                <motion.span
                                                    layoutId="week-v2-active"
                                                    aria-hidden="true"
                                                    className="absolute inset-0 rounded-md bg-white/[0.06]"
                                                    transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 30 }}
                                                />
                                            )}
                                            <span className="relative mb-1 block font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-ink-300">
                                                {s.label}
                                            </span>
                                            <Heading level="card" as="h3" className="relative text-inherit">
                                                {s.title}
                                            </Heading>
                                            <p className="relative mt-1 text-sm leading-relaxed text-ink-300">{s.text}</p>
                                        </button>
                                    </li>
                                );
                            })}
                        </ol>
                    </div>

                    <div className="lg:col-span-8 min-w-0">
                        <Reveal delay={100}>
                            <div className="overflow-hidden rounded-md border border-ink-800 bg-[#111111]">
                                <div className="flex h-8 items-center justify-between border-b border-ink-800 px-4">
                                    <div className="flex gap-1.5" aria-hidden="true">
                                        <span className="h-1.5 w-1.5 rounded-full bg-ink-800" />
                                        <span className="h-1.5 w-1.5 rounded-full bg-ink-800" />
                                        <span className="h-1.5 w-1.5 rounded-full bg-ink-800" />
                                    </div>
                                    <span className="truncate font-mono text-[11px] text-ink-300">{step.tabLabel}</span>
                                    <span className="w-8" aria-hidden="true" />
                                </div>
                                <div className="relative aspect-[16/9] overflow-hidden bg-ink-900 p-6 md:p-10">
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.div
                                            key={active}
                                            initial={{ opacity: 0, scale: 0.98 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0 }}
                                            transition={reduced ? { duration: 0 } : { duration: 0.4, ease: EASE_PREMIUM }}
                                            className="mx-auto flex h-full max-w-[460px] items-center"
                                        >
                                            <div className="w-full">
                                                <Mock />
                                            </div>
                                        </motion.div>
                                    </AnimatePresence>
                                </div>
                            </div>
                        </Reveal>
                    </div>
                </div>
            </Container>
        </Section>
    );
};
