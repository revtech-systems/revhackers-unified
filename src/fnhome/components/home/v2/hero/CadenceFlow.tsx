import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../../lib/motion';

type NodeType = 'Gatilho' | 'Enriquecimento' | 'Ação' | 'Condição';

interface FlowNode {
    col: number;
    type: NodeType;
    title: string;
    body: string;
}

/** Etapas do pipeline do CRM. */
const STAGES = ['Novo lead', 'Contatado', 'Respondeu', 'Reunião marcada'] as const;

/** Dados fictícios: uma conta, um contato, mensagem que muda conforme cargo, setor e sinal. */
const NODES: readonly FlowNode[] = [
    { col: 0, type: 'Gatilho', title: 'Conta-alvo entra no CRM', body: 'Norte Indústria, dentro do perfil de cliente ideal' },
    { col: 0, type: 'Enriquecimento', title: 'Contato e sinais da conta', body: 'Marina Costa, Diretoria Comercial, setor industrial. Sinal: vaga de SDR aberta' },
    { col: 1, type: 'Ação', title: 'E-mail personalizado', body: '"Marina, vi que a Norte abriu vaga de SDR. Montamos prospecção ABM para times industriais assim."' },
    { col: 1, type: 'Condição', title: 'Abriu o e-mail?', body: 'Sim: segue no WhatsApp. Não: LinkedIn com outro ângulo' },
    { col: 2, type: 'Gatilho', title: 'Lead respondeu', body: '"Pode ser quinta?" A cadência pausa sozinha' },
    { col: 2, type: 'Ação', title: 'Negócio avança no pipeline', body: 'Etapa muda para Respondeu e o dono é avisado' },
    { col: 3, type: 'Ação', title: 'Reunião na agenda', body: 'Convite criado no horário livre do dono do negócio' },
    { col: 3, type: 'Ação', title: 'Briefing da conta', body: 'Cargo, setor e sinal enviados antes da conversa' },
];

const STEP_MS = 1700;
const HOLD_MS = 3200;

export const CadenceFlow: React.FC = () => {
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.3 });
    const [i, setI] = useState(reduce ? NODES.length - 1 : 0);

    useEffect(() => {
        if (reduce || !inView) return;
        const last = i === NODES.length - 1;
        const t = window.setTimeout(() => setI(last ? 0 : i + 1), last ? HOLD_MS : STEP_MS);
        return () => window.clearTimeout(t);
    }, [i, inView, reduce]);

    const stage = NODES[i].col;
    const dur = reduce ? 0 : 0.4;

    return (
        <div ref={ref} className="overflow-hidden rounded-md border border-ink-800 bg-[#111111]">
            <div className="flex items-center justify-between gap-4 border-b border-ink-800 px-4 py-2.5">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2 w-2 rounded-full bg-ink-800" />
                    <span className="h-2 w-2 rounded-full bg-ink-800" />
                    <span className="h-2 w-2 rounded-full bg-ink-800" />
                </div>
                <span className="truncate text-xs text-ink-300">Entregável: cadência ABM instalada no seu CRM</span>
                <span className="hidden text-xs text-ink-300 sm:block">exemplo ilustrativo</span>
            </div>

            <div className="grid grid-cols-1 gap-x-4 gap-y-8 px-5 pb-8 pt-6 md:grid-cols-4 md:px-8 md:pb-10 md:pt-8">
                {STAGES.map((s, col) => {
                    const colNodes = NODES.map((n, idx) => ({ n, idx })).filter((x) => x.n.col === col);
                    return (
                        <div key={s} className="flex min-w-0 flex-col">
                            <div className="h-px w-full bg-ink-800">
                                <motion.div
                                    className="h-px bg-[#00CC6A]"
                                    initial={false}
                                    animate={{ width: col <= stage ? '100%' : '0%' }}
                                    transition={{ duration: reduce ? 0 : 0.5, ease: EASE_PREMIUM }}
                                />
                            </div>
                            <p
                                className={`mt-3 text-sm transition-colors duration-300 md:text-[15px] ${
                                    col === stage ? 'font-semibold text-[#00CC6A]' : col < stage ? 'text-ink-300' : 'text-ink-500'
                                }`}
                            >
                                {s}
                            </p>

                            <div className="mt-4 flex flex-col">
                                {colNodes.map(({ n, idx }, k) => {
                                    const active = idx === i;
                                    const done = idx < i;
                                    const reached = active || done;
                                    return (
                                        <React.Fragment key={idx}>
                                            {k > 0 && (
                                                <span
                                                    className={`ml-5 h-4 w-px transition-colors duration-300 ${
                                                        reached ? 'bg-[#00CC6A]' : 'bg-ink-800'
                                                    }`}
                                                    aria-hidden="true"
                                                />
                                            )}
                                            <motion.div
                                                initial={false}
                                                animate={{ opacity: reached ? 1 : 0.3 }}
                                                transition={{ duration: dur, ease: EASE_PREMIUM }}
                                                className={`rounded-[6px] border px-4 py-3 transition-colors duration-300 ${
                                                    active ? 'border-[#00CC6A] bg-[#151515]' : 'border-ink-800 bg-transparent'
                                                }`}
                                            >
                                                <p className={`text-xs font-medium ${active ? 'text-[#00CC6A]' : 'text-ink-500'}`}>{n.type}</p>
                                                <p className="mt-1 text-sm font-semibold leading-snug text-white">{n.title}</p>
                                                <p className="mt-1.5 text-[13px] leading-relaxed text-ink-300">{n.body}</p>
                                            </motion.div>
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};
