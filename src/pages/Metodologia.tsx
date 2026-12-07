import { useEffect } from 'react';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Plus, X } from 'lucide-react';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';


const Frame = ({ children }: { children: React.ReactNode }) => (
    <div className="relative h-[130px] overflow-hidden rounded-xl bg-[#0b0b0b]">
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 85% 0%, rgba(0,204,106,0.34) 0%, rgba(0,204,106,0.06) 50%, transparent 70%)' }} />
        <div className="relative h-full w-full">{children}</div>
    </div>
);

const G = '#00CC6A';
const PrincipioArt = ({ k }: { k: number }) => (
    <svg viewBox="0 0 240 120" className="h-full w-full" aria-hidden="true">
        {k === 0 && (<g fill="none" strokeWidth="1">
            {[0, 1, 2, 3].map((n) => (<g key={n}><rect x="40" y={22 + n * 22} width="160" height="16" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.25)" /><rect x="48" y={28 + n * 22} width={50 + (n % 2) * 30} height="4" rx="2" fill="rgba(255,255,255,0.25)" stroke="none" /></g>))}
            <circle cx="170" cy="55" r="20" stroke={G} strokeWidth="1.5" /><path d="M184 69 L200 85" stroke={G} strokeWidth="1.5" />
        </g>)}
        {k === 1 && (<g strokeWidth="1">
            <rect x="40" y="82" width="160" height="22" rx="6" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.28)" />
            <rect x="60" y="54" width="120" height="22" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.28)" />
            <rect x="80" y="26" width="80" height="22" rx="6" fill="rgba(0,204,106,0.35)" stroke={G} />
        </g>)}
        {k === 2 && (<g fill="none" strokeWidth="1">
            <rect x="34" y="16" width="172" height="88" rx="14" stroke="rgba(255,255,255,0.3)" strokeDasharray="4 4" />
            <circle cx="90" cy="60" r="7" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" />
            <circle cx="150" cy="44" r="7" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.35)" />
            <circle cx="150" cy="78" r="7" fill={G} stroke="none" />
            <path d="M97 58 L143 46 M97 63 L143 76" stroke="rgba(255,255,255,0.3)" />
        </g>)}
        {k === 3 && (<g fill="none" strokeWidth="1.5">
            <circle cx="46" cy="84" r="5" fill="rgba(255,255,255,0.5)" stroke="none" />
            <path d="M46 84 C90 84 90 40 130 40 S180 36 196 30" stroke="rgba(255,255,255,0.3)" strokeDasharray="3 4" />
            <circle cx="196" cy="30" r="12" fill="rgba(0,204,106,0.2)" stroke={G} />
            <path d="M190 30 L194 34 L202 26" stroke={G} />
        </g>)}
    </svg>
);

const PRINCIPIOS: [string, string][] = [
    ['Dados antes de campanha', 'Primeiro mapeamos funil, dados e ferramentas. Só depois investimos em aquisição.'],
    ['Fundação antes de escala', 'CRM, rastreio e automações entram primeiro. Escalar sobre dado sujo só aumenta o vazamento.'],
    ['Dentro do seu ambiente', 'Instalamos tudo nas suas ferramentas, com acesso e visão para o seu time.'],
    ['Medido até o contrato', 'Cada campanha é rastreada até a receita, para saber o que realmente gerou fechamento.'],
];

const MOTORES: { t: string; chips: [number, number, string][]; d: string; p: string[] }[] = [
    { t: 'Aquisição previsível', chips: [[8,14,'Inbound'],[38,44,'Outbound'],[10,68,'Teto de CAC']] as [number, number, string][], d: 'Campanhas B2B, inbound e outbound, com teto de CAC calculado antes de investir.', p: ['Campanhas separadas por nível de consciência do lead', 'Anúncios por conta alvo, mirando as empresas que você quer fechar', 'Testes A/B e ajustes constantes de lances e públicos'] },
    { t: 'IA que filtra curiosos', chips: [[10,16,'Qualificação'],[46,40,'Reunião agendada'],[14,68,'Lead sem verba fora']] as [number, number, string][], d: 'A qualificação corta quem não tem verba e agenda só quem tem dor real. Seu vendedor fala com quem importa.', p: ['Qualificação automática dos leads que entram', 'Agendamento de reunião direto na agenda do vendedor'] },
    { t: 'Follow-up automático', chips: [[8,18,'Régua por etapa'],[42,46,'Próximo passo'],[12,70,'Lead marca na agenda']] as [number, number, string][], d: 'O sistema acompanha o lead com consistência até ele marcar na agenda, sem depender de memória.', p: ['Réguas de nutrição por etapa do funil', 'Nenhum lead fica sem próximo passo definido'] },
    { t: 'CRM como fonte da verdade', chips: [[8,14,'Pipeline limpo'],[44,40,'Handoff'],[10,68,'Painel de receita']] as [number, number, string][], d: 'Pipeline limpo, etapas claras e motivo registrado em toda oportunidade perdida.', p: ['Higienização da base e padronização de campos', 'Passagem de bastão clara entre marketing, vendas e pós-venda', 'Painéis de receita com visão do funil de ponta a ponta'] },
];

