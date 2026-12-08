export interface MaterialCopy { headline: string; lead: string; who: string; bullets: string[] }

/** Texto por material (landing). Sem métricas: só o que o próprio material descreve. */
export const materialsCopy: Record<string, MaterialCopy> = {
    "framework-ia-meta-ads": {
        "headline": "Do clique no anúncio à reunião com o executivo de vendas, com um agente de IA",
        "lead": "Mostra como um agente de IA recebe leads de Meta Ads e WhatsApp, enriquece cada contato com dados de CNPJ e porte, pontua com BANT ou MEDDIC e agenda a reunião com o executivo de vendas.",
        "who": "Times B2B que já pagam por lead e perdem tempo, ou oportunidade, entre o clique e a primeira resposta humana.",
        "bullets": [
            "Arquitetura do fluxo, do lead ao agendamento",
            "Qualificação com BANT ou MEDDIC feita pelo agente",
            "Exemplos fictícios para adaptar à sua operação"
        ]
    },
    "plano-acao-90-dias": {
        "headline": "Um plano de 90 dias para os primeiros três meses em uma nova função",
        "lead": "Roteiro em três fases (aprender, contribuir e otimizar) para estruturar os primeiros 90 dias em uma nova posição, projeto ou mudança de área.",
        "who": "Quem está em onboarding, foi promovido ou assumiu uma nova área, e gestores que acompanham essa transição.",
        "bullets": [
            "Plano semana a semana para cada fase",
            "Metas SMART, modelo STARS e cadência de feedback",
            "Template de acompanhamento semanal e checklists de 30, 60 e 90 dias"
        ]
    },
    "guia-agent-builder": {
        "headline": "Como montar um agente de atendimento e qualificação no OpenAI Agent Builder",
        "lead": "Manual para construir, configurar e implantar um agente B2B no OpenAI Agent Builder, ligado ao CRM e ao WhatsApp, para responder leads rápido e fora do horário comercial.",
        "who": "Times comerciais B2B que recebem leads inbound e demoram a responder, ou perdem leads fora do horário.",
        "bullets": [
            "Arquitetura do agente: entrada, assistente, base de conhecimento e ferramentas",
            "Roteamento, prompt e medição",
            "Passos de implantação e agenda de revisão"
        ]
    },
    "crm-estrategico": {
        "headline": "Como estruturar o CRM para o lead virar reunião realizada",
        "lead": "Guia para padronizar a entrada de dados no CRM, eliminar a poluição de tags, definir campos de seleção única e configurar lead scoring.",
        "who": "Fundadores, gestores comerciais e responsáveis por RevOps que já usam CRM e têm tags criadas à mão.",
        "bullets": [
            "Matriz de campos e modelo de scoring",
            "Script, métricas e checklist de implantação",
            "Mapa da cadeia: entrada do lead, pontuação, responsável e medição"
        ]
    },
    "transforme-linkedin": {
        "headline": "Como usar o LinkedIn do fundador para abrir conversas e marcar reuniões",
        "lead": "Guia para usar o perfil pessoal de fundadores e executivos B2B para abrir conversas: proposta de valor clara, conexão sem pitch, conteúdo que ensina e mensagens úteis no momento certo.",
        "who": "Empresas B2B com um líder que pode aparecer na rede com voz própria.",
        "bullets": [
            "Diagnóstico de por que o LinkedIn não gera reuniões",
            "Perfil, cadência de conexão e conteúdo",
            "Critérios para decidir quem merece uma conversa"
        ]
    },
    "guia-gtm": {
        "headline": "Estratégia go-to-market e operação de vendas B2B, do gargalo à execução",
        "lead": "Playbook para decidir onde competir, que problema investigar, como abrir conversas úteis e quando ampliar a operação, sem confundir atividade com receita.",
        "who": "Fundadores e líderes de receita B2B.",
        "bullets": [
            "Matriz de diagnóstico: do sintoma à investigação",
            "Seções de estratégia e de operação com o time comercial",
            "Roteiro de revisão para a gestão"
        ]
    },
    "linkedin-outreach": {
        "headline": "Como pesquisar, conectar e fazer follow-up no LinkedIn em quatro toques",
        "lead": "Método para pesquisar o prospect antes de escrever, montar uma mensagem de conexão que provoca resposta real e conduzir uma cadência de quatro toques.",
        "who": "SDRs, AEs e founders que prospectam ativamente e veem a aceitação e as respostas caírem.",
        "bullets": [
            "Processo de pesquisa e modelos de mensagem",
            "Cadência de follow-up de quatro toques",
            "Medição e plano de implementação"
        ]
    },
    "timing-sales-playbook": {
        "headline": "Quando abordar o prospect: vendas por timing",
        "lead": "Método para decidir quando abordar e como conduzir a conversa de acordo com a fase emocional do prospect. Qualificação diz se a empresa pode comprar; timing diz se ela quer comprar agora.",
        "who": "Vendedores e founders que já têm ICP e discurso definidos, mas sentem que o momento de cada abordagem é aleatório.",
        "bullets": [
            "Como ler o momento do prospect",
            "Condução da conversa por fase",
            "Aplicação sobre um ICP já definido"
        ]
    },
    "contato-decisores": {
        "headline": "Como chegar a decisores por telefone e e-mail corporativo, de forma ética",
        "lead": "Processo para sair da dependência exclusiva do LinkedIn e chegar a decisores por telefone e e-mail, com fontes legítimas, validação do endereço e registro da tentativa.",
        "who": "SDRs e AEs que dependem quase só do LinkedIn, sentem o canal saturado ou travam em assistentes e gatekeepers.",
        "bullets": [
            "Cinco etapas: fontes, padrão de e-mail, validação, ligação e registro",
            "Exemplos ilustrativos de script e de cadastro",
            "Critérios de decisão e plano de implementação"
        ]
    },
    "framework-clickup": {
        "headline": "Como organizar projetos de growth no ClickUp sem recomeçar do zero",
        "lead": "Modelo para organizar projetos com Space, Folder, Sprint e Task, templates por tipo de entrega e estados que mostram em que etapa cada projeto parou.",
        "who": "Operações de growth e consultorias que entregam projetos recorrentes e sentem que cada projeto novo começa do zero.",
        "bullets": [
            "Estrutura Space, Folder, Sprint e Task",
            "Checklists por projeto e por revisão",
            "Critério para decidir entre processo manual e automatizado"
        ]
    },
    "servidor-ia-local": {
        "headline": "Como dimensionar um servidor de IA local para rodar LLMs",
        "lead": "Guia para dimensionar hardware de inferência de modelos de linguagem rodando localmente, da placa de consumo ao cluster, com custos de referência e critérios de decisão.",
        "who": "Líderes de tecnologia, operações e dados que precisam decidir entre infraestrutura própria e nuvem antes de comprar equipamento.",
        "bullets": [
            "Mapa de decisão de hardware",
            "Custos de referência e velocidade esperada",
            "Critérios para escolher entre local e nuvem"
        ]
    },
    "growth-score-guia-acao": {
        "headline": "Como transformar o resultado do Growth Score em um plano de 30 dias",
        "lead": "Guia para ler o resultado do Growth Score e converter cada ponto fraco em plano de ação, cobrindo os cinco pilares do diagnóstico.",
        "who": "Founders e gestores comerciais que já geram receita, mas sentem que o crescimento travou em um ponto que ainda não sabem nomear.",
        "bullets": [
            "Mapa dos cinco pilares",
            "Como descobrir o pilar dominante",
            "Roteiro de execução e agenda de revisão"
        ]
    },
    "site-score-guia-acao": {
        "headline": "Como transformar o resultado do Site Score em ações para o seu site",
        "lead": "Guia de ação para interpretar o resultado do Site Score e decidir o que corrigir primeiro no site.",
        "who": "Quem fez o diagnóstico do Site Score e quer saber o que fazer com o resultado.",
        "bullets": [
            "Leitura do resultado por pilar",
            "Ações priorizadas",
            "Checklist para acompanhar a evolução"
        ]
    },
    "founder-score-guia-acao": {
        "headline": "Como transformar o Founder Score em pipeline gerado pela presença do fundador",
        "lead": "Guia para interpretar o resultado do Founder Score e converter o tempo que o fundador já dedica à presença pessoal em ativo de geração de pipeline.",
        "who": "Founders e sócios de empresas B2B que entendem o Founder-Led Growth como alavanca, mas não sabem em que estágio estão.",
        "bullets": [
            "Os quatro pilares do Founder Score",
            "Tabela de níveis e uma ação por pilar",
            "Checklist de 30 dias"
        ]
    },
    "revenue-score-guia-acao": {
        "headline": "Como corrigir os gargalos de RevOps apontados pelo Revenue Score",
        "lead": "Guia para interpretar o resultado do Revenue Score e transformar cada gargalo de RevOps em uma correção concreta, nos cinco pilares avaliados.",
        "who": "Gestores comerciais e founders que já têm CRM e processo, mas suspeitam de atrito escondido entre marketing e vendas.",
        "bullets": [
            "O que o Revenue Score mede",
            "Nível em cada pilar e uma correção por vez",
            "Acompanhamento em 30, 60 e 90 dias"
        ]
    },
    "playbook-handoff-vendas-cs": {
        "headline": "Como passar o cliente de Vendas para Customer Success sem perder contexto",
        "lead": "Playbook para a passagem de uma oportunidade ganha para a entrega e o Customer Success, com prazo por etapa, informação mínima e acompanhamento do estado de cada handoff.",
        "who": "Operações B2B com processo comercial estruturado, em que a entrega recebe a conta sem contexto ou o cliente some depois do fechamento.",
        "bullets": [
            "Fluxo do handoff, do fechamento ao onboarding ativo",
            "SLA por etapa e informação mínima",
            "State machine para acompanhar cada handoff"
        ]
    },
    "matriz-compensacao-vendas-b2b": {
        "headline": "Como definir pagamento e metas de SDRs e AEs a partir da receita necessária",
        "lead": "Modelo para definir como SDRs e AEs são pagos e quanto precisam vender, com a quota calculada de trás para frente a partir da receita do período.",
        "who": "Empresas B2B com time de vendas em que o plano de pagamento puxa volume, mas não o fechamento certo.",
        "bullets": [
            "Conta da receita até a quota individual",
            "Mecanismos: fixo e variável, rampa, acelerador e clawback",
            "Erros comuns e plano de 90 dias"
        ]
    },
    "guia-precificacao-saas-b2b": {
        "headline": "Como escolher entre per-seat, usage-based e tiered para o seu SaaS B2B",
        "lead": "Framework para escolher o modelo de precificação de serviços e SaaS B2B a partir de três perguntas sobre como o valor entregue escala.",
        "who": "Founders e gestores comerciais que definiram o preço no lançamento por intuição ou copiando concorrente e nunca revisaram com método.",
        "bullets": [
            "Lógica de decisão em três perguntas",
            "Comparação entre per-seat, usage-based e tiered",
            "Checklist de implementação e plano de 90 dias"
        ]
    },
    "framework-territorios-contas-b2b": {
        "headline": "Como dividir contas e prospects entre vendedores e SDRs por território",
        "lead": "Método para distribuir a base de contas por território, vertical ou porte, com uma matriz de critérios que define prioridade e dono de cada conta.",
        "who": "Operações B2B com ICP e CRM definidos que ainda distribuem leads por \"quem pegar primeiro\".",
        "bullets": [
            "Quatro movimentos: eixo, classificação, conflitos e revisão",
            "Regras, exemplo e plano de implantação",
            "Erros a evitar e revisão trimestral"
        ]
    },
    "framework-prime-o-playbook-definitivo-de-comentarios-de-autoridade-no-linkedin-b2b": {
        "headline": "Como construir autoridade no LinkedIn apenas com comentários estratégicos",
        "lead": "Método para construir autoridade no LinkedIn exclusivamente com comentários, organizados em cinco pilares, com estrutura fixa, ritmo semanal e acompanhamento das respostas.",
        "who": "Profissionais B2B que querem ganhar presença no LinkedIn sem depender de publicar posts.",
        "bullets": [
            "Por que comentários constroem autoridade",
            "Cinco pilares com estrutura fixa de comentário",
            "Ritmo semanal e acompanhamento das respostas"
        ]
    },
    "matriz-roteamento-ia-qual-modelo-usar-em-cada-tarefa": {
        "headline": "Qual modelo de IA usar em cada tarefa, para reduzir o custo da operação",
        "lead": "Matriz para decidir em qual modelo de IA rodar cada tarefa, em três camadas (barato, intermediário e caro), com 12 tipos de tarefa mapeados.",
        "who": "Times que usam IA em operações de receita e querem controlar o custo sem perder qualidade de entrega.",
        "bullets": [
            "Matriz de 12 tipos de tarefa em 3 camadas",
            "Mapa da arquitetura de roteamento",
            "Premissas para adaptar à sua operação"
        ]
    },
    "prospeccao-ultra-segmentada-7-dados": {
        "headline": "Prospecção ultra-segmentada: 7 campos de filtro e cadência multicanal",
        "lead": "Framework para estruturar uma prospecção baseada em dados precisos e sinais reais, com sete campos de filtro e cadências multicanal.",
        "who": "Fundadores e líderes de receita B2B que querem relevância em vez de volume na prospecção.",
        "bullets": [
            "Arquitetura da prospecção ultra-segmentada",
            "Sete campos de filtro",
            "Cadência multicanal e governança"
        ]
    },
    "conferencia-fatos-prospeccao-ia-guia-pratico": {
        "headline": "Como conferir os fatos de uma mensagem de prospecção feita com IA antes de enviar",
        "lead": "Método para conferir fatos, registrar evidências e revisar mensagens de prospecção com IA antes do envio.",
        "who": "Quem usa IA para escrever mensagens de prospecção e precisa evitar afirmações erradas sobre o lead.",
        "bullets": [
            "Matriz de evidências",
            "Critérios de decisão e prompts de revisão",
            "A lâmina original"
        ]
    },
    "prospeccao-sinais-icp-guia-pratico": {
        "headline": "Como validar o ICP com sinais públicos antes de escrever a mensagem",
        "lead": "Como validar o ICP com sinais públicos e montar uma ficha com fatos datados antes de escrever qualquer mensagem de prospecção.",
        "who": "Quem prospecta B2B e quer abordar só contas que de fato se encaixam.",
        "bullets": [
            "Sinais públicos para validar o ICP",
            "Ficha com fatos datados",
            "Ordem de trabalho antes da primeira mensagem"
        ]
    },
    "mensagem-4-pecas-guia-pratico": {
        "headline": "A mensagem de prospecção B2B em quatro peças",
        "lead": "Como estruturar uma mensagem de prospecção B2B em quatro peças: fato datado, leitura, prova opcional e pergunta final.",
        "who": "Quem escreve mensagens de prospecção e quer um formato claro e verificável.",
        "bullets": [
            "As quatro peças da mensagem",
            "Quando usar a prova opcional",
            "Como fechar com uma pergunta"
        ]
    },
    "cadencia-linkedin-guia-pratico": {
        "headline": "Como transformar a cadência de prospecção em agenda, com dia, hora e teto",
        "lead": "Como transformar a cadência de prospecção em agenda com dia, hora, teto e saída definidos, sem insistência.",
        "who": "Quem conduz cadências de prospecção e quer ritmo previsível.",
        "bullets": [
            "Agenda diária da cadência",
            "Teto e regra de saída",
            "Exemplo de rotina"
        ]
    },
    "mala-direta-prospeccao-por-sinal-guia-pratico": {
        "headline": "Mala direta ou prospecção por sinal: como escrever a primeira mensagem",
        "lead": "Como separar mala direta de prospecção por sinal e escrever a primeira mensagem apenas a partir de um fato verificável com fonte.",
        "who": "Quem prospecta B2B e quer sair do envio em massa e abordar por motivo real.",
        "bullets": [
            "Diferença entre mala direta e prospecção por sinal",
            "Regra do fato verificável com fonte",
            "Modelo de primeira mensagem"
        ]
    },
    "persistencia-follow-up-sem-perseguicao-guia-pratico": {
        "headline": "Quando insistir, mudar de abordagem ou parar um follow-up automatizado",
        "lead": "Como decidir quando insistir, quando mudar de abordagem e quando parar um follow-up automatizado sem virar perseguição.",
        "who": "Quem opera follow-ups automatizados e quer limites claros.",
        "bullets": [
            "Critérios para insistir ou parar",
            "Quando trocar a abordagem",
            "Regras de parada"
        ]
    },
    "precisao-de-fatos-antes-do-envio-guia-pratico": {
        "headline": "Cinco perguntas para validar os fatos de uma mensagem antes de enviar",
        "lead": "Como classificar mensagens por precisão e personalização e aplicar cinco perguntas de checagem de fatos antes de qualquer envio.",
        "who": "Quem envia mensagens de prospecção personalizadas e quer reduzir erros de fato.",
        "bullets": [
            "Classificação por precisão e personalização",
            "Cinco perguntas de checagem",
            "Critério de envio ou descarte"
        ]
    },
    "da-nota-a-call-convite-linkedin-guia-pratico": {
        "headline": "Como usar a nota do convite no LinkedIn e esperar o pedido antes de oferecer",
        "lead": "Como usar uma nota curta com fato público em convites de LinkedIn e esperar o pedido antes de apresentar a oferta.",
        "who": "Quem prospecta por convites no LinkedIn.",
        "bullets": [
            "Nota curta com fato público",
            "Quando esperar o pedido",
            "Do aceite à call"
        ]
    },
    "maquina-de-vendas-como-servico-guia-pratico": {
        "headline": "A máquina de vendas em sete camadas, da captura à medição",
        "lead": "Guia para organizar a máquina de vendas em sete camadas, da demanda à medição, com entradas, saídas, papéis e métricas.",
        "who": "Gestores que querem enxergar a operação comercial como um sistema.",
        "bullets": [
            "Sete camadas com entradas, saídas e papéis",
            "Checklist e prompt de revisão",
            "Exemplo fictício e a arte original"
        ]
    },
    "captura-demanda-post-crm-guia-pratico": {
        "headline": "Como transformar um post em pedido explícito e registrar a origem no CRM",
        "lead": "Método para transformar a atenção de uma publicação em pedido explícito, registrar o pedido no CRM com origem e conduzir o contato por grau de conexão.",
        "who": "Quem publica conteúdo B2B e quer ligar a atenção a oportunidades no CRM.",
        "bullets": [
            "Caminhos de captura do pedido",
            "Registro da origem no CRM",
            "Métricas com fórmulas, checklist e prompt de revisão"
        ]
    },
    "crm-no-centro-aprovacao-ia-guia-pratico": {
        "headline": "Como aprovar rascunhos de IA antes do envio, com o CRM no centro",
        "lead": "Guia para aprovar rascunhos gerados por IA antes do envio, com congelamento do texto, tags de erro e estados da conversa.",
        "who": "Quem usa IA para redigir respostas e quer manter aprovação humana antes do envio.",
        "bullets": [
            "Congelamento do texto aprovado",
            "Tags de erro e estados da conversa",
            "A arte original sobre o CRM no centro"
        ]
    },
    "venda-anuncio-google-ads-ciclo-fechado-guia-pratico": {
        "headline": "Como fechar o ciclo entre a venda ganha e o anúncio no Google Ads",
        "lead": "Guia para fechar o ciclo entre anúncio e venda ganha, com origem gravada no CRM, identificador do clique, consentimento e conversão de volta ao anúncio.",
        "who": "Quem anuncia no Google Ads e quer que a plataforma aprenda com vendas reais.",
        "bullets": [
            "Origem gravada no CRM",
            "Identificador do clique e consentimento",
            "Conversão de volta ao anúncio"
        ]
    },
    "do-sim-ao-crm-aprovacao-pronta-guia-pratico": {
        "headline": "Como tratar o sim de um lead em mensagem direta sem esfriar a conversa",
        "lead": "Como tratar o sim de um lead em mensagem direta: classificar a resposta, entregar o material, registrar o contato no CRM e encaminhar a uma pessoa o que exige conversa.",
        "who": "Quem recebe respostas positivas de leads e quer agir rápido e registrar tudo.",
        "bullets": [
            "Classificação da resposta",
            "Entrega do material e registro no CRM",
            "Quando encaminhar a uma pessoa"
        ]
    },
    "ferramentas-soltas-maquina-conectada-guia-pratico": {
        "headline": "Como ligar LinkedIn, WhatsApp, e-mail, agenda, anúncios e CRM em uma operação só",
        "lead": "Como ligar LinkedIn, WhatsApp, e-mail, agenda, anúncios e CRM em uma operação com registro único, regras de parada e métricas por etapa.",
        "who": "Quem usa várias ferramentas soltas e perde a visão do lead.",
        "bullets": [
            "Registro único do lead",
            "Regras de parada",
            "Métricas por etapa"
        ]
    },
    "descarte-antes-do-toque-guia-pratico": {
        "headline": "Como descartar candidatos antes do primeiro toque na prospecção",
        "lead": "Filtro em três etapas para descartar candidatos antes do primeiro toque: motivos de descarte com critério, ficha só com fatos datados e gate humano antes de qualquer visita ou convite.",
        "who": "Quem prospecta B2B e quer abordar menos contas, com mais critério.",
        "bullets": [
            "Motivos de descarte com critério",
            "Ficha com fatos datados e fontes abertas",
            "Gate humano antes do convite"
        ]
    },
    "pesos-sinais-prospeccao-guia-pratico": {
        "headline": "Como ordenar a fila de prospecção pelo peso dos sinais de compra",
        "lead": "Método para classificar sinais de compra por fonte e peso, exigir fatos datados e ordenar a fila de prospecção com o motivo de cada posição registrado.",
        "who": "Quem decide a quem abordar primeiro e quer registrar o porquê.",
        "bullets": [
            "Classificação dos sinais por fonte e peso",
            "Exigência de fatos datados",
            "Fila ordenada com motivo registrado"
        ]
    },
    "icp-exclusoes-triagem-guia-pratico": {
        "headline": "Como filtrar empresa e cargo na triagem, com exclusões permanentes",
        "lead": "Triagem em duas camadas, empresa e pessoa, com exclusões permanentes, árvore de decisão para dúvidas e regra de que, na dúvida, a conta vai para pesquisa e não para abordagem.",
        "who": "Quem faz a triagem de contas e quer um ICP que também diga não.",
        "bullets": [
            "Duas camadas: empresa e pessoa",
            "Exclusões permanentes",
            "Árvore de decisão para casos de dúvida"
        ]
    },
    "pareto-alcance-linkedin-guia-pratico": {
        "headline": "Como achar os poucos posts do LinkedIn que concentram o alcance",
        "lead": "Método para separar, em uma janela fechada de posts do LinkedIn, os poucos que concentram o alcance, com fórmulas simples e revisão por outra pessoa.",
        "who": "Quem publica no LinkedIn e quer entender o que de fato carrega o resultado.",
        "bullets": [
            "Janela fechada de posts",
            "Fórmulas simples para a curva",
            "Registro do que fica abaixo da curva"
        ]
    },
    "feed-linkedin-o-que-le-guia-pratico": {
        "headline": "O que o feed do LinkedIn lê no seu post: identidade, isca e frequência",
        "lead": "Guia sobre os sinais que o feed do LinkedIn lê em cada post, com revisão de isca, texto genérico e hashtags, cadência semanal e métricas por fórmula, sem promessa de alcance.",
        "who": "Quem publica no LinkedIn e quer revisar o próprio conteúdo com critério.",
        "bullets": [
            "Revisão de isca, texto genérico e hashtags",
            "Cadência semanal",
            "Métricas por fórmula"
        ]
    },
    "comentario-que-vira-conversa-guia-pratico": {
        "headline": "Como comentar em posts do público certo e abrir conversa",
        "lead": "Guia para comentar em posts do público certo: fila com filtros, triagem pela tese, quatro peças por comentário, fechos que abrem conversa e revisão antes da publicação.",
        "who": "Quem usa comentários no LinkedIn para prospecção e relacionamento.",
        "bullets": [
            "Fila com filtros e descartes registrados",
            "Quatro peças por comentário",
            "Revisão antes de publicar"
        ]
    },
    "filtro-comentarios-descarte-guia-pratico": {
        "headline": "O que aprender quando uma passada de comentários termina sem resultado",
        "lead": "Guia para ler uma passada de comentários sem resultado: funil completo, motivos de descarte, busca antes da régua, regra da marca e métricas de descarte.",
        "who": "Quem automatiza ou delega comentários e precisa entender por que nada foi publicado.",
        "bullets": [
            "Funil completo da passada",
            "Motivos de descarte",
            "Métricas de descarte por fórmula"
        ]
    },
    "oferta-por-lead-cadencia-guia-pratico": {
        "headline": "Uma oferta por lead em cadência, em vez de um PDF para todos",
        "lead": "Guia para montar uma oferta por lead em cadência: tipos de oferta, regra de pronto antes do lote, agenda para conversas e métricas de entrega por fórmula.",
        "who": "Quem conduz cadências e quer ofertas específicas para cada lead.",
        "bullets": [
            "Tipos de oferta",
            "Regra de pronto antes do lote",
            "Página pública limpa e métricas"
        ]
    },
    "limites-ritmo-seguro-cadencia-linkedin-guia-pratico": {
        "headline": "Limites e ritmo seguro para cadências de LinkedIn",
        "lead": "Método para registrar tetos, distribuir o ritmo de envios e definir regras de parada em cadências de LinkedIn.",
        "who": "Quem opera cadências no LinkedIn e quer ritmo controlado.",
        "bullets": [
            "Tabela de tetos",
            "Decisões de parada",
            "Checklist, métricas com fórmulas e a lâmina original"
        ]
    },
    "dupla-revisao-fatos-mensagens-guia-pratico": {
        "headline": "Dupla checagem antes de cada convite escrito com IA",
        "lead": "Método para separar redação e conferência de mensagens de prospecção com IA, com conferência fato a fato e revisão independente do lead.",
        "who": "Quem usa IA em convites e mensagens e quer uma revisão independente.",
        "bullets": [
            "Redação e conferência separadas",
            "Critérios de decisão",
            "Prompt de revisão e métricas com fórmulas"
        ]
    },
    "vaga-sinal-compra-fonte-guia-pratico": {
        "headline": "Quando uma vaga aberta vira motivo legítimo de abordagem",
        "lead": "Método para triar vagas de receita, confirmar fonte e data e separar hipótese de fato antes de citar uma contratação em mensagem.",
        "who": "Quem usa vagas como sinal de compra na prospecção.",
        "bullets": [
            "Portão de decisão e ficha do sinal",
            "Separação entre hipótese e fato",
            "Prompt de triagem com revisão humana"
        ]
    },
    "origem-perdida-redirecionamento-rastreio-guia-pratico": {
        "headline": "Como manter a origem do clique até o CRM quando há redirecionamento",
        "lead": "Guia para localizar onde a origem do clique se perde no redirecionamento até o CRM, com cookie de primeiro clique após consentimento e limpeza da URL.",
        "who": "Quem mede campanhas e perde a origem entre o clique e o CRM.",
        "bullets": [
            "Cookie de primeiro clique após consentimento",
            "Parâmetro de contato correto e URL limpa",
            "Prompt de auditoria e indicadores com fórmulas"
        ]
    },
    "consentimento-medicao-google-ads-guia-pratico": {
        "headline": "Como o aceite de consentimento muda o que o Google Ads aprende",
        "lead": "Guia para montar a medição que começa negada, grava a origem só após o aceite e separa eventos de análise de conversões no Google Ads.",
        "who": "Quem mede conversões do Google Ads e precisa respeitar o consentimento.",
        "bullets": [
            "Medição que começa negada",
            "Dados pessoais fora da URL",
            "Prompt de auditoria, checklist e indicadores"
        ]
    },
    "revisao-diaria-google-ads-guia-pratico": {
        "headline": "Revisão diária do Google Ads: ler tudo, propor e executar só o aprovado",
        "lead": "Método para ler a conta todos os dias, propor alterações com identificador completo, executar só o que uma pessoa aprovou e registrar cada mudança.",
        "who": "Quem gere contas de Google Ads e quer aprovação e registro de cada mudança.",
        "bullets": [
            "Tabela de passos e tipos de proposta",
            "Aprovação pelo nome e recibo verificado",
            "Indicadores, checklist e prompt de revisão"
        ]
    },
    "painel-do-post-a-venda-guia-pratico": {
        "headline": "O painel que mede cada etapa, do post ao contrato",
        "lead": "Guia para ligar o pedido de material ao contato no CRM, separar o que está medido do que não está e montar um painel de impressões até vendas.",
        "who": "Quem quer medir o caminho do conteúdo até a venda com honestidade sobre o que ainda não está medido.",
        "bullets": [
            "Ligação do pedido de material ao contato",
            "Separação entre medido e não medido",
            "Painel com janela de datas e status"
        ]
    }
};
