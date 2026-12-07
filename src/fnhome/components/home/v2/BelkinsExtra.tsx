import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { Heading } from '../../ui/Heading';
import { Reveal } from '../../ui/Reveal';
import { casesData } from '../../../../data/cases';
import { CLIENT_LOGOS } from '../../../constants/clients';

const GOOGLE = "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z";
const _CF = "M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713c-.0283-.042-.0351-.0986-.021-.1553.0278-.084.1123-.1484.2036-.1562l8.7359-.1123c1.0351-.0489 2.1601-.8868 2.5537-1.9136l.499-1.3013c.0215-.0561.0293-.1128.0147-.168-.5625-2.5463-2.835-4.4453-5.5499-4.4453-2.5039 0-4.6284 1.6177-5.3876 3.8614-.4927-.3658-1.1187-.5625-1.794-.499-1.2026.119-2.1665 1.083-2.2861 2.2856-.0283.31-.0069.6128.0635.894C1.5683 13.171 0 14.7754 0 16.752c0 .1748.0142.3515.0352.5273.0141.083.0844.1475.1689.1475h15.9814c.0909 0 .1758-.0645.2032-.1553l.12-.4268zm2.7568-5.5634c-.0771 0-.1611 0-.2383.0112-.0566 0-.1054.0415-.127.0976l-.3378 1.1744c-.1475.5068-.0918.9707.1543 1.3164.2256.3164.6055.498 1.0625.5195l1.8437.1133c.0557 0 .1055.0263.1329.0703.0283.043.0351.1074.0214.1562-.0283.084-.1132.1485-.204.1553l-1.921.1123c-1.041.0488-2.1582.8867-2.5527 1.914l-.1406.3585c-.0283.0713.0215.1416.0986.1416h6.5977c.0771 0 .1474-.0489.169-.126.1122-.4082.1757-.837.1757-1.2803 0-2.6025-2.125-4.727-4.7344-4.727";

const CLAUDE = "M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z";

/** Faixa de tecnologias: fundo claro, logos nas cores originais. Rótulo neutro: sem "parceiro oficial". Fonte dos nomes: rodapé e hero do site atual. */
export const StackStrip: React.FC = () => (
    <section className="border-t border-ink-200 bg-white py-10 md:py-12">
        <Container>
            <p className="text-center text-sm text-ink-500">Tecnologias que usamos</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
                <img src="/brand/funnels-logo-black.png" alt="Funnels" className="h-7 w-auto" />
                <span className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true"><path d={CLAUDE} fill="#D97757" /></svg>
                    <span className="text-lg font-semibold text-ink-900">Claude</span>
                </span>
                <span className="flex items-center gap-3">
                    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
                        <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.15 21.3 7.26 24 12 24z" />
                        <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z" />
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.26 0 3.15 2.7 1.29 6.62l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
                    </svg>
                    <span className="text-lg font-semibold text-ink-900">Google for Startups</span>
                </span>
            </div>
        </Container>
    </section>
);

const KEYS = ['heineken', 'fmu-virtual', 'cruzeiro-sul', 'lindoya', 'anhembi-morumbi'];

/** Carrossel de cases: ativo (autoplay em passos, setas, pausa no hover e no toque, loop sem salto, arraste). */
type CaseItem = { title: string; category: string; logo: string; metrics?: { value: string; label: string }[]; quote?: string };
/** Métricas citadas no depoimento do próprio case vêm primeiro, para card e depoimento não divergirem. */
const orderMetrics = (c: CaseItem) => { const q = c.quote || ''; const m = c.metrics || []; const hit = (v: string) => { const d = v.replace(/[^0-9]/g, ''); return !!d && new RegExp(`(^|\\D)${d}\\s*%`).test(q); }; return [...m.filter((x) => hit(x.value)), ...m.filter((x) => !hit(x.value))]; };