const ETAPAS: { t: string; d: string; r: string[] }[] = [
    { t: 'Diagnóstico profundo', d: 'Mergulho nos dados atuais, auditoria do CRM e conversa com quem opera, para achar os gargalos reais de receita.', r: ['Diagnóstico da operação', 'Plano de 90 dias'] },
    { t: 'Fundação de receita', d: 'Limpeza de dados, tracking correto, definição de ICP e a arquitetura de CRM certa.', r: ['CRM configurado', 'Rastreio instalado', 'Automações no ar'] },
    { t: 'Ciclos de crescimento', d: 'Campanhas de aquisição, réguas de nutrição e testes A/B de conversão nos canais pagos.', r: ['Campanhas rodando', 'Réguas de nutrição', 'Testes de conversão'] },
    { t: 'Escala e otimização', d: 'Ajustes toda semana, dados de coorte, novos canais e automação de retenção. A rotina passa ao seu time quando anda sozinha.', r: ['Operação rodando', 'Time treinado'] },
];

const AGENTES = [
    'Qualificam os leads que chegam e marcam a reunião.',
    'Fazem o follow-up até o lead responder ou decidir.',
    'Atualizam o CRM e mantêm o pipeline em ordem.',
    'Montam os relatórios para a revisão semanal.',
];

const STACK: [string, string][] = [
    ['CRM', 'HubSpot, Salesforce e Pipedrive, conforme o seu processo.'],
    ['Integrações', 'Marketing, vendas e pós-venda conectados por API e webhook.'],
    ['Rastreio', 'Tracking server-side para dados confiáveis.'],
    ['IA', 'Agentes de IA sobre a sua base e as suas regras.'],
];

const MUDA: [string, string][] = [
    ['Leads se perdem sem ninguém perceber', 'Todo lead tem dono e próximo passo'],
    ['Dados espalhados em planilhas', 'Dados conectados em um único CRM'],
    ['Vendedor gasta tempo com quem não compra', 'Vendedor fala só com lead qualificado'],
    ['Não se sabe qual campanha gerou o contrato', 'Cada fechamento rastreado até a origem'],
];

const DUVIDAS: [string, string][] = [
    ['Já tentei agência e não funcionou. Por que seria diferente?', 'Não vendemos horas de consultoria nem relatório de vaidade. Começamos pelo diagnóstico dos seus dados, instalamos a fundação (CRM, rastreio e automações) antes de escalar e rastreamos cada campanha até o contrato. Tudo dentro do seu ambiente, com visão para o seu time.'],
    ['Qual é o risco de começar?', 'O primeiro passo é o diagnóstico de 30 minutos, gratuito e sem compromisso. Nele olhamos a sua operação e apontamos onde a receita está vazando, antes de qualquer decisão sua.'],
    ['Quanto tempo leva?', 'O ciclo inicial é de 90 dias, em três marcos: diagnóstico, fundação e escala. Ajustamos toda semana e passamos a rotina ao seu time quando ela anda sozinha.'],
    ['Vai funcionar com o meu CRM?', 'Implementamos e integramos HubSpot, Salesforce e Pipedrive, sempre alinhados ao processo real da sua operação.'],
    ['E se eu não quiser depender de IA?', 'Quem conduz é uma pessoa, o fundador. Os agentes executam tarefas de rotina, como qualificação, follow-up e relatórios, e o processo é revisado toda semana.'],
    ['Quem executa o trabalho?', 'O Giulliano Alves, fundador, com agentes de IA.'],
    ['Em que ordem as coisas são instaladas?', 'Diagnóstico, fundação, campanhas e escala. A ordem evita escalar sobre uma base com problema.'],
    ['Os dados e as ferramentas ficam comigo?', 'Sim. A instalação acontece dentro do seu ambiente, nas suas ferramentas.'],
    ['Meu time precisa mudar a forma de trabalhar?', 'O processo é desenhado em cima da sua operação real. Ao final, o seu time é treinado para manter a rotina.'],
];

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
                <div className="mx-auto max-w-[1216px] px-5 md:px-6">
                    <div className="relative overflow-hidden rounded-3xl bg-black px-5 py-14 text-white md:px-10 md:py-20">
                        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.16) 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08) 0%, transparent 70%)" }} />
                        <div className="relative">
                            <div className="mx-auto max-w-[760px] text-center">
