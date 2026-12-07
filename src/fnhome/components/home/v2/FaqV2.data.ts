export interface FaqItem {
    q: string;
    a: string;
}

export const FAQS: readonly FaqItem[] = [
    {
        q: 'O que faz a RevHackers?',
        a: 'A RevHackers é uma consultoria de Revenue Operations que integra marketing, vendas e customer success por meio de IA, CRM e automações, dentro da operação de empresas B2B.',
    },
    {
        q: 'O que é um vazamento de receita?',
        a: 'São falhas silenciosas na operação comercial: leads qualificados que se perdem, follow-ups esquecidos, dados desconectados entre CRM e marketing. A receita escapa sem que a empresa perceba.',
    },
    {
        q: 'Como é o diagnóstico de 30 minutos?',
        a: 'Uma sessão gratuita e objetiva. Olhamos a sua operação, apontamos onde a receita está vazando e indicamos os próximos passos. Sem compromisso.',
    },
    {
        q: 'Quanto tempo dura uma implementação?',
        a: 'O ciclo inicial é de 90 dias, dividido em três marcos: diagnóstico, fundação e escala.',
    },
    {
        q: 'Vocês trabalham com qual CRM?',
        a: 'Implementamos e integramos as principais plataformas do mercado, como HubSpot, Salesforce e Pipedrive, sempre alinhadas ao processo real da sua operação.',
    },
];
