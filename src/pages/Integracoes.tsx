import PageLayout from '@/components/layout/PageLayout';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';

const Integracoes = () => {
  return (
    <PageLayout>
      <SEO
        title="Integrações"
        description="Quais serviços de terceiros a RevHackers usa, para quê, e como você controla o acesso."
        canonical="https://revhackers.com.br/integracoes"
      />
      <PageHero compact title="Integrações" sub="Quais serviços de terceiros usamos, para quê, e como você controla o acesso." cta={null} />
      <section className="bg-white pb-24 pt-14 md:pt-20">
        <div className="mx-auto max-w-[720px] px-5">
          <div className="space-y-6 text-[17px] leading-[1.75] text-ink-700 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-black [&_p]:text-ink-700 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:text-ink-700 [&_a]:text-[#00995a] [&_a]:underline [&_strong]:text-black">
            <h2>1. Quem somos</h2>
            <p>A RevHackers é uma consultoria estratégica de receita B2B, marca da Revtech Systems LTDA, CNPJ 64.551.707/0001-79, Av. Paulista, 1636, sala 1105, Bela Vista, São Paulo, SP, CEP 01310-200. Esta página explica quais serviços de terceiros usamos e por quê.</p>
            <h2>2. Revtech, RevHackers, Funnels e UpReach</h2>
            <p>A Revtech Systems LTDA é a empresa por trás das marcas RevHackers e Funnels. A RevHackers presta consultoria. O Funnels é uma plataforma de CRM e automação comercial, e o UpReach é o módulo de prospecção dele, ambos com termos e política próprios.</p>
            <h2>3. Integrações que usamos neste site</h2>
            <ul>
              <li><strong>Agenda, formulários, chat e e-mail:</strong> Funnels, para registrar seu pedido, agendar o Diagnóstico e enviar confirmações e lembretes.</li>
              <li><strong>Hospedagem e entrega do site:</strong> Cloudflare.</li>
              <li><strong>Medição e mídia:</strong> Google Tag Manager, Google Analytics e Google Ads, e Meta (Pixel e anúncios), para medir resultados de campanhas.</li>
              <li><strong>Análise de uso:</strong> PostHog, somente após o seu aceite no aviso de cookies.</li>
            </ul>
            <h2>4. Contas Google</h2>
            <p>Quando uma integração pedir acesso a dados de uma conta Google, a autorização é sua, feita na tela de consentimento do Google. Pedimos apenas os escopos necessários. O uso e a transferência de informações recebidas das APIs do Google seguem a <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener noreferrer">Política de Dados do Usuário dos Serviços de API do Google</a>, incluindo os requisitos de Uso Limitado.</p>
            <h2>5. Controle e revogação</h2>
            <p>Você pode revogar o acesso a qualquer momento em myaccount.google.com/permissions. Para pedir a exclusão dos dados obtidos, escreva para <a href="mailto:privacidade@revhackers.com.br">privacidade@revhackers.com.br</a>. Respondemos em até 15 dias.</p>
            <h2>6. Mais informações</h2>
            <p><a href="/privacidade">Política de Privacidade</a> e <a href="/termos-de-uso">Termos de Uso</a>. Contato: <a href="mailto:privacidade@revhackers.com.br">privacidade@revhackers.com.br</a>.</p>
            <p>Última atualização: 8 de dezembro de 2026.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default Integracoes;
