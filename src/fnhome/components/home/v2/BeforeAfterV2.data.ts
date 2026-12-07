export interface PainPoint {
    title: string;
    desc: string;
}

export const PAIN_POINTS: readonly PainPoint[] = [
    {
        title: 'Ferramentas que não conversam',
        desc: 'CRM, mídia e WhatsApp em silos. Ninguém sabe a origem real da receita.',
    },
    {
        title: 'Follow-up na memória do vendedor',
        desc: 'Sem automação, o próximo passo depende de lembrete humano. Lead esquecido é receita perdida.',
    },
    {
        title: 'Pipeline inflado e dados sujos',
        desc: 'Relatórios que ninguém audita e uma base que mistura curioso com comprador.',
    },
    {
        title: 'Time preso em tarefa manual',
        desc: 'Vendedores gastam horas em trabalho repetitivo que uma automação executa em segundos.',
    },
];