<span className="block text-sm font-semibold text-[#00CC6A]">Princípios</span>
<h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px]">Quatro regras que guiam toda implementação.</h2>
</div>
                            <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
                                {PRINCIPIOS.map(([t, d], i) => (
                                    <div key={t} className="flex flex-col rounded-3xl border border-white/10 bg-[#111] p-3">
                                        <Frame><PrincipioArt k={i} /></Frame>
                                        <div className="px-3 pb-3 pt-5">
                                            <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em]">{t}</h3>
                                            <p className="mt-2 text-sm leading-relaxed text-ink-300">{d}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-zinc-50 py-16 md:py-24">
                <div className="mx-auto grid max-w-[1216px] gap-10 px-5 md:px-6 lg:grid-cols-[5fr_7fr] lg:gap-16">
                    <div className="lg:sticky lg:top-40 lg:self-start">
                        <span className="block text-sm font-semibold text-[#00853F]">Os motores</span>
                        <h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-black md:text-[48px]">A engenharia da venda.</h2>
                        <p className="mt-5 max-w-[440px] text-lg leading-relaxed text-ink-600">Não vendemos horas de consultoria. Montamos estes quatro motores na sua operação.</p>
                        <Link to="/booking" className="mt-8 inline-flex h-12 items-center rounded-lg bg-[#00CC6A] px-6 text-sm font-semibold text-black">Agendar diagnóstico de 30 minutos<ArrowRight className="ml-2 h-4 w-4" strokeWidth={1.75} /></Link>
                    </div>
                    <div className="space-y-4">
                        {MOTORES.map((m) => (
                            <div key={m.t} className="rounded-3xl border border-black/10 bg-white p-3">
                                <div className="relative h-[120px] overflow-hidden rounded-xl bg-black">
                                    <div aria-hidden="true" className="absolute inset-0" style={{ background: 'radial-gradient(120% 90% at 85% 0%, rgba(0,204,106,0.30) 0%, rgba(0,204,106,0.05) 55%, transparent 75%)' }} />
                                    <div aria-hidden="true" className="absolute inset-0 opacity-40" style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,0.35) 1px, transparent 1px)', backgroundSize: '14px 14px' }} />
                                    {m.chips.map(([x, y, label]) => (
                                        <span key={label} className="absolute inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-black/60 px-3 py-1 text-xs text-white" style={{ left: x + '%', top: y + '%' }}><i className="h-1.5 w-1.5 rounded-full bg-[#00CC6A]" />{label}</span>
                                    ))}
                                </div>
                                <div className="px-4 pb-4 pt-5">
                                    <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em] text-black">{m.t}</h3>
                                    <p className="mt-2 text-base leading-relaxed text-ink-600">{m.d}</p>
                                    <ul className="mt-4 space-y-2">
                                        {m.p.map((x) => (<li key={x} className="flex gap-3 text-base leading-relaxed text-ink-700"><span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00CC6A]" />{x}</li>))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="relative overflow-x-clip bg-black py-16 text-white md:py-24">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.16) 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08) 0%, transparent 70%)" }} />
                <div className="relative mx-auto grid max-w-[1216px] gap-10 px-5 md:px-6 lg:grid-cols-[7fr_5fr] lg:gap-16">
                    <div className="lg:order-2 lg:sticky lg:top-40 lg:self-start">
                        <span className="block text-sm font-semibold text-[#00CC6A]">Ciclo de implementação</span>
                        <h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px]">O que fazemos e o que você recebe em cada etapa.</h2>
                        <p className="mt-5 max-w-[440px] text-lg leading-relaxed text-ink-300">O ciclo inicial dura 90 dias, em quatro etapas.</p>
                    </div>
                    <ol className="space-y-4 lg:order-1">
                        {ETAPAS.map((e, i) => (
                            <li key={e.t} className="rounded-3xl border border-white/10 bg-[#111] p-7">
                                <div className="flex items-center gap-4">
                                    <span className="flex h-[29px] w-[29px] shrink-0 items-center justify-center rounded-full border border-[#00CC6A] text-xs font-semibold text-[#00CC6A]">{i + 1}</span>
                                    <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.01em]">{e.t}</h3>
                                </div>
                                <p className="mt-4 text-base leading-relaxed text-ink-300">{e.d}</p>
                                <div className="mt-5 border-t border-white/10 pt-4">
                                    <p className="text-sm font-semibold text-[#00CC6A]">Você recebe</p>
                                    <ul className="mt-3 flex flex-wrap gap-2">
                                        {e.r.map((x) => (<li key={x} className="rounded-full border border-white/15 px-3 py-1 text-xs text-white">{x}</li>))}
                                    </ul>
                                </div>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-[1216px] px-5 md:px-6">
                    <div className="mx-auto max-w-[760px] text-center">
<span className="block text-sm font-semibold text-[#00853F]">Na rotina</span>
<h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] text-black">Agentes de IA executam. O fundador conduz.</h2>
<p className="mt-4 text-lg leading-relaxed text-ink-600">A operação é conduzida pelo Giulliano Alves, fundador, com agentes de IA cuidando da rotina.</p>
</div>
                    <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
                        <div className="relative overflow-hidden rounded-3xl bg-black p-8 text-white md:p-10">
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.16) 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08) 0%, transparent 70%)" }} />
                            <h3 className="relative text-[19px] font-semibold">O que os agentes fazem</h3>
                            <ul className="relative mt-6 space-y-3">
                                {AGENTES.map((x) => (<li key={x} className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-base leading-relaxed text-ink-200"><Check className="mt-1 h-4 w-4 shrink-0 text-[#00CC6A]" strokeWidth={2} />{x}</li>))}
                            </ul>
                        </div>
                        <div className="rounded-3xl border border-black/10 bg-white p-8 md:p-10">
                            <h3 className="text-[19px] font-semibold text-black">Com o que trabalhamos</h3>
                            <ul className="mt-6 divide-y divide-black/10 border-y border-black/10">
                                {STACK.map(([k, v]) => (<li key={k} className="grid gap-1 py-4 sm:grid-cols-[1fr_2fr]"><span className="font-semibold text-black">{k}</span><span className="text-base leading-relaxed text-ink-700">{v}</span></li>))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-zinc-50 py-16 md:py-24">
                <div className="mx-auto max-w-[1216px] px-5 md:px-6">
                    <div className="mx-auto max-w-[760px] text-center">
<span className="block text-sm font-semibold text-[#00853F]">O que muda</span>
<h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] text-black">Da operação no improviso à receita com processo.</h2>
</div>
                    <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2">
                        <div className="rounded-3xl border border-black/10 bg-white p-8 md:p-10">
                            <p className="text-sm font-semibold text-ink-500">Antes</p>
                            <ul className="mt-5 space-y-4">
                                {MUDA.map(([x]) => (<li key={x} className="flex items-start gap-3 text-base leading-relaxed text-ink-600"><X className="mt-1 h-4 w-4 shrink-0 text-ink-400" strokeWidth={2} />{x}</li>))}
                            </ul>
                        </div>
                        <div className="relative overflow-hidden rounded-3xl bg-black p-8 text-white md:p-10">
                            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.16) 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08) 0%, transparent 70%)" }} />
                            <p className="relative text-sm font-semibold text-[#00CC6A]">Depois</p>
                            <ul className="relative mt-5 space-y-4">
                                {MUDA.map(([, y]) => (<li key={y} className="flex items-start gap-3 text-base font-medium leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0 text-[#00CC6A]" strokeWidth={2} />{y}</li>))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-[800px] px-5 md:px-6">
                    <div className="mx-auto max-w-[760px] text-center">
<span className="block text-sm font-semibold text-[#00853F]">Objeções comuns</span>
<h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px] text-black">Respostas diretas antes de você decidir.</h2>
</div>
                    <div className="mt-12 flex flex-col gap-3">
                        {DUVIDAS.map(([q, r]) => (
                            <details key={q} className="group rounded-2xl border border-black/10 bg-white px-6 py-5 open:border-black">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-black">{q}<Plus className="h-5 w-5 shrink-0 text-[#00853F] transition-transform group-open:rotate-45" strokeWidth={1.75} /></summary>
                                <p className="mt-3 text-base leading-relaxed text-ink-600">{r}</p>
                            </details>
                        ))}
                    </div>
                </div>
            </section>

            <FinalCtaV2 />

            <Footer />
        </div>
    );
};

export default Metodologia;
