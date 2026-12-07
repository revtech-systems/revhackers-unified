export type PillarTone = 'light' | 'muted';
export type PillarSide = 'left' | 'right';
export type PillarMockId = 'captar' | 'qualificar' | 'proposta' | 'atender';

export type PillarCard =
    | { kind: 'lead'; title: string; rows: { label: string; value: string }[] }
    | { kind: 'agents'; title: string; names: string[] }
    | { kind: 'stages'; title: string; stages: { label: string; width: number }[] };

export interface Pillar {
    id: string;
    tone: PillarTone;
    /** Lado do visual no desktop; o texto fica do lado oposto. */
    side: PillarSide;
    eyebrow: string;
    title: string;
    intro: string;
    bullets: string[];
    href: string;
    mock: PillarMockId;
    mockAlt: string;
    card: PillarCard;
}

// Três pilares centrais, derivados das frentes de serviço publicadas no site.
export const PILLARS: readonly Pillar[] = [
    {
        id: 'tracao',
        tone: 'light',
        side: 'right',
        eyebrow: 'Tração e mídia paga',
        title: 'Mídia que vira pipeline, não vaidade',
        intro: 'Desenhamos e operamos campanhas para atingir decisores no momento de compra.',
        bullets: [
            'Account-Based Ads para as contas que você quer fechar.',
            'Tracking e atribuição até o contrato fechado.',
        ],
        href: '/servicos/tracao-midia-paga',
        mock: 'captar',
        mockAlt: 'Simulação ilustrativa de leads chegando ao CRM',
        card: {
            kind: 'lead',
            title: 'Novo lead recebido',
            rows: [
                { label: 'Canal', value: 'Meta Ads' },
                { label: 'Origem', value: 'Campanha ABM' },
                { label: 'Histórico', value: 'Centralizado' },
            ],
        },
    },
    {
        id: 'crm',
        tone: 'muted',
        side: 'left',
        eyebrow: 'Ecossistema e CRM',
        title: 'A verdade da receita está nos dados',
        intro: 'Organizamos a operação e eliminamos os pontos cegos do funil.',
        bullets: [
            'Implementamos HubSpot, Salesforce ou Pipedrive no seu processo.',
            'Dashboards de receita com CAC, LTV e velocidade de pipeline.',
        ],
        href: '/servicos/ecossistema-crm',
        mock: 'proposta',
        mockAlt: 'Simulação ilustrativa de pipeline de vendas',
        card: {
            kind: 'stages',
            title: 'Pipeline',
            stages: [
                { label: 'Novo', width: 90 },
                { label: 'Qualificado', width: 70 },
                { label: 'Proposta', width: 50 },
                { label: 'Fechado', width: 30 },
            ],
        },
    },
    {
        id: 'automacao',
        tone: 'light',
        side: 'right',
        eyebrow: 'Automação e IA',
        title: 'Automação de prospecção instalada no seu CRM',
        intro: 'Desenhamos e instalamos automações com IA dentro do seu CRM e acompanhamos até o time assumir.',
        bullets: [
            'Seu time humano só fala com quem tem intenção real de compra.',
            'Leads quentes agendados; curiosos nutridos automaticamente.',
        ],
        href: '/servicos/automacao-inteligente',
        mock: 'qualificar',
        mockAlt: 'Simulação ilustrativa de qualificação com IA',
        card: {
            kind: 'agents',
            title: 'Agentes na operação',
            names: ['Agente Qualificador', 'Agente Follow-up', 'Agente Agendador'],
        },
    },
];
