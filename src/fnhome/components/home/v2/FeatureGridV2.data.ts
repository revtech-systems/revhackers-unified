export type FeatureIconKey =
  | 'target'
  | 'kanban'
  | 'megaphone'
  | 'workflow'
  | 'bot'
  | 'database'
  | 'users'
  | 'plug'
  | 'gauge';

export interface Feature {
  id: string;
  title: string;
  /** Trecho entre asteriscos vira ênfase verde. */
  subtitle: string;
  description: string;
}

/** Nove frentes da grade 3x3, derivadas dos serviços publicados no site. */
export const FEATURE_GRID: readonly (Feature & { icon: FeatureIconKey })[] = [
  {
    id: 'gtm-abm',
    icon: 'target',
    title: 'GTM e ABM',
    subtitle: '*Contas certas*, não volume',
    description: 'Estratégia de go-to-market focada nas contas com maior potencial de receita do seu setor.',
  },
  {
    id: 'crm',
    icon: 'kanban',
    title: 'CRM e pipeline',
    subtitle: '*Processo* dentro do CRM',
    description: 'Arquitetura e implementação em HubSpot, Salesforce ou Pipedrive, desenhada para o funil real da operação.',
  },
  {
    id: 'midia',
    icon: 'megaphone',
    title: 'Mídia paga de tração',
    subtitle: '*Demanda* com atribuição',
    description: 'Campanhas em Meta e Google Ads conectadas ao CRM, com a origem de cada contrato rastreada.',
  },
  {
    id: 'automacao',
    icon: 'workflow',
    title: 'Automação de processos',
    subtitle: '*Rotina* sem tarefa manual',
    description: 'Follow-ups, distribuição de leads e tarefas executadas por automação, com registro completo.',
  },
  {
    id: 'ia',
    icon: 'bot',
    title: 'Agentes de IA',
    subtitle: '*IA* trabalhando na operação',
    description: 'Agentes treinados com seus scripts qualificam contas, enriquecem dados e preparam o próximo passo.',
  },
  {
    id: 'dados',
    icon: 'database',
    title: 'Dados e dashboards',
    subtitle: '*Um número* só, auditável',
    description: 'Marketing, vendas e CS unificados em dashboards de receita que a diretoria consegue auditar.',
  },
  {
    id: 'founder',
    icon: 'users',
    title: 'Founder-led growth',
    subtitle: '*Marca pessoal* que gera demanda',
    description: 'Posicionamento de autoridade e social selling que transformam a presença do fundador em reuniões.',
  },
  {
    id: 'integracoes',
    icon: 'plug',
    title: 'Integrações via API',
    subtitle: '*Stack* conectada',
    description: 'CRM, mídia, WhatsApp e sistemas internos conectados via API e webhooks, sem planilha solta.',
  },
  {
    id: 'habilitacao',
    icon: 'gauge',
    title: 'Habilitação do time',
    subtitle: '*Time* que roda sozinho',
    description: 'Playbooks, treinamento e rituais de gestão para a operação rodar sem depender de consultores.',
  },
];
