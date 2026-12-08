import PageLayout from '@/components/layout/PageLayout';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';

const Privacidade = () => {
  return (
    <PageLayout>
      <SEO
        title="Política de Privacidade"
        description="Como a RevHackers, marca da Revtech Systems, coleta, usa e protege dados pessoais conforme a LGPD."
        canonical="https://revhackers.com.br/privacidade"
      />
      <PageHero compact title="Política de Privacidade" sub="Como a RevHackers trata seus dados pessoais, conforme a LGPD." cta={null} />
      <section className="bg-white pb-24 pt-14 md:pt-20">
        <div className="mx-auto max-w-[720px] px-5">
          <div className="space-y-6 text-[17px] leading-[1.75] text-ink-700 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-black [&_p]:text-ink-700 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:text-ink-700 [&_a]:text-[#00995a] [&_a]:underline [&_strong]:text-black">
            <p>A RevHackers é uma consultoria estratégica de receita B2B. Esta política explica quais dados pessoais tratamos quando você usa o site revhackers.com.br, para quê, com quem compartilhamos e como exercer seus direitos, conforme a Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018).</p>
            <h2>1. Quem somos</h2>
            <p>A RevHackers é uma marca da Revtech Systems LTDA, CNPJ 64.551.707/0001-79, Av. Paulista, 1636, sala 1105, Bela Vista, São Paulo, SP, CEP 01310-200. Nesta política, &quot;RevHackers&quot; e &quot;nós&quot; se referem à Revtech Systems LTDA, controladora dos dados pessoais tratados neste site.</p>
            <h2>2. Revtech, RevHackers, Funnels e UpReach</h2>
            <ul>
              <li><strong>RevHackers:</strong> consultoria estratégica de receita B2B. Este site é dela.</li>
              <li><strong>Funnels:</strong> plataforma de CRM e automação comercial (usefunnels.io), com termos e política de privacidade próprios.</li>
              <li><strong>UpReach:</strong> módulo de prospecção dentro do Funnels, com os mesmos termos e política do Funnels.</li>
            </ul>
            <p>Todas pertencem à Revtech Systems LTDA. Dados que você informa neste site não são misturados com dados de clientes dentro da plataforma Funnels.</p>
            <h2>3. Dados que coletamos</h2>
            <ul>
              <li><strong>Que você nos fornece:</strong> nome, e-mail, telefone, empresa, cargo e o que escrever em formulários, no agendamento do Diagnóstico, no chat ou em mensagens.</li>
              <li><strong>Coletados automaticamente:</strong> endereço IP, navegador, dispositivo, sistema operacional, páginas visitadas, tempo de permanência, origem da visita e identificadores de cookies.</li>
            </ul>
            <p>Não pedimos dados pessoais sensíveis. Por favor, não os envie.</p>
            <h2>4. Para que usamos e base legal</h2>
            <ul>
              <li>Responder pedidos, agendar e realizar o Diagnóstico: execução de procedimentos preliminares a contrato e consentimento.</li>
              <li>Confirmações e lembretes do agendamento: execução de procedimentos preliminares a contrato.</li>
              <li>Enviar conteúdos e novidades: consentimento ou legítimo interesse, com opção de sair a qualquer momento.</li>
              <li>Contato comercial B2B: legítimo interesse, com direito de oposição.</li>
              <li>Medir e melhorar o site e as campanhas: consentimento para cookies não essenciais.</li>
              <li>Segurança, prevenção a fraudes e obrigações legais: legítimo interesse e obrigação legal.</li>
            </ul>
            <h2>5. Com quem compartilhamos</h2>
            <p>Compartilhamos apenas o necessário com prestadores que operam nossos processos. Não vendemos dados pessoais.</p>
            <ul>
              <li>CRM, formulários, agenda, chat e e-mail: Funnels.</li>
              <li>Hospedagem e entrega do site: Cloudflare.</li>
              <li>Medição e mídia: Google (Tag Manager, Analytics e Ads) e Meta (Pixel e anúncios).</li>
              <li>Análise de uso e gravação de sessões: PostHog, somente após o seu aceite (veja a seção 6).</li>
              <li>Autoridades, quando exigido por lei.</li>
            </ul>
            <h2>6. Cookies e análise de uso</h2>
            <p>Ao entrar no site, você vê um aviso de cookies e escolhe aceitar ou recusar. Sem o seu aceite, não carregamos a ferramenta de análise de comportamento.</p>
            <ul>
              <li><strong>Essenciais:</strong> necessários para o site funcionar.</li>
              <li><strong>Estatísticos e de marketing:</strong> Google Tag Manager, Google Analytics, Google Ads e Meta Pixel medem visitas e resultados de campanhas e podem guardar a origem do clique (como gclid, fbclid, fbc e fbp), associando-a ao seu formulário ou agendamento.</li>
              <li><strong>PostHog (só com aceite):</strong> mede como o site é usado e grava sessões de navegação para melhorarmos páginas e formulários. Tudo o que você digita em campos de formulário é mascarado e não sai do seu navegador. Guarda dados no armazenamento local e em cookie do seu navegador.</li>
            </ul>
            <p>Você pode recusar ou apagar cookies a qualquer momento nas configurações do navegador e mudar a escolha limpando os dados do site.</p>
            <h2>7. Uso de dados obtidos por meio das APIs do Google</h2>
            <p>O uso e a transferência, para qualquer outro aplicativo, de informações recebidas das APIs do Google seguirão a <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Política de Dados do Usuário dos Serviços de API do Google</a>, incluindo os requisitos de Uso Limitado.</p>
            <ul>
              <li>Só acessamos dados de uma conta Google com a sua autorização expressa, na tela de consentimento do Google, e apenas pelos escopos necessários à funcionalidade que você pediu.</li>
              <li>Não usamos esses dados para publicidade, nem os vendemos ou transferimos a anunciantes ou corretores de dados.</li>
              <li>Pessoas não leem esses dados, exceto com o seu consentimento, por segurança, por lei ou em forma agregada para operação interna.</li>
              <li>Você revoga o acesso a qualquer momento em myaccount.google.com/permissions ou escrevendo para o e-mail da seção 12. Excluímos os dados obtidos do Google em até 15 dias após a revogação ou o pedido.</li>
            </ul>
            <h2>8. Retenção</h2>
            <p>Leads e contatos: até 24 meses após o último contato ou até você pedir a exclusão. Clientes: durante o contrato e pelos prazos legais. Depois, excluímos ou anonimizamos.</p>
            <h2>9. Transferência internacional</h2>
            <p>Alguns prestadores citados na seção 5 armazenam ou processam dados fora do Brasil. Nesses casos aplicamos o art. 33 da LGPD e exigimos garantias contratuais dos prestadores.</p>
            <h2>10. Segurança, menores e links externos</h2>
            <p>Protegemos os dados com HTTPS e controle de acesso, mas nenhum método é 100% seguro. Não tratamos dados de menores de 18 anos de propósito. O site pode ter links para sites de terceiros, que têm suas próprias políticas.</p>
            <h2>11. Seus direitos</h2>
            <p>Pelo art. 18 da LGPD você pode pedir confirmação e acesso, correção, anonimização, bloqueio ou eliminação, portabilidade, informação sobre compartilhamento, revogação do consentimento e oposição ao tratamento por legítimo interesse. Respondemos em até 15 dias. Você também pode reclamar à ANPD (gov.br/anpd).</p>
            <h2>12. Contato e encarregado</h2>
            <ul>
              <li>Revtech Systems LTDA, CNPJ 64.551.707/0001-79, Av. Paulista, 1636, sala 1105, Bela Vista, São Paulo, SP, CEP 01310-200</li>
              <li>Encarregado de dados (DPO): Giulliano Alves</li>
              <li>E-mail: <a href="mailto:privacidade@revhackers.com.br">privacidade@revhackers.com.br</a></li>
            </ul>
            <h2>13. Alterações</h2>
            <p>Se esta política mudar de forma relevante, avisamos por e-mail ou aqui no site. Vale a versão publicada nesta página.</p>
            <p>Última atualização: 8 de dezembro de 2026.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Privacidade;
