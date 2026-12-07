import { useEffect } from 'react';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';

const Metodologia = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-black selection:text-white">
            <SEO
                title="Metodologia RevOps - Como Funciona a Consultoria"
                description="Conheça a metodologia RevHackers: Diagnóstico, Fundação, Growth Loops e Escala. Integramos IA, CRM e automação para eliminar vazamentos de receita em operações B2B."
                canonical="https://revhackers.com.br/metodologia"
                breadcrumbs={[
                    { name: "Home", url: "https://revhackers.com.br/" },
                    { name: "Metodologia", url: "https://revhackers.com.br/metodologia" }
                ]}
                faq={[
                    { question: "Qual é a metodologia da RevHackers?", answer: "A metodologia RevHackers é baseada em 4 pilares: Aquisição Previsível (campanhas B2B com CAC calculado), IA para Filtragem (qualificação automatizada de leads), Automação de Follow-Up (sistemas que perseguem leads 24h) e CRM Vault (configuração blindada de CRM para registrar cada oportunidade)." }
                ]}
            />
            <Header />
            <PageHero
                title="Receita previsível em 90 dias, com IA e CRM trabalhando por você."
                sub="Integramos GTM, RevOps e IA em quatro motores, instalados na ordem certa."
            />

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto grid max-w-[1216px] gap-10 px-5 md:px-6 lg:grid-cols-[4fr_7fr] lg:gap-16">
                    <div className="lg:sticky lg:top-32 lg:self-start">
                        <span className="block text-sm font-semibold text-[#00853F]">Os motores</span>
                        <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-black md:text-[40px]">A engenharia da venda.</h2>
                        <p className="mt-4 text-lg leading-relaxed text-ink-600">Não vendemos horas de consultoria. Montamos estes quatro motores na sua operação.</p>
                    </div>
                    <ul className="divide-y divide-black/10 border-y border-black/10">
                        {[
                            ['Aquisição previsível', 'Campanhas B2B, inbound e outbound, com teto de CAC calculado antes de investir.'],
                            ['IA que filtra curiosos', 'A qualificação corta quem não tem verba e agenda só quem tem dor real. Seu vendedor fala com quem importa.'],
                            ['Follow-up automático', 'O sistema acompanha o lead com consistência até ele marcar na agenda, sem depender de memória.'],
                            ['CRM como fonte da verdade', 'Pipeline limpo, etapas claras e motivo registrado em toda oportunidade perdida.'],
                        ].map(([t, d]) => (
                            <li key={t} className="grid gap-2 py-7 md:grid-cols-[2fr_3fr] md:gap-10">
                                <h3 className="text-xl font-bold leading-snug tracking-tight text-black">{t}</h3>
                                <p className="text-base leading-relaxed text-ink-600">{d}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 50% at 20% 100%, rgba(0,204,106,0.14), transparent 70%)' }} />
                <div className="relative mx-auto max-w-[760px] px-5 md:px-6">
                    <div className="text-center">
                        <span className="block text-sm font-semibold text-[#00CC6A]">Ciclo de implementação</span>
                        <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">Como aplicamos na sua operação.</h2>
                    </div>
                    <ol className="mt-12 space-y-0 border-l border-white/15 pl-8 md:mt-16 md:pl-12">
                        {[
                            ['Diagnóstico profundo', 'Mergulho nos dados atuais, auditoria do CRM e conversa com quem opera, para achar os gargalos reais de receita.'],
                            ['Fundação de receita', 'Limpeza de dados, tracking correto, definição de ICP e a arquitetura de CRM certa.'],
                            ['Ciclos de crescimento', 'Campanhas de aquisição, réguas de nutrição e testes A/B de conversão nos canais pagos.'],
                            ['Escala e otimização', 'Refino contínuo com dados de coorte, novos canais e automação de retenção.'],
                        ].map(([t, d], i) => (
                            <li key={t} className="relative pb-10 last:pb-0">
                                <span className="absolute -left-[49px] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#00CC6A] bg-black text-sm font-semibold md:-left-[65px]">{i + 1}</span>
                                <h3 className="text-xl font-bold leading-snug">{t}</h3>
                                <p className="mt-2 text-base leading-relaxed text-ink-300">{d}</p>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <FinalCtaV2 />

            <Footer />
        </div>
    );
};

export default Metodologia;
