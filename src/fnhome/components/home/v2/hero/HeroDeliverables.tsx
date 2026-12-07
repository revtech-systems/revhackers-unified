import React from 'react';

/** Direção A: lista tipográfica das frentes que a RH coloca para rodar. Só texto real do site. */
const ROWS = [
    { t: 'Contas-alvo e cadência', d: 'Lista de contas definida com você e abordagem em e-mail, LinkedIn e WhatsApp, escrita por agentes de IA, conduzida pelo Giulliano.' },
    { t: 'Tração e mídia paga', d: 'Campanhas B2B para as contas que você quer fechar, com rastreamento que mostra qual anúncio gerou o contrato.' },
    { t: 'CRM e dados', d: 'Seu processo comercial implantado no CRM, base limpa e dashboards de receita.' },
    { t: 'IA no atendimento', d: 'Agentes treinados com os seus scripts e objeções, qualificando antes de chegar ao seu time.' },
];

export const HeroDeliverables: React.FC = () => (
    <div className="mx-auto mt-14 grid max-w-[1180px] gap-8 text-left md:mt-20 md:grid-cols-[minmax(0,320px)_1fr] md:gap-16">
        <p className="text-xl font-semibold leading-snug md:text-2xl">
            O que colocamos para rodar na sua operação.
            <span className="mt-3 block text-base font-normal text-ink-400">Nós implementamos. Você aprova cada etapa.</span>
        </p>
        <ul className="border-t border-ink-700">
            {ROWS.map((r) => (
                <li key={r.t} className="border-b border-ink-700 py-5 md:py-6">
                    <h3 className="text-xl font-semibold md:text-[26px]">{r.t}</h3>
                    <p className="mt-1.5 max-w-[620px] text-base leading-relaxed text-ink-400">{r.d}</p>
                </li>
            ))}
        </ul>
    </div>
);