export const CasesCarousel: React.FC = () => {
    const items = KEYS.map((k) => ({ k, c: (casesData as unknown as Record<string, CaseItem>)[k] })).filter((x) => x.c);
    const n = items.length;
    const loop = [...items, ...items, ...items];
    const trackRef = React.useRef<HTMLDivElement>(null);
    const paused = React.useRef(false);
    const drag = React.useRef<{ x: number; left: number; moved: boolean } | null>(null);

    const step = () => {
        const t = trackRef.current;
        if (!t) return 0;
        const first = t.children[0] as HTMLElement | undefined;
        const second = t.children[1] as HTMLElement | undefined;
        return first && second ? second.offsetLeft - first.offsetLeft : 0;
    };
    const setW = () => step() * n;

    React.useEffect(() => {
        const t = trackRef.current;
        if (!t) return;
        t.style.scrollSnapType = 'none';
        t.scrollLeft = (t.children[n] as HTMLElement).offsetLeft - parseFloat(getComputedStyle(t).paddingLeft);
        t.style.scrollSnapType = '';
        const fix = () => {
            const w = setW();
            if (!w) return;
            if (t.scrollLeft < w * 0.5) t.scrollLeft += w;
            else if (t.scrollLeft >= w * 1.5) t.scrollLeft -= w;
        };
        let timer: number | undefined;
        const onScroll = () => { window.clearTimeout(timer); timer = window.setTimeout(fix, 120); };
        t.addEventListener('scroll', onScroll, { passive: true });
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const id = reduce ? undefined : window.setInterval(() => {
            if (paused.current || document.hidden) return;
            t.scrollBy({ left: step(), behavior: 'smooth' });
        }, 3500);
        return () => { t.removeEventListener('scroll', onScroll); window.clearTimeout(timer); if (id) window.clearInterval(id); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const go = (dir: number) => trackRef.current?.scrollBy({ left: dir * step(), behavior: 'smooth' });
    const onDown = (e: React.PointerEvent) => {
        paused.current = true;
        if (e.pointerType !== 'mouse') return;
        const t = trackRef.current!;
        drag.current = { x: e.clientX, left: t.scrollLeft, moved: false };
        t.style.scrollSnapType = 'none';
    };
    const onMove = (e: React.PointerEvent) => {
        const d = drag.current;
        if (!d) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 4) d.moved = true;
        trackRef.current!.scrollLeft = d.left - dx;
    };
    const onUp = () => {
        const t = trackRef.current!;
        if (drag.current) {
            drag.current = null;
            t.style.scrollSnapType = '';
            t.scrollBy({ left: 1, behavior: 'smooth' });
        }
    };

    return (
        <Section tone="light">
            <Container>
                <Reveal className="flex flex-col items-center gap-6 text-center">
                    <Heading level="section" as="h2" className="max-w-[760px] text-inherit">Como empresas conduzem ABM com a RevHackers.</Heading>
                    <div className="flex items-center gap-6">
                        <Link to="/cases" className="text-base font-semibold text-ink-900 underline-offset-4 hover:underline">Ver todos os cases</Link>
                        <div className="hidden gap-2 md:flex">
                            <button type="button" aria-label="Case anterior" onClick={() => go(-1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-[#00CC6A]"><ArrowLeft className="h-4 w-4" strokeWidth={1.75} /></button>
                            <button type="button" aria-label="Próximo case" onClick={() => go(1)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-200 text-ink-900 transition-colors hover:border-[#00CC6A]"><ArrowRight className="h-4 w-4" strokeWidth={1.75} /></button>
                        </div>
                    </div>
                </Reveal>
            </Container>
                <div
                    className="relative mt-10"
                    onMouseEnter={() => { paused.current = true; }}
                    onMouseLeave={() => { paused.current = false; onUp(); }}
                    onTouchStart={() => { paused.current = true; }}
                    onTouchEnd={() => { window.setTimeout(() => { paused.current = false; }, 4000); }}
                    onFocus={() => { paused.current = true; }}
                    onBlur={() => { paused.current = false; }}
                >
                    <div
                        ref={trackRef}
                        data-cases-track
                        className="flex cursor-grab snap-x snap-mandatory gap-5 overflow-x-auto pb-2 active:cursor-grabbing"
                        style={{ scrollbarWidth: 'none', paddingLeft: 'max(24px, calc((100% - 1216px) / 2))', paddingRight: 'max(24px, calc((100% - 1216px) / 2))', scrollPaddingLeft: 'max(24px, calc((100% - 1216px) / 2))' }}
                        onPointerDown={onDown}
                        onPointerMove={onMove}
                        onPointerUp={onUp}
                        onClickCapture={(e) => { if (drag.current?.moved) e.preventDefault(); }}
                    >
                        {loop.map(({ k, c }, i) => (
                            <Link key={`${k}-${i}`} to={`/cases/${k}`} draggable={false} aria-hidden={i < n || i >= 2 * n ? true : undefined} tabIndex={i < n || i >= 2 * n ? -1 : 0} className="grid min-h-[280px] w-[84%] shrink-0 snap-start grid-cols-1 gap-5 rounded-3xl border border-ink-200 p-6 transition-colors hover:border-[#00CC6A] md:w-[560px] md:grid-cols-[minmax(0,1fr)_190px]">
                                <div className="flex min-w-0 flex-col justify-between">
                                    <div>
                                        <div className="flex h-10 items-center"><img src={c.logo} alt={`Logo ${c.title}`} draggable={false} className="max-h-full max-w-[140px] object-contain" /></div>
                                        <p className="mt-5 break-words text-xl font-semibold leading-snug text-ink-900">{c.title}</p>
                                        <p className="mt-1 text-sm text-ink-500">{c.category}</p>
                                    </div>
                                    <span className="mt-6 flex items-center gap-2 text-base font-semibold text-ink-900">Ler o case <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                                </div>
                                <div className="flex flex-col gap-3">
                                    {orderMetrics(c).slice(0, 2).map((m) => (
                                        <div key={m.label} className="flex min-w-0 flex-1 flex-col justify-center rounded-xl border border-ink-200 px-4 py-3">
                                            <p className="text-2xl font-semibold text-ink-900">{m.value}</p>
                                            <p className="break-words text-xs text-ink-500">{m.label}</p>
                                        </div>
                                    ))}
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
        </Section>
    );
};

/** Conteúdo: blog e materiais já existem; webinars e podcasts ficam marcados. */
export const ContentRow: React.FC = () => (
    <Section tone="light" className="pt-0">
        <Container>
            <Reveal><Heading level="section" as="h2" className="max-w-[760px] text-inherit">Conteúdo para quem decide receita.</Heading></Reveal>
            <div className="mt-10 mx-auto grid max-w-[860px] gap-6 md:grid-cols-2">
                <Link to="/blog" className="flex min-h-[160px] flex-col justify-between rounded-lg border border-ink-200 p-6 transition-colors hover:border-[#00CC6A]">
                    <p className="text-xl font-semibold text-ink-900">Blog</p>
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">Ler artigos <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                </Link>
                <Link to="/materiais" className="flex min-h-[160px] flex-col justify-between rounded-lg border border-ink-200 p-6 transition-colors hover:border-[#00CC6A]">
                    <p className="text-xl font-semibold text-ink-900">Materiais</p>
                    <span className="flex items-center gap-2 text-sm font-semibold text-ink-900">Ver materiais <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                </Link>
                            </div>
        </Container>
    </Section>
);

/** Faixa de logos: fundo branco, cores originais, marquee contínuo (loop sem salto, pausa no hover, estática com prefers-reduced-motion). */
const STRIP = [...CLIENT_LOGOS.slice(0, 7), { src: '/uploads/fn/blueforecast-logo.png', name: 'BlueForecast' }, ...CLIENT_LOGOS.slice(7)];
/** Altura visual por logo (px) para equilibrar o peso entre marcas com proporções e margens diferentes. */
const LOGO_H: Record<string, number> = { Heineken: 28, Lindoya: 42, FMU: 27, 'Anhembi Morumbi': 38, 'Cruzeiro do Sul': 30, Agence: 30, BLDN: 28, 'Idee Seguros': 40, Emagrecentro: 68, BT: 34, Tegra: 80, Tikpag: 42, Placlux: 38, ENICS: 42, BlueForecast: 22 };
export const LogoStrip: React.FC = () => (
    <section className="bg-black px-4 pb-10 pt-0 md:px-6 md:pb-14" aria-label="Empresas que confiam na RevHackers">
        <style>{`@keyframes lstrip{from{transform:translateX(0)}to{transform:translateX(-50%)}} .lstrip-track{animation:lstrip 55s linear infinite} .lstrip:hover .lstrip-track,.lstrip:focus-within .lstrip-track{animation-play-state:paused} @media (prefers-reduced-motion: reduce){.lstrip-track{animation:none}}`}</style>
        <div className="mx-auto max-w-[1216px] overflow-hidden rounded-3xl bg-[#f3f3f0] py-4 md:py-7">
            <p className="px-4 text-center text-xs text-ink-500">Empresas que confiam na RevHackers</p>
            <div className="lstrip relative mt-2 md:mt-5 overflow-hidden" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)' }}>
                <div className="lstrip-track flex w-max items-center">
                    {[0, 1].map((r) => STRIP.map((l) => (
                        <div key={`${r}-${l.name}`} className={`mx-3 flex h-[52px] w-[92px] shrink-0 items-center justify-center md:mx-9 md:h-[76px] md:w-[150px] ${r ? 'lstrip-dup' : ''}`} aria-hidden={r ? true : undefined}>
                            <img src={l.src} alt={r ? '' : `Logo ${l.name}`} loading="lazy" draggable={false} style={{ height: LOGO_H[l.name] || 38 }} className="w-auto max-w-full origin-center scale-[0.7] object-contain md:scale-100" />
                        </div>
                    )))}
                </div>
            </div>
        </div>
    </section>
);
