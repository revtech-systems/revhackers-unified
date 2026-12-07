
import { useParams, Link } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import { Users, Zap, TrendingUp, Database, LayoutTemplate, Cpu } from 'lucide-react';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';
import SEO from '@/components/shared/SEO';

// --- DATA SOURCE ---
const servicosData = {
  // === NEW SERVICES (High-Level Copywriting) ===
  "tracao-midia-paga": {
    number: "01",
    title: "Tração & Mídia Paga",
    subtitle: "Chega de métricas de vaidade. Transformamos budget de mídia em pipeline de vendas previsível e qualificado.",
    icon: TrendingUp,
    heroCta: "/diagnostico",
    color: "from-white/5 to-white/10", // Neutral but premium
    accent: "text-revgreen",
    whatWeDo: [
      { title: "Arquitetura de Tráfego B2B", description: "Não compramos cliques, compramos intenção. Campanhas desenhadas para atingir decisores no momento de compra." },
      { title: "Account-Based Ads", description: "Mire nos logotipos que você quer fechar. Campanhas hiper-segmentadas para listas de contas alvo." },
      { title: "Criativos de Alta Conversão", description: "Ads que não parecem ads. Formatos nativos e copywriting direto que geram curiosidade e clique." },
      { title: "Tracking & Atribuição", description: "Saiba exatamente qual campanha, anúncio e palavra-chave gerou o contrato fechado." }
    ],
    howItWorks: [
      { step: "01", title: "Auditoria de Contas", description: "Identificamos onde você está queimando dinheiro hoje." },
      { step: "02", title: "Setup de Rastreamento", description: "Configuramos o tracking server-side para dados 100% confiáveis." },
      { step: "03", title: "Lançamento de Campanhas", description: "Estruturamos campanhas segregadas por nível de consciência do lead." },
      { step: "04", title: "Otimização Diária", description: "Ajustes de lances, negativação e testes A/B constantes." }
    ],
    results: [
      { value: "-60%", label: "Custo por Lead Qualificado" },
      { value: "4x", label: "ROI em 90 dias" },
      { value: "100%", label: "Rastreabilidade de Dados" }
    ]
  },
  "ecossistema-crm": {
    number: "02",
    title: "Ecossistema & CRM",
    subtitle: "A verdade sobre sua receita está nos dados. Centralize sua operação e elimine os 'pontos cegos' do funil.",
    icon: Database,
    heroCta: "/diagnostico",
    color: "from-white/5 to-white/10",
    accent: "text-revgreen",
    whatWeDo: [
      { title: "Implementação de CRM", description: "Configuração profissional (HubSpot, Salesforce, Pipedrive) alinhada ao seu processo de vendas real." },
      { title: "Integração Total", description: "Conectamos Marketing, Vendas e CS. Chega de planilhas soltas e dados desencontrados." },
      { title: "Dashboards de Revenue", description: "Tenha visão em tempo real de CAC, LTV, Churn e Pipeline Velocity." },
      { title: "Gestão de Pipeline", description: "Processos claros de passagem de bastão (Handoff) para garantir que nenhum lead se perca." }
    ],
    howItWorks: [
      { step: "01", title: "Mapeamento de Processos", description: "Desenhamos o fluxo ideal da sua operação comercial." },
      { step: "02", title: "Limpeza de Dados", description: "Higienização da base e padronização de campos." },
      { step: "03", title: "Implementação Técnica", description: "Setup de ferramentas e integrações via API/Webhook." },
      { step: "04", title: "Playbook de Vendas", description: "Treinamento do time para garantir a adoção do CRM." }
    ],
    results: [
      { value: "360°", label: "Visão do Cliente" },
      { value: "+40%", label: "Produtividade do Time" },
      { value: "Zero", label: "Perda de Dados" }
    ]
  },
  "automacao-inteligente": {
    number: "03",
    title: "Automação Inteligente + IA",
    subtitle: "Implementamos Agentes de IA treinados como SDRs de elite. Eles qualificam e conduzem o lead por todo o funil até o momento de compra, eliminando curiosos e permitindo que seu time foque apenas em quem quer comprar.",
    icon: Zap,
    heroCta: "/diagnostico",
    color: "from-white/5 to-white/10",
    accent: "text-revgreen",
    whatWeDo: [
      { title: "Agentes SDR via IA", description: "Desenvolvemos 'funcionários digitais' treinados com metodologias de vendas (Spin Selling, BANT) para atender e qualificar 24/7." },
      { title: "Filtro de Curiosos", description: "O agente identifica quem é apenas 'curioso' e quem é comprador. Seu time humano só fala com quem tem real intenção de compra." },
      { title: "Jornada Automatizada", description: "Conduzimos o lead do primeiro clique até o agendamento da reunião ou checkout, resolvendo dúvidas e quebrando objeções no caminho." },
      { title: "Eficiência Energética", description: "Pare de gastar energia com leads frios. Automatize o topo de funil e foque seus closers no fechamento." }
    ],
    howItWorks: [
      { step: "01", title: "Treinamento do Agente", description: "Alimentamos a IA com seus melhores scripts, objeções e dados do produto." },
      { step: "02", title: "Setup de Fluxos", description: "Desenhamos o caminho que o lead vai percorrer (WhatsApp/Email)." },
      { step: "03", title: "Ativação", description: "O agente assume o atendimento inicial instantaneamente." },
      { step: "04", title: "Handoff ou Venda", description: "Leads quentes são agendados; curiosos são nutridos automaticamente." }
    ],
    results: [
      { value: "Zero", label: "Tempo com Curiosos" },
      { value: "24/7", label: "SDR Ativo e Treinado" },
      { value: "+40%", label: "Taxa de Conversão" }
    ]
  },
  "founder-led-growth": {
    number: "04",
    title: "Founder-Led Growth",
    subtitle: "CPF compra de CPF. Transforme a marca pessoal do Fundador no maior canal de aquisição da empresa.",
    icon: Users,
    heroCta: "/diagnostico",
    color: "from-white/5 to-white/10",
    accent: "text-revgreen",
    whatWeDo: [
      { title: "Posicionamento de Autoridade", description: "Definimos sua narrativa única para se destacar no ruído do LinkedIn." },
      { title: "Content Engine", description: "Produção de conteúdo estratégico que gera demanda, não apenas likes." },
      { title: "Social Selling", description: "Estratégias para transformar conexões e engajamento em reuniões de vendas." },
      { title: "Escala de Rede", description: "Crescimento acelerado de conexões com o ICP (Perfil de Cliente Ideal) exato." }
    ],
    howItWorks: [
      { step: "01", title: "Diagnóstico de Perfil", description: "Análise da sua presença digital atual e benchmarks." },
      { step: "02", title: "Linha Editorial", description: "Definição de temas proprietários e tom de voz." },
      { step: "03", title: "Produção e Distribuição", description: "Rotina de publicação consistente e otimizada." },
      { step: "04", title: "Conversão", description: "Scripts e abordagens para levar o engajamento para o CRM." }
    ],
    results: [
      { value: "Top 1%", label: "Autoridade no Nicho" },
      { value: "+5k", label: "Novos Decisores Conectados" },
      { value: "High", label: "Ticket de Contratos" }
    ]
  },
  "web-conversion": {
    number: "05",
    title: "Web & Conversion",
    subtitle: "Transforme seu site em uma máquina de vendas. Design premium, velocidade extrema e arquitetura focada em conversão B2B.",
    icon: LayoutTemplate,
    heroCta: "/diagnostico",
    color: "from-white/5 to-white/10",
    accent: "text-revgreen",
    whatWeDo: [
      { title: "High-Performance Dev", description: "Sites ultra-rápidos (Score 90+) que ranqueiam melhor no Google." },
      { title: "Conversion Design", description: "Layouts que guiam o olhar do decisor para o botão de 'Agendar Demo'." },
      { title: "SEO Técnico", description: "Estrutura semântica perfeita para dominar as keywords do seu nicho." },
      { title: "CMS Headless", description: "Gestão de conteúdo flexível para seu time de marketing voar sem depender de TI." }
    ],
    howItWorks: [
      { step: "01", title: "UX/UI Audit", description: "Análise de fricção e oportunidades de melhoria no fluxo atual." },
      { step: "02", title: "Wireframe & Copy", description: "Estrutura de persuasão antes de qualquer linha de código." },
      { step: "03", title: "Desenvolvimento", description: "Stack moderna (Next.js/React) para performance de elite." },
      { step: "04", title: "Analytics Setup", description: "Tagueamento avançado para medir cada clique e scroll." }
    ],
    results: [
      { value: "+3x", label: "Conversão (Lead)" },
      { value: "<1s", label: "Carregamento" },
      { value: "100%", label: "Mobile Optimized" }
    ]
  },
  "ai-operations": {
    number: "06",
    title: "AI Operations",
    subtitle: "Escale sua operação sem escalar o headcount. Agentes de IA que assumem tarefas cognitivas complexas.",
    icon: Cpu,
    heroCta: "/diagnostico",
    color: "from-white/5 to-white/10",
    accent: "text-revgreen",
    whatWeDo: [
      { title: "Support Agents", description: "Atendimento N1 que resolve 80% dos chamados sem humano." },
      { title: "Pre-Sales AI", description: "Qualificação de leads inbound e agendamento automático de reuniões." },
      { title: "Content AI", description: "Geração de briefings, posts e artigos baseados na voz da sua marca." },
      { title: "Internal Ops", description: "Automação de onboarding, contratos e relatórios financeiros." }
    ],
    howItWorks: [
      { step: "01", title: "Mapeamento", description: "Onde seu time gasta mais tempo com tarefas repetitivas?" },
      { step: "02", title: "Custom Training", description: "Treinamos o modelo com seus dados proprietários (RAG)." },
      { step: "03", title: "Integração", description: "Conectamos o agente ao seu Slack, CRM e Email." },
      { step: "04", title: "Supervisão", description: "Human-in-the-loop para garantir qualidade e evolução contínua." }
    ],
    results: [
      { value: "-70%", label: "CAC Operacional" },
      { value: "24/7", label: "Disponibilidade" },
      { value: "Zero", label: "Erro Humano" }
    ]
  },

  // === LEGACY SERVICES (Mapped to keep compatibility if accessed) ===
  "automacao": {
    number: "03",
    title: "Automação de Revenue",
    subtitle: "Automatizamos processos comerciais para gerar mais resultados com menos esforço.",
    icon: Zap,
    color: "from-gray-500/20 to-gray-900/40",
    accent: "text-white",
    heroCta: "/diagnostico",
    whatWeDo: [
      { title: "Automação de Processos", description: "Eliminar tarefas manuais e repetitivas." }
    ],
    howItWorks: [
      { step: "01", title: "Diagnóstico", description: "Entendemos o cenário atual." }
    ],
    results: [
      { value: "+173%", label: "Leads Qualificados" }
    ]
  },
};

