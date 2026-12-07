import { useEffect } from 'react';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';


const PRINCIPIOS: [string, string][] = [
    ['Dados antes de campanha', 'Primeiro mapeamos funil, dados e ferramentas. Só depois investimos em aquisição.'],
    ['Fundação antes de escala', 'CRM, rastreio e automações entram primeiro. Escalar sobre dado sujo só aumenta o vazamento.'],
    ['Dentro do seu ambiente', 'Instalamos tudo nas suas ferramentas, com acesso e visão para o seu time.'],
    ['Medido até o contrato', 'Cada campanha é rastreada até a receita, para saber o que realmente gerou fechamento.'],
];

const MOTORES: { t: string; d: string; p: string[] }[] = [
    { t: 'Aquisição previsível', d: 'Campanhas B2B, inbound e outbound, com teto de CAC calculado antes de investir.', p: ['Campanhas separadas por nível de consciência do lead', 'Anúncios por conta alvo, mirando as empresas que você quer fechar', 'Testes A/B e ajustes constantes de lances e públicos'] },
    { t: 'IA que filtra curiosos', d: 'A qualificação corta quem não tem verba e agenda só quem tem dor real. Seu vendedor fala com quem importa.', p: ['Qualificação automática dos leads que entram', 'Agendamento de reunião direto na agenda do vendedor'] },
    { t: 'Follow-up automático', d: 'O sistema acompanha o lead com consistência até ele marcar na agenda, sem depender de memória.', p: ['Réguas de nutrição por etapa do funil', 'Nenhum lead fica sem próximo passo definido'] },
    { t: 'CRM como fonte da verdade', d: 'Pipeline limpo, etapas claras e motivo registrado em toda oportunidade perdida.', p: ['Higienização da base e padronização de campos', 'Passagem de bastão clara entre marketing, vendas e pós-venda', 'Painéis de receita com visão do funil de ponta a ponta'] },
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
                    <div className="mx-auto max-w-[760px] text-center">
                        <span className="block text-sm font-semibold text-[#00853F]">Princípios</span>
                        <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-black md:text-[40px]">Quatro regras que guiam toda implementação.</h2>
                    </div>
                    <ul className="mt-12 divide-y divide-black/10 border-y border-black/10 md:mt-16">
                        {PRINCIPIOS.map(([t, d]) => (
                            <li key={t} className="grid gap-3 py-8 md:grid-cols-2 md:items-baseline md:gap-16 md:py-10">
                                <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-black md:text-[32px]">{t}</h3>
                                <p className="text-lg leading-relaxed text-ink-600">{d}</p>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="bg-zinc-50 py-16 md:py-24">
                <div className="mx-auto grid max-w-[1216px] gap-10 px-5 md:px-6 lg:grid-cols-[4fr_7fr] lg:gap-16">
                    <div className="lg:sticky lg:top-40 lg:self-start">
                        <span className="block text-sm font-semibold text-[#00853F]">Os motores</span>
                        <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-black md:text-[40px]">A engenharia da venda.</h2>
                        <p className="mt-4 text-lg leading-relaxed text-ink-600">Não vendemos horas de consultoria. Montamos estes quatro motores na sua operação.</p>
                    </div>
                    <ul className="divide-y divide-black/10 border-y border-black/10">
                        {MOTORES.map((m) => (
                            <li key={m.t} className="py-8">
                                <h3 className="text-xl font-bold leading-snug tracking-tight text-black">{m.t}</h3>
                                <p className="mt-2 text-base leading-relaxed text-ink-600">{m.d}</p>
                                <ul className="mt-4 space-y-2">
                                    {m.p.map((x) => (
                                        <li key={x} className="flex gap-3 text-base leading-relaxed text-ink-700"><span className="mt-[10px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#00CC6A]" />{x}</li>
                                    ))}
                                </ul>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 50% at 20% 100%, rgba(0,204,106,0.14), transparent 70%)' }} />
                <div className="relative mx-auto grid max-w-[1216px] gap-10 px-5 md:px-6 lg:grid-cols-[4fr_7fr] lg:gap-16">
                    <div className="lg:sticky lg:top-40 lg:self-start">
                        <span className="block text-sm font-semibold text-[#00CC6A]">Ciclo de implementação</span>
                        <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">O que fazemos e o que você recebe em cada etapa.</h2>
                        <p className="mt-4 text-lg leading-relaxed text-ink-300">O ciclo inicial dura 90 dias.</p>
                    </div>
                    <ol className="ml-5 border-l border-white/15 pl-8 md:pl-12 lg:ml-0">
                        {ETAPAS.map((e, i) => (
                            <li key={e.t} className="relative pb-12 last:pb-0">
                                <span className="absolute -left-[49px] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[#00CC6A] bg-black text-sm font-semibold md:-left-[65px]">{i + 1}</span>
                                <h3 className="text-xl font-bold leading-snug">{e.t}</h3>
                                <p className="mt-2 text-base leading-relaxed text-ink-300">{e.d}</p>
                                <p className="mt-4 text-sm font-semibold text-[#00CC6A]">Você recebe</p>
                                <ul className="mt-2 flex flex-wrap gap-2">
                                    {e.r.map((x) => (<li key={x} className="rounded-full border border-white/15 px-3 py-1 text-sm text-ink-200">{x}</li>))}
                                </ul>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-[1216px] px-5 md:px-6">
                    <div className="mx-auto max-w-[760px] text-center"><span className="block text-sm font-semibold text-[#00853F]">Na rotina</span><h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">Agentes de IA executam. O fundador conduz.</h2><p className="mt-4 text-lg leading-relaxed text-ink-600">A operação é conduzida pelo Giulliano Alves, fundador, com agentes de IA cuidando da rotina.</p></div>
                    <div className="mx-auto mt-12 grid max-w-[960px] gap-10 md:mt-16 md:grid-cols-2">
                        <div>
                            <h3 className="text-xl font-bold tracking-tight text-black">O que os agentes fazem</h3>
                            <ul className="mt-4 divide-y divide-black/10 border-y border-black/10">
                                {AGENTES.map((x) => (<li key={x} className="py-4 text-base leading-relaxed text-ink-700">{x}</li>))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold tracking-tight text-black">Com o que trabalhamos</h3>
                            <ul className="mt-4 divide-y divide-black/10 border-y border-black/10">
                                {STACK.map(([k, v]) => (<li key={k} className="grid gap-1 py-4 sm:grid-cols-[1fr_2fr]"><span className="font-semibold text-black">{k}</span><span className="text-base leading-relaxed text-ink-700">{v}</span></li>))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="bg-zinc-50 py-16 md:py-24">
                <div className="mx-auto max-w-[960px] px-5 md:px-6">
                    <div className="mx-auto max-w-[760px] text-center"><span className="block text-sm font-semibold text-[#00853F]">O que muda</span><h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">Da operação no improviso à receita com processo.</h2></div>
                    <div className="mt-12 overflow-hidden rounded-3xl border border-black/10 bg-white md:mt-16">
                        <div className="grid grid-cols-2 border-b border-black/10 bg-black text-sm font-semibold text-white">
                            <div className="p-4 md:px-8">Antes</div><div className="border-l border-white/15 p-4 text-[#00CC6A] md:px-8">Depois</div>
                        </div>
                        {MUDA.map(([a1, d1]) => (
                            <div key={a1} className="grid grid-cols-2 border-b border-black/10 last:border-b-0">
                                <div className="p-4 text-base leading-relaxed text-ink-600 md:px-8 md:py-5">{a1}</div>
                                <div className="border-l border-black/10 p-4 text-base font-medium leading-relaxed text-black md:px-8 md:py-5">{d1}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="bg-white py-16 md:py-24">
                <div className="mx-auto max-w-[800px] px-5 md:px-6">
                    <div className="mx-auto max-w-[760px] text-center"><span className="block text-sm font-semibold text-[#00853F]">Objeções comuns</span><h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">Respostas diretas antes de você decidir.</h2></div>
                    <div className="mt-12 divide-y divide-black/10 border-y border-black/10">
                        {DUVIDAS.map(([q, r]) => (
                            <details key={q} className="group py-5">
                                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold text-black">{q}<span className="text-2xl font-light text-[#00853F] transition-transform group-open:rotate-45">+</span></summary>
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
