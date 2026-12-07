import React, { useRef, useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useReducedMotion, useTransform } from 'framer-motion';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Eyebrow } from '../../ui/Eyebrow';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';

const G = '#00CC6A';

/** Os três marcos do ciclo inicial de 90 dias. Sem dias intermediários: só os que já constam no site. */
const MARCOS = [
    { name: 'Diagnóstico', text: 'Mapeamos funil, dados, ferramentas e o ponto onde a receita vaza, junto com o seu time.', deliver: 'Diagnóstico e plano de 90 dias' },
    { name: 'Fundação', text: 'Desenhamos e instalamos CRM, rastreio e automações dentro do seu ambiente.', deliver: 'Ecossistema de receita funcionando' },
    { name: 'Escala', text: 'Operamos ao lado do seu time, ajustamos toda semana e passamos a rotina quando ela anda sozinha.', deliver: 'Operação rodando e time treinado' },
] as const;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp(v), 3);

/** Visual por marco, dirigido pelo progresso local t (0 a 1). Em t=1 é o desenho final. */
const Visual: React.FC<{ k: number; t: number }> = ({ k, t }) => (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
        {k === 0 && (<g fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1">
            <circle cx="120" cy="60" r="18" /><circle cx="120" cy="60" r="36" /><circle cx="120" cy="60" r="54" />
            <g transform={`rotate(${(t - 1) * 540 - 28.5} 120 60)`}>
                <path d="M120 60 L190 60" stroke={G} strokeWidth="1.5" />
                <path d="M120 60 L190 60 L190 44 Z" fill={G} fillOpacity="0.12" stroke="none" />
            </g>
            <circle cx="190" cy="22" r="4" fill={G} stroke="none" opacity={ease((t - 0.7) * 3.3)} />
            <circle cx="70" cy="88" r="3" fill="#fff" stroke="none" opacity={ease((t - 0.25) * 4)} />
            <circle cx="150" cy="96" r="3" fill="#fff" stroke="none" opacity={ease((t - 0.5) * 4)} />
        </g>)}
        {k === 1 && (<g strokeWidth="1">
            {[
                { x: 40, y: 76, w: 160, from: 0, fill: 'rgba(255,255,255,0.04)', stroke: 'rgba(255,255,255,0.28)' },
                { x: 60, y: 48, w: 120, from: 0.3, fill: 'rgba(255,255,255,0.06)', stroke: 'rgba(255,255,255,0.28)' },
                { x: 80, y: 20, w: 80, from: 0.6, fill: 'rgba(0,204,106,0.35)', stroke: G },
            ].map((r, n) => { const e = ease((t - r.from) / 0.4); return <rect key={n} x={r.x} y={r.y - (1 - e) * 36} width={r.w} height="22" rx="6" fill={r.fill} stroke={r.stroke} opacity={e} />; })}
        </g>)}
        {k === 2 && (<g>
            {[0, 1, 2, 3, 4].map((n) => { const h = (n + 1) * 15 * ease((t * 1.5 - n * 0.14) / 0.6); return <rect key={n} x={44 + n * 36} y={96 - h} width="20" height={h} rx="4" fill={n === 4 ? G : 'rgba(255,255,255,0.14)'} />; })}
            <path d="M44 84 L80 72 L116 62 L152 44 L188 24" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" strokeDasharray="3 4" opacity={ease((t - 0.75) * 4)} />
        </g>)}
    </svg>
);

export const WeekV2 = () => {
    const ref = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 55%'] });
    const [p, setP] = useState(0);
    useMotionValueEvent(scrollYProgress, 'change', (v) => setP(v));
    const prog = reduce ? 1 : p;
    const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);
    const scaleY = scaleX;
    const act = (i: number) => prog >= (i + 0.15) / MARCOS.length - 0.05;
    const local = (i: number) => (reduce ? 1 : clamp((prog - i * 0.28) / 0.42));

    return (
        <section className="relative overflow-clip bg-black py-16 text-white md:py-24">
            <div className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.14) 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08) 0%, transparent 70%)' }} />
            <Container>
                <Reveal className="relative mx-auto max-w-[760px] text-center">
                    <Eyebrow>Como conduzimos</Eyebrow>
                    <Heading level="section" as="h2" className="mt-4 text-inherit">Três marcos em 90 dias, com a gente ao seu lado.</Heading>
                </Reveal>

                <div ref={ref} className="relative mt-14 md:mt-20">
                    {/* trilho desktop */}
                    <div className="absolute left-0 right-0 top-[14px] hidden h-px bg-white/15 md:block" aria-hidden="true" />
                    <motion.div className="absolute left-0 top-[14px] hidden h-px w-full origin-left md:block" style={{ background: G, scaleX: reduce ? 1 : scaleX }} aria-hidden="true" />
                    {/* trilho mobile */}
                    <div className="absolute bottom-0 left-[14px] top-0 w-px bg-white/15 md:hidden" aria-hidden="true" />
                    <motion.div className="absolute left-[14px] top-0 h-full w-px origin-top md:hidden" style={{ background: G, scaleY: reduce ? 1 : scaleY }} aria-hidden="true" />

                    <ol className="relative grid gap-10 md:grid-cols-3 md:items-stretch md:gap-8">
                        {MARCOS.map((m, i) => (
                            <li key={m.name} className="relative pl-12 md:pl-0">
                                <span className="absolute left-0 top-0 flex h-[29px] w-[29px] items-center justify-center rounded-full border bg-black text-xs font-semibold transition-colors duration-500"
                                    style={{ borderColor: act(i) ? G : 'rgba(255,255,255,0.25)', color: act(i) ? G : 'rgba(255,255,255,0.6)' }}>{i + 1}</span>
                                <div className="md:mt-14 md:h-full">
                                    <div className="relative h-full overflow-hidden rounded-3xl border border-white/10 bg-[#111] p-3">
                                        <div className="relative h-[130px] overflow-hidden rounded-xl bg-[#0b0b0b]">
                                            <div className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 85% 0%, rgba(0,204,106,0.34) 0%, rgba(0,204,106,0.06) 50%, transparent 70%)' }} />
                                            <div className="relative h-full w-full"><Visual k={i} t={local(i)} /></div>
                                        </div>
                                        <div className="px-3 pb-3 pt-5">
                                            <p className="text-sm font-semibold text-[#00CC6A]">Marco {i + 1}</p>
                                            <Heading level="card" as="h3" className="mt-1 text-inherit">{m.name}</Heading>
                                            <p className="mt-2 text-sm leading-relaxed text-ink-300">{m.text}</p>
                                            <p className="mt-4 inline-flex rounded-full border border-white/15 px-3 py-1 text-xs text-white">{m.deliver}</p>
                                        </div>
                                    </div>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </Container>
        </section>
    );
};
