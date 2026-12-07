/**
 * Abas do hero: as etapas do funil de uma operação B2B instalada.
 * A janela é uma simulação ilustrativa, rotulada como tal no chrome.
 */
export type HeroTabId = 'visao' | 'captacao' | 'qualificacao' | 'conversa' | 'proposta' | 'fechado';

export interface HeroTab {
    id: HeroTabId;
    label: string;
    title: string;
    line: string;
}

export const HERO_TABS: readonly HeroTab[] = [
    {
        id: 'visao',
        label: 'Visão geral',
        title: 'Visão geral',
        line: 'Tráfego, formulários e WhatsApp entram no mesmo CRM.',
    },
    {
        id: 'captacao',
        label: 'Captação',
        title: 'Captação',
        line: 'Campanhas, formulários e eventos viram contatos no CRM.',
    },
    {
        id: 'qualificacao',
        label: 'Qualificação',
        title: 'Qualificação com IA',
        line: 'Agentes de IA fazem as primeiras perguntas e dão o score.',
    },
    {
        id: 'conversa',
        label: 'Conversa',
        title: 'Conversa no WhatsApp',
        line: 'Histórico completo na timeline do contato.',
    },
    {
        id: 'proposta',
        label: 'Proposta',
        title: 'Proposta',
        line: 'Pipeline e automações cobrem o próximo passo.',
    },
    {
        id: 'fechado',
        label: 'Fechado',
        title: 'Fechado',
        line: 'Receita atribuída à origem do lead.',
    },
];

export const HERO_AUTOADVANCE_MS = 9000;
