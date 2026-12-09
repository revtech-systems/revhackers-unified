import { CaseLogo } from '@/components/shared/CaseLogo';
import { RhWordmark } from '@/fnhome/components/ui/RhWordmark';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SEO from '@/components/shared/SEO';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';
import { Section } from '@/fnhome/components/ui/Section';
import { Container } from '@/fnhome/components/ui/Container';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';
import { casesData } from '@/data/cases';

type C = { title: string; category: string; logo: string };

const CasesFn = () => {
    const all = useMemo(() => Object.entries(casesData as Record<string, C>).filter(([k]) => k !== 'funnels'), []);
    const cats = useMemo(() => ['Todos', ...Array.from(new Set(all.map(([, c]) => c.category)))], [all]);
    const [cat, setCat] = useState('Todos');
    const list = all.filter(([, c]) => cat === 'Todos' || c.category === cat);
    return (
        <div className="min-h-screen bg-white">
            <SEO title="Cases" description="Casos de clientes da RevHackers em ABM, CRM, mídia e automação." canonical="https://revhackers.com.br/cases" />
            <Header />
            <main>
                <PageHero
                    title={<>Como empresas conduzem <span className="text-[#00CC6A]">ABM</span> com a <RhWordmark dark />.</>}
                    sub="Casos reais de clientes. "
                />
                <Section tone="light">
                    <Container>
                        <div role="tablist" aria-label="Filtrar por categoria" style={{ scrollbarWidth: 'none', WebkitOverflowScrolling: 'touch', touchAction: 'pan-x pan-y' }} className="-mx-6 flex flex-nowrap gap-6 overflow-x-auto scroll-smooth px-6 pb-1 [&::-webkit-scrollbar]:hidden md:mx-0 md:px-0">
                            {cats.map((c) => (
                                <button key={c} role="tab" aria-selected={c === cat} onClick={() => setCat(c)}
                                    className={`shrink-0 whitespace-nowrap border-b-2 px-1 py-2 text-base transition-colors ${c === cat ? 'border-[#00CC6A] text-ink-900 font-semibold' : 'border-transparent text-ink-500 hover:text-ink-900'}`}>{c}</button>
                            ))}
                        </div>
                        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {list.map(([k, c]) => (
                                <Link key={k} to={`/cases/${k}`} className="flex min-h-[280px] flex-col justify-between rounded-2xl border border-ink-200 p-7 transition-colors hover:border-[#00CC6A]">
                                    <div>
                                        <div className="flex h-12 items-center">{c.logo ? <CaseLogo src={c.logo} alt={`Logo ${c.title}`} loading="lazy" /> : null}</div>
                                        <p className="mt-6 text-xl font-semibold leading-snug text-ink-900">{c.title}</p>
                                        
                                    </div>
                                    <div className="mt-8 flex items-end justify-between gap-3 border-t border-ink-200 pt-4 text-sm">
                                        <span className="min-w-0 text-ink-500">{c.category}</span>
                                        <span className="flex shrink-0 items-center gap-1 whitespace-nowrap font-semibold text-ink-900">Ler o case <ArrowRight className="h-4 w-4" strokeWidth={1.75} /></span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </Container>
                </Section>
                <FinalCtaV2 />
            </main>
            <Footer dark />
        </div>
    );
};

export default CasesFn;
