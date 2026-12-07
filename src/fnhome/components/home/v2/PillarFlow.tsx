import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../lib/motion';

interface FlowNode {
    tag: string;
    title: string;
    body: string;
    /** Texto da ligação que sai deste cartão para o próximo. */
    link?: string;
}

/** Dados fictícios e ilustrativos. Sem métricas, nomes de clientes ou logos. */
const FLOWS: Record<string, FlowNode[]> = {
    tracao: [
        { tag: 'Diagnóstico', title: 'Auditamos contas, campanhas e rastreio', body: 'Entregável: mapa de onde a verba vaza', link: 'Com o time de marketing' },
        { tag: 'Desenho', title: 'Definimos contas-alvo e mensagens por cargo e setor', body: 'Entregável: plano de campanhas ABM', link: 'Aprovado por você' },
        { tag: 'Implementação', title: 'Colocamos campanhas, tracking e atribuição no ar', body: 'Entregável: rastreio do clique ao contrato fechado', link: 'Com especialista na conta' },
        { tag: 'Operação acompanhada', title: 'Otimizamos toda semana junto com o seu time', body: 'Entregável: relatório de pipeline, não de cliques' },
    ],
    crm: [
        { tag: 'Diagnóstico', title: 'Mapeamos funil, dados e ferramentas atuais', body: 'Entregável: diagnóstico do CRM e dos pontos cegos', link: 'Com vendas, marketing e CS' },
        { tag: 'Desenho', title: 'Desenhamos pipeline, campos e regras com o seu time', body: 'Entregável: blueprint do ecossistema de receita', link: 'Aprovado por você' },
        { tag: 'Implementação', title: 'Configuramos o CRM e migramos os dados', body: 'Entregável: CRM funcionando no seu processo', link: 'Com especialista no projeto' },
        { tag: 'Operação acompanhada', title: 'Acompanhamos a rotina de pipeline até o time assumir', body: 'Entregável: dashboards de receita e rotina treinada' },
    ],
    automacao: [
        { tag: 'Diagnóstico', title: 'Entendemos como o seu time qualifica hoje', body: 'Entregável: mapa da rotina comercial', link: 'Com o time de vendas' },
        { tag: 'Desenho', title: 'Escrevemos roteiros e regras com os seus melhores scripts', body: 'Entregável: fluxos de qualificação e follow-up', link: 'Aprovado por você' },
        { tag: 'Implementação', title: 'Instalamos as automações com IA no seu CRM', body: 'Entregável: automações funcionando e registradas', link: 'Com especialista na conta' },
        { tag: 'Operação acompanhada', title: 'Revisamos conversas e ajustamos toda semana', body: 'Entregável: time humano só com quem tem intenção real' },
    ],
};

const STEP_MS = 1800;
const HOLD_MS = 3000;

export const PillarFlow: React.FC<{ id: string; label: string }> = ({ id, label }) => {
    const nodes = FLOWS[id] ?? [];
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.4 });
    const [i, setI] = useState(reduce ? nodes.length - 1 : 0);

    useEffect(() => {
        if (reduce || !inView) return;
        const last = i === nodes.length - 1;
        const t = window.setTimeout(() => setI(last ? 0 : i + 1), last ? HOLD_MS : STEP_MS);
        return () => window.clearTimeout(t);
    }, [i, inView, reduce, nodes.length]);

    return (
        <div ref={ref} className="overflow-hidden rounded-md border border-ink-800 bg-[#111111]" role="img" aria-label={label}>
            <div className="flex items-center justify-between border-b border-ink-800 px-4 py-2.5">
                <div className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-ink-800" />
                    <span className="h-2 w-2 rounded-full bg-ink-800" />
                    <span className="h-2 w-2 rounded-full bg-ink-800" />
                </div>
                <span className="text-xs text-ink-300">Como conduzimos, exemplo ilustrativo</span>
            </div>
            <div className="flex flex-col px-5 py-6 md:px-10 md:py-8" aria-hidden="true">
                {nodes.map((n, idx) => {
                    const active = idx === i;
                    const reached = idx <= i;
                    return (
                        <React.Fragment key={n.title}>
                            <motion.div
                                initial={false}
                                animate={{ opacity: reached ? 1 : 0.3 }}
                                transition={{ duration: reduce ? 0 : 0.4, ease: EASE_PREMIUM }}
                                className={`rounded-[6px] border px-4 py-3 transition-colors duration-300 ${
                                    active ? 'border-[#00CC6A] bg-[#151515]' : 'border-ink-800'
                                }`}
                            >
                                <p className={`text-xs font-medium ${active ? 'text-[#00CC6A]' : 'text-ink-500'}`}>{n.tag}</p>
                                <p className="mt-1 text-sm font-semibold leading-snug text-white md:text-[15px]">{n.title}</p>
                                <p className="mt-1 text-[13px] leading-relaxed text-ink-300">{n.body}</p>
                            </motion.div>
                            {n.link && idx < nodes.length - 1 && (
                                <div className="flex items-center gap-3 py-0.5 pl-6">
                                    <span className={`h-7 w-px transition-colors duration-300 ${idx < i ? 'bg-[#00CC6A]' : 'bg-ink-800'}`} />
                                    <span className={`text-xs transition-colors duration-300 ${idx < i ? 'text-ink-300' : 'text-ink-500'}`}>{n.link}</span>
                                </div>
                            )}
                        </React.Fragment>
                    );
                })}
            </div>
        </div>
    );
};
