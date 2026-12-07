import { useEffect, useRef } from 'react';
import { Section } from '../../ui/Section';
import { Container } from '../../ui/Container';
import { CLIENT_LOGOS } from '../../../constants/clients';

const LOGO_TRACK = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

/** Prova social: marquee de logos de clientes (grayscale, cor no hover). */
export const ProofV2 = () => {
    const logosRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = logosRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;
        const io = new IntersectionObserver(
            ([entry]) => el.setAttribute('data-off-screen', String(!entry.isIntersecting)),
            { threshold: 0 },
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    return (
        <Section tone="light" id="prova-social">
            <style dangerouslySetInnerHTML={{
                __html: `
                @keyframes proof-logo-scroll { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
                .proof-logo-track { animation: proof-logo-scroll 40s linear infinite; }
                .proof-logos[data-off-screen="true"] .proof-logo-track { animation-play-state: paused; }
                @media (prefers-reduced-motion: reduce) { .proof-logo-track { animation: none; } }
            `}} />

            <Container>
                <div className="pb-10 md:pb-12 text-center">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-ink-500">
                        Empresas que confiam na REVHACKERS
                    </p>
                </div>
            </Container>

            <div
                ref={logosRef}
                className="proof-logos group relative w-full overflow-hidden motion-reduce:overflow-x-auto pb-2"
            >
                <div className="proof-logo-track flex w-max items-center group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
                    {LOGO_TRACK.map((logo, i) => (
                        <div key={i} className="mx-8 md:mx-12 w-[120px] md:w-[150px] h-12 md:h-14 flex items-center justify-center shrink-0">
                            <img
                                src={logo.src}
                                alt={`Logo ${logo.name}`}
                                loading="lazy"
                                decoding="async"
                                className={`max-w-full max-h-full w-auto h-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-[filter,opacity] duration-300 ${logo.dark ? 'brightness-0' : ''}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