const ServicosDetalhe = () => {
  const { slug } = useParams<{ slug: string }>();
  const service = slug ? servicosData[slug as keyof typeof servicosData] : null;

  if (!service) {
    return (
      <PageLayout>
        <PageHero title="Serviço não encontrado" cta={null} />
        <section className="bg-white py-16 text-center">
          <Link to="/servicos" className="inline-flex h-12 items-center rounded-lg bg-[#00CC6A] px-6 text-sm font-semibold text-black">Voltar para Serviços</Link>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <SEO
        title={`${service.title} - Consultoria RevHackers`}
        description={service.subtitle}
        canonical={`https://revhackers.com.br/servicos/${slug}`}
        breadcrumbs={[
          { name: "Home", url: "https://revhackers.com.br/" },
          { name: "Ecossistema", url: "https://revhackers.com.br/servicos" },
          { name: service.title, url: `https://revhackers.com.br/servicos/${slug}` }
        ]}
      />
      <PageHero title={service.title} sub={service.subtitle} />

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1216px] px-5 md:px-6">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="block text-sm font-semibold text-[#00853F]">O que fazemos</span>
            <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-black md:text-[40px]">As entregas deste serviço.</h2>
          </div>
          <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-4">
            {service.whatWeDo.map((item, i) => (
              <div key={item.title} className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-7">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 50% at 100% 0%, rgba(0,204,106,0.07), transparent 70%)' }} />
                <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#00CC6A] text-sm font-semibold text-black">{i + 1}</span>
                <h3 className="relative mt-5 text-xl font-bold leading-snug tracking-tight text-black">{item.title}</h3>
                <p className="relative mt-2 text-base leading-relaxed text-ink-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.14), transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08), transparent 70%)' }} />
        <div className="relative mx-auto max-w-[1216px] px-5 md:px-6">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="block text-sm font-semibold text-[#00CC6A]">Como funciona</span>
            <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">Do primeiro passo à operação rodando.</h2>
          </div>
          <div className="relative mt-12 md:mt-16">
            <div className="absolute left-0 right-0 top-[14px] hidden h-px bg-white/15 lg:block" aria-hidden="true" />
            <ol className="relative grid gap-4 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
              {service.howItWorks.map((step, i) => (
                <li key={step.title} className="relative lg:pt-10">
                  <span className="mb-3 flex h-[29px] w-[29px] items-center justify-center rounded-full border border-[#00CC6A] bg-black text-xs font-semibold text-white lg:absolute lg:left-0 lg:top-0 lg:mb-0">{i + 1}</span>
                  <div className="h-full rounded-3xl border border-white/10 bg-white/[0.03] p-6">
                    <h3 className="text-xl font-bold leading-snug text-white">{step.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-ink-300">{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <FinalCtaV2 />
    </PageLayout>
  );
};

export default ServicosDetalhe;
