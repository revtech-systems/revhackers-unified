import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { EASE_PREMIUM } from '../../../lib/motion';

type Kind = 'card' | 'email' | 'whats-in' | 'whats-out';

interface Step {
    kind: Kind;
    who: string;
    text: string;
    /** Posição na faixa superior (coluna do CRM ou etapa da jornada). */
    at: number;
}

interface Scene {
    caption: string;
    strip: 'journey' | 'columns' | 'none';
    marks: string[];
    steps: Step[];
}

/** Cenas fictícias e ilustrativas. Sem métricas, clientes reais ou logos. */
const SCENES: Record<string, Scene> = {
    tracao: {
        caption: 'Da campanha ao aviso para o time, exemplo ilustrativo',
        strip: 'journey',
        marks: ['Viu o anúncio', 'Clicou', 'Virou lead', 'Time avisado'],
        steps: [
            { kind: 'card', who: 'Campanha para a conta-alvo', text: 'Anúncio para gerentes comerciais de empresas de logística, com a mensagem certa para o cargo.', at: 0 },
            { kind: 'card', who: 'Adriana clica', text: 'Adriana Prado, da Horizonte Logística, abre a página e vê o caso de um time parecido com o dela.', at: 1 },
            { kind: 'card', who: 'Ela preenche o formulário', text: 'A origem fica registrada: campanha, anúncio e conta. Nada se perde no caminho.', at: 2 },
            { kind: 'card', who: 'O lead vira oportunidade', text: 'A conta já estava na lista de alvos. Entra no pipeline como oportunidade.', at: 2 },
            { kind: 'whats-out', who: 'Aviso para a Bruna, do time comercial', text: 'Adriana, da Horizonte, veio da campanha de logística e já é oportunidade. Vale falar hoje.', at: 3 },
        ],
    },
    crm: {
        caption: 'O caminho de um lead no CRM, exemplo ilustrativo',
        strip: 'columns',
        marks: ['Novo lead', 'Oportunidade', 'Reunião agendada'],
        steps: [
            { kind: 'card', who: 'Adriana entra no fluxo', text: 'O formulário cria o contato e a empresa, Horizonte Logística, sem ninguém digitar nada.', at: 0 },
            { kind: 'card', who: 'Vira oportunidade', text: 'Cargo e setor batem com o cliente ideal. O card muda de coluna sozinho.', at: 1 },
            { kind: 'card', who: 'A reunião é marcada', text: 'Quando ela aceita o horário, o card vai para Reunião agendada e o responsável é avisado.', at: 2 },
            { kind: 'card', who: 'O painel do time atualiza', text: 'O time vê a reunião da semana e de onde ela veio, sem planilha paralela.', at: 2 },
        ],
    },
    automacao: {
        caption: 'A conversa da Adriana, exemplo ilustrativo',
        strip: 'none',
        marks: [],
        steps: [
            { kind: 'email', who: 'E-mail para a Adriana', text: 'Oi, Adriana. Vi que a Horizonte está contratando vendedores. Posso te mostrar como times de logística organizam a prospecção?', at: 0 },
            { kind: 'whats-in', who: 'Adriana no WhatsApp', text: 'Pode ser quinta à tarde?', at: 0 },
            { kind: 'whats-out', who: 'Resposta no WhatsApp', text: 'Quinta às 15h funciona. Já te envio o convite.', at: 0 },
            { kind: 'email', who: 'Confirmação por e-mail', text: 'Reunião confirmada: quinta, 15h, com o Giulliano, fundador da RevHackers. O convite já está na sua agenda.', at: 0 },
        ],
    },
};

const STEP_MS = 2400;
const HOLD_MS = 3500;

export const StoryFlow: React.FC<{ id: string; label: string }> = ({ id, label }) => {
    const scene = SCENES[id];
    const steps = scene.steps;
    const reduce = useReducedMotion();
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { amount: 0.4 });
    const [i, setI] = useState(reduce ? steps.length - 1 : 0);

    useEffect(() => {
        if (reduce || !inView) return;
        const last = i === steps.length - 1;
        const t = window.setTimeout(() => setI(last ? 0 : i + 1), last ? HOLD_MS : STEP_MS);
        return () => window.clearTimeout(t);
    }, [i, inView, reduce, steps.length]);

    const at = steps[i].at;

    return (
        <div ref={ref} className="overflow-hidden rounded-md border border-ink-200 bg-white" role="img" aria-label={label}>
            <div className="border-b border-ink-200 px-4 py-2.5">
                <span className="text-xs text-ink-500">{scene.caption}</span>
            </div>
            <div aria-hidden="true" className="px-4 py-5 md:px-8 md:py-7">
                {scene.strip === 'columns' && (
                    <div className="mb-5 grid grid-cols-3 gap-2 border-b border-ink-200 pb-5">
                        {scene.marks.map((s, idx) => (
                            <div key={s} className="min-w-0">
                                <p className={`text-xs font-medium ${idx === at ? 'text-[#00853F]' : 'text-ink-500'}`}>{s}</p>
                                <div className="mt-2 h-[46px] rounded-[6px] border border-dashed border-ink-200 p-1">
                                    {idx === at && (
                                        <motion.div
                                            layoutId={`card-${id}`}
                                            transition={{ duration: reduce ? 0 : 0.6, ease: EASE_PREMIUM }}
                                            className="flex h-full flex-col justify-center rounded-[4px] border border-[#00853F] bg-white px-2"
                                        >
                                            <span className="truncate text-[13px] font-semibold text-ink-900">Adriana Prado</span>
                                            <span className="truncate text-[11px] text-ink-500">Horizonte Logística</span>
                                        </motion.div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                {scene.strip === 'journey' && (
                    <div className="mb-5 grid grid-cols-4 gap-2 border-b border-ink-200 pb-5">
                        {scene.marks.map((s, idx) => (
                            <div key={s} className="min-w-0">
                                <span className={`block h-px w-full transition-colors duration-300 ${idx <= at ? 'bg-[#00853F]' : 'bg-ink-200'}`} />
                                <p className={`mt-2 text-xs font-medium ${idx === at ? 'text-[#00853F]' : 'text-ink-500'}`}>{s}</p>
                            </div>
                        ))}
                    </div>
                )}

                <ol className="flex flex-col gap-3">
                    {steps.map((s, idx) => {
                        const out = s.kind === 'whats-out';
                        const bubble = s.kind === 'whats-in' || out;
                        return (
                            <motion.li
                                key={s.who}
                                initial={false}
                                animate={{ opacity: idx <= i ? 1 : 0.12, y: idx <= i ? 0 : 6 }}
                                transition={{ duration: reduce ? 0 : 0.45, ease: EASE_PREMIUM }}
                                className={`flex ${out ? 'justify-end' : 'justify-start'}`}
                            >
                                <div
                                    className={`max-w-[94%] px-4 py-3 md:max-w-[88%] ${
                                        bubble
                                            ? out
                                                ? 'rounded-[14px] rounded-br-[4px] bg-[#E7F6EC]'
                                                : 'rounded-[14px] rounded-bl-[4px] bg-ink-100'
                                            : 'rounded-[6px] border border-ink-200'
                                    }`}
                                >
                                    <p className={`text-xs font-medium ${idx === i ? 'text-[#00853F]' : 'text-ink-500'}`}>{s.who}</p>
                                    <p className="mt-1 text-[14px] leading-relaxed text-ink-800">{s.text}</p>
                                </div>
                            </motion.li>
                        );
                    })}
                </ol>
            </div>
        </div>
    );
};
