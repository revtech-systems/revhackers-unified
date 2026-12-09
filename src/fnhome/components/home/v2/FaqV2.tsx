import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { expandCollapse } from '../../../lib/motion';
import { cn } from '../../../lib/cn';
import { FAQS } from './FaqV2.data';

export const FaqV2 = () => {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <Section tone="muted" id="faq">
            <Container>
                <div className="mx-auto max-w-[800px]">
                    <div className="mb-14 text-center">
                        <Eyebrow className="mb-6">Perguntas frequentes</Eyebrow>
                        <Heading level="section" className="text-center mb-6">
                            Tudo o que você precisa saber.
                        </Heading>
                    </div>

                    <div className="flex flex-col gap-3">
                        {FAQS.map((faq, i) => {
                            const open = openFaq === i;
                            const panelId = `faq-panel-${i}`;
                            const buttonId = `faq-button-${i}`;
                            return (
                                <Reveal key={faq.q} delay={i * 50}>
                                    <div
                                        className={cn(
                                            'overflow-hidden rounded-md border bg-canvas transition-colors duration-200',
                                            open ? 'border-ink-900' : 'border-ink-100 hover:border-ink-500',
                                        )}
                                    >
                                        <Heading level="card" as="h3" className="m-0">
                                            <button
                                                id={buttonId}
                                                type="button"
                                                aria-expanded={open}
                                                aria-controls={panelId}
                                                onClick={() => setOpenFaq(open ? null : i)}
                                                className="flex w-full items-center justify-between gap-4 rounded-md px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink-900 md:px-7 md:py-6"
                                            >
                                                {faq.q}
                                                <span
                                                    aria-hidden="true"
                                                    className={cn(
                                                        'grid h-8 w-8 shrink-0 place-items-center rounded-md border transition-transform duration-200',
                                                        open
                                                            ? 'rotate-45 border-ink-900 bg-ink-900 text-white'
                                                            : 'border-ink-100 text-ink-600',
                                                    )}
                                                >
                                                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                                                </span>
                                            </button>
                                        </Heading>
                                        <AnimatePresence initial={false}>
                                            {open && (
                                                <motion.div
                                                    id={panelId}
                                                    role="region"
                                                    aria-labelledby={buttonId}
                                                    variants={expandCollapse}
                                                    initial="collapsed"
                                                    animate="expanded"
                                                    exit="collapsed"
                                                    className="overflow-hidden"
                                                >
                                                    <div className="border-t border-ink-100 px-6 pb-6 pt-5 text-base leading-[1.7] text-ink-600 md:px-7 md:pb-7">
                                                        {faq.a}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </Reveal>
                            );
                        })}
                    </div>
                </div>
            </Container>
        </Section>
    );
};

