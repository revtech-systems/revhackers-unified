import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Button } from '../../ui/Button';
import { DUR, EASE_PREMIUM, springLayout } from '../../../lib/motion';
import { HERO_AUTOADVANCE_MS, HERO_TABS, type HeroTabId } from './hero/tabs.data';
import { useStepper } from './hero/useStepper';
import { ProductWindow } from './hero/ProductWindow';
import { CaptarMock } from './hero/CaptarMock';
import { QualificarMock } from './hero/QualificarMock';
import { AtenderMock } from './hero/AtenderMock';
import { PropostaMock } from './hero/PropostaMock';
import { FecharMock } from './hero/FecharMock';
import { WORKFLOW_CYCLE_MS, WorkflowCanvas } from '../WorkflowCanvas';

const MOCKS: Record<Exclude<HeroTabId, 'visao'>, React.FC> = {
    captacao: CaptarMock,
    qualificacao: QualificarMock,
    conversa: AtenderMock,
    proposta: PropostaMock,
    fechado: FecharMock,
};


/**
 * Hero da Home v2: texto centralizado e janela de produto com cinco etapas do funil.
 * A janela se autoavança; pausa com hover/foco, fora do viewport e com reduced motion.
 */
export const HeroV2: React.FC = () => {
    const navigate = useNavigate();
    const reduced = useReducedMotion();
    const windowRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const inView = useInView(windowRef, { amount: 0.2 });
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);

    const paused = !!reduced || !inView || hovered || focused;
    // Visão geral dura exatamente 1 ciclo do canvas; ao fim, avança sozinha.
    const getTabMs = useCallback(
        (i: number) => (HERO_TABS[i].id === 'visao' ? WORKFLOW_CYCLE_MS : HERO_AUTOADVANCE_MS),
        []
    );
    const { active, select, manual } = useStepper(HERO_TABS.length, getTabMs, paused);
    const showProgress = !reduced && !manual;
    const tab = HERO_TABS[active];
    const activeMs = tab.id === 'visao' ? WORKFLOW_CYCLE_MS : HERO_AUTOADVANCE_MS;
    const Mock = tab.id === 'visao' ? null : MOCKS[tab.id];

    // Direção da transição entre etapas (loop 5→0 conta como avanço).
    const prevActive = useRef(0);
    const stepDir =
        active === 0 && prevActive.current === HERO_TABS.length - 1
            ? 1
            : active >= prevActive.current
              ? 1
              : -1;
    useEffect(() => {
        prevActive.current = active;
    }, [active]);

    const handleBlur = useCallback((e: React.FocusEvent<HTMLDivElement>) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        setFocused(false);
    }, []);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
        const last = HERO_TABS.length - 1;
        let next: number | null = null;
        if (e.key === 'ArrowRight') next = active === last ? 0 : active + 1;
        else if (e.key === 'ArrowLeft') next = active === 0 ? last : active - 1;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = last;
        if (next === null) return;
        e.preventDefault();
        select(next);
        tabRefs.current[next]?.focus();
    };

    return (
        <Section tone="dark" className="pt-28 pb-12 md:pt-36 md:pb-16">
            <Container>
                <div className="mx-auto flex max-w-[1180px] flex-col items-center text-center">
                    <Heading
                        level="display"
                        as="h1"
                        className="text-inherit text-[32px] font-extrabold leading-[1.15] tracking-[0] md:text-[50px] md:leading-[1.12]"
                    >
                        <span className="block">Sua máquina de prospecção ABM com IA,</span>
                        <span className="block">rodando em <span className="text-[#00CC6A]">90 dias</span>.</span>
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

                <div className="mt-14 md:mt-20">
                    <ProductWindow
                        windowRef={windowRef}
                        onMouseEnter={() => setHovered(true)}
                        onMouseLeave={() => setHovered(false)}
                        onFocus={() => setFocused(true)}
                        onBlur={handleBlur}
                    >
                        <style dangerouslySetInnerHTML={{
                            __html: `
                            @keyframes hero-tab-progress { from { width: 0; } to { width: 100%; } }
                            .hero-tab-progress { animation: hero-tab-progress ${activeMs}ms linear forwards; }
                            .hero-tabs[data-paused="true"] .hero-tab-progress { animation-play-state: paused; }
                            .hero-tab-progress::after {
                                content: ''; position: absolute; right: -3px; top: -2px;
                                width: 6px; height: 6px; border-radius: 9999px; background: #00CC6A;
                                box-shadow: 0 0 8px rgba(0, 204, 106, 0.8);
                            }
                            @keyframes hero-next-hint {
                                0%, 76% { opacity: 0; transform: translateY(4px); }
                                86%, 100% { opacity: 1; transform: translateY(0); }
                            }
                            .hero-next-hint { animation: hero-next-hint ${activeMs}ms linear forwards; }
                            .hero-next-hint[data-paused="true"] { animation-play-state: paused; }
                            @keyframes hero-dot-blink { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
                            .hero-dot { animation: hero-dot-blink 1s ease-in-out infinite; }
                            .hero-next-hint[data-paused="true"] .hero-dot { animation-play-state: paused; }
                        `}} />
                        {showProgress && (
                            <div className="flex justify-end px-3 pt-2" aria-hidden="true">
                                <span
                                    key={`hint-${active}`}
                                    data-paused={paused || manual}
                                    className="hero-next-hint inline-flex items-center rounded-full border border-ink-800 bg-[#111111] px-2.5 py-1 font-mono text-[10px] text-ink-300"
                                >
                                    Avançando para {HERO_TABS[(active + 1) % HERO_TABS.length].label}
                                    <span className="ml-1.5 inline-flex gap-0.5">
                                        {[0, 1, 2].map((i) => (
                                            <span
                                                key={i}
                                                className="hero-dot inline-block h-1 w-1 rounded-full bg-[#00CC6A]"
                                                style={{ animationDelay: `${i * 0.2}s` }}
                                            />
                                        ))}
                                    </span>
                                </span>
                            </div>
                        )}
                        <div
                            role="tablist"
                            aria-label="Etapas do funil"
                            onKeyDown={handleKeyDown}
                            data-paused={paused || manual}
                            className="hero-tabs flex gap-1 overflow-x-auto border-b border-ink-800 px-3 py-2 md:overflow-visible"
                        >
                            {HERO_TABS.map((t, i) => {
                                const selected = i === active;
                                return (
                                    <button
                                        key={t.id}
                                        ref={(el) => {
                                            tabRefs.current[i] = el;
                                        }}
                                        id={`hero-tab-${t.id}`}
                                        type="button"
                                        role="tab"
                                        aria-selected={selected}
                                        aria-controls={`hero-panel-${t.id}`}
                                        tabIndex={selected ? 0 : -1}
                                        onClick={() => select(i)}
                                        onMouseUp={(e) => e.currentTarget.blur()}
                                        className={
                                            selected
                                                ? 'relative shrink-0 overflow-hidden rounded-[4px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#00CC6A]'
                                                : 'relative shrink-0 rounded-[4px] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-300 hover:text-white'
                                        }
                                    >
                                        {selected && (
                                            <motion.span
                                                layoutId="hero-tab-pill"
                                                aria-hidden="true"
                                                className="absolute inset-0 rounded-[4px] bg-ink-800"
                                                transition={springLayout}
                                            />
                                        )}
                                        <span className="relative">{t.label}</span>
                                        {selected && showProgress && (
                                            <span
                                                key={active}
                                                aria-hidden="true"
                                                className="hero-tab-progress absolute bottom-0 left-0 h-[2px] bg-[#00CC6A]"
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>

                        {tab.id === 'visao' ? (
                            <div role="tabpanel" id="hero-panel-visao" aria-labelledby="hero-tab-visao" tabIndex={0} className="px-4 pt-8 pb-2 md:px-8">
                                <WorkflowCanvas />
                            </div>
                        ) : (
                        <div
                            role="tabpanel"
                            id={`hero-panel-${tab.id}`}
                            aria-labelledby={`hero-tab-${tab.id}`}
                            tabIndex={0}
                            className="grid gap-6 p-4 md:grid-cols-[1fr_1.4fr] md:gap-10 md:p-8"
                        >
                            <div className="flex min-w-0 flex-col justify-center text-left">
                                <AnimatePresence mode="wait" initial={false}>
                                    <motion.div
                                        key={tab.id}
                                        initial={reduced ? false : { opacity: 0, x: 14 * stepDir }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={reduced ? undefined : { opacity: 0, x: -10 * stepDir }}
                                        transition={{ duration: DUR.fast, ease: EASE_PREMIUM }}
                                    >
                                        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-300">
                                            Etapa {active} de {HERO_TABS.length - 1}
                                        </p>
                                        <h2 className="mt-2 text-xl font-bold text-white md:text-2xl">{tab.title}</h2>
                                        <p className="mt-3 text-base leading-relaxed text-ink-300">{tab.line}</p>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                            <div className="min-w-0">
                                {Mock && (reduced ? (
                                    <Mock />
                                ) : (
                                    <AnimatePresence mode="wait" initial={false}>
                                        <motion.div
                                            key={tab.id}
                                            initial={{ opacity: 0, x: 28 * stepDir }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -16 * stepDir }}
                                            transition={{ duration: DUR.base, ease: EASE_PREMIUM }}
                                        >
                                            <Mock />
                                        </motion.div>
                                    </AnimatePresence>
                                ))}
                            </div>
                        </div>
                        )}
                    </ProductWindow>
                </div>
            </Container>
        </Section>
    );
};

