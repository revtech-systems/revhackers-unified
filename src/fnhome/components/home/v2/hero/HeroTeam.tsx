import React, { useState } from 'react';

/** Hero B: operação conduzida pelo fundador com agentes de IA. Sem equipe, sem pessoas inventadas. */
const AGENTS = [
    { r: 'Contas', t: 'Agentes que cuidam da lista de contas', items: ['Qualificam as contas-alvo', 'Enriquecem os dados', 'Preparam o próximo passo'] },
    { r: 'Abordagem', t: 'Agentes que preparam a abordagem', items: ['Mensagens para e-mail, LinkedIn e WhatsApp', 'Cadência por cargo e setor', 'Você aprova antes de sair'] },
    { r: 'Atendimento', t: 'Agentes que atendem quem responde', items: ['Atendimento inicial por WhatsApp e e-mail', 'Identificam quem tem intenção de compra', 'Agendam na agenda do seu time'] },
    { r: 'CRM e dados', t: 'Agentes que mantêm o CRM em dia', items: ['Registro de cada conversa', 'Follow-ups automáticos', 'Dashboards de receita'] },
];

export const HeroTeam: React.FC = () => {
    const [i, setI] = useState(0);
    const cur = AGENTS[i];
    return (
        <div className="mx-auto mt-14 max-w-[1000px] text-left md:mt-20">
            <p className="text-center text-xl font-semibold md:text-2xl">Operação conduzida por Giulliano Alves, fundador, com agentes de IA</p>
            <div role="tablist" aria-label="Agentes de IA" className="mt-6 flex gap-2 overflow-x-auto pb-1 md:justify-center">
                {AGENTS.map((x, k) => (
                    <button
                        key={x.r}
                        role="tab"
                        aria-selected={k === i}
                        onClick={() => setI(k)}
                        className={`shrink-0 rounded-full border px-4 py-2 text-sm transition-colors ${k === i ? 'border-[#00CC6A] text-[#00CC6A]' : 'border-ink-700 text-ink-300 hover:text-white'}`}
                    >
                        {x.r}
                    </button>
                ))}
            </div>
            <div role="tabpanel" className="mt-8 grid gap-6 border-t border-ink-700 pt-8 md:grid-cols-[1fr_1fr] md:gap-16">
                <h3 className="text-2xl font-semibold leading-snug md:text-3xl">{cur.t}</h3>
                <ul>
                    {cur.items.map((it) => (
                        <li key={it} className="border-b border-ink-700 py-3.5 text-base text-ink-200 first:pt-0 md:text-lg">{it}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
};
