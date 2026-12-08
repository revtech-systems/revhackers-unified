import PageLayout from '@/components/layout/PageLayout';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';

const TermosDeUso = () => {
  return (
    <PageLayout>
      <SEO
        title="Termos de Uso"
        description="Condições de uso do site e dos serviços da RevHackers, consultoria estratégica de receita B2B."
        canonical="https://revhackers.com.br/termos-de-uso"
      />
      <PageHero compact title="Termos de Uso" sub="Condições gerais de uso dos serviços da RevHackers." cta={null} />
      <section className="bg-white pb-24 pt-14 md:pt-20">
        <div className="mx-auto max-w-[720px] px-5">
          <div className="space-y-6 text-[17px] leading-[1.75] text-ink-700 [&_h2]:mt-12 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-black [&_p]:text-ink-700 [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:list-disc [&_li]:text-ink-700 [&_a]:text-[#00995a] [&_a]:underline [&_strong]:text-black">
            <h2>1. Aceitação dos termos</h2>
            <p>Ao usar o site revhackers.com.br e os serviços da RevHackers, você concorda com estes termos.</p>
            <h2>2. Quem somos e o que fazemos</h2>
            <p>A RevHackers é uma consultoria estratégica de receita B2B. Não somos agência de marketing nem software house. Somos uma marca da Revtech Systems LTDA, CNPJ 64.551.707/0001-79, Av. Paulista, 1636, sala 1105, Bela Vista, São Paulo, SP, CEP 01310-200.</p>
            <h2>3. Consultoria e produtos</h2>
            <ul>
              <li><strong>Consultoria:</strong> serviço da RevHackers, contratado por proposta e contrato próprios, que prevalecem sobre estes termos no que tratarem.</li>
              <li><strong>Funnels e UpReach:</strong> produtos de software com termos de uso e política de privacidade próprios.</li>
            </ul>
            <h2>4. Diagnóstico Comercial</h2>
            <p>Conversa de 30 minutos, sem custo. O horário vale após a confirmação e pode ser remarcado ou cancelado pelo link recebido. Não é garantia de resultado nem obriga ninguém a contratar.</p>
            <h2>5. Uso adequado</h2>
            <p>Você se compromete a informar dados verdadeiros, não usar o site para fins ilegais, spam ou fraude, não tentar acessar áreas restritas, não copiar o site por meios automatizados sem autorização e não se passar por outra pessoa. Podemos limitar acessos que violem estes termos.</p>
            <h2>6. Integrações com serviços de terceiros</h2>
            <p>Usamos serviços de terceiros para operar o site e prestar nossos serviços, listados em <a href="/integracoes">revhackers.com.br/integracoes</a>. Quando uma integração pedir acesso a dados da sua conta (por exemplo, Google), pediremos sua autorização expressa, usaremos o acesso só para a finalidade informada e você pode revogá-lo a qualquer momento. Os termos desses terceiros valem para o uso dos serviços deles.</p>
            <h2>7. Propriedade intelectual</h2>
            <p>Textos, marcas, layouts, códigos, metodologias e materiais são da Revtech Systems ou de seus licenciadores. Você pode usar materiais gratuitos para uso interno. É proibido copiar, revender ou criar obras derivadas sem autorização por escrito.</p>
            <h2>8. Sem promessa de resultado</h2>
            <p>Resultados comerciais dependem de mercado, oferta, equipe e execução. Não garantimos aumento de vendas ou receita.</p>
            <h2>9. Privacidade</h2>
            <p>O tratamento de dados pessoais segue a <a href="/privacidade">Política de Privacidade</a>.</p>
            <h2>10. Limitação de responsabilidade</h2>
            <p>O site é oferecido &quot;como está&quot;. Na extensão permitida por lei, não respondemos por danos indiretos ou lucros cessantes decorrentes do uso do site. Nada aqui limita direitos que a lei garante ao consumidor.</p>
            <h2>11. Alterações</h2>
            <p>Podemos alterar estes termos. Vale a versão publicada nesta página.</p>
            <h2>12. Lei aplicável e foro</h2>
            <p>Leis do Brasil. Foro da Comarca de São Paulo, SP.</p>
            <h2>13. Contato</h2>
            <p><a href="mailto:contato@revhackers.com.br">contato@revhackers.com.br</a>. Assuntos de privacidade: <a href="mailto:privacidade@revhackers.com.br">privacidade@revhackers.com.br</a>.</p>
            <p>Última atualização: 8 de dezembro de 2026.</p>
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default TermosDeUso;
