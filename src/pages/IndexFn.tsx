import SEO from '@/components/shared/SEO';
import { Header } from '@/fnhome/components/layout/Header';
import { Footer } from '@/fnhome/components/layout/Footer';
import { HeroV2 } from '@/fnhome/components/home/v2/HeroV2';
import { ProofV2 } from '@/fnhome/components/home/v2/ProofV2';
import { PillarsV2 } from '@/fnhome/components/home/v2/PillarsV2';
import { FeatureGridV2 } from '@/fnhome/components/home/v2/FeatureGridV2';
import { TeamsV2 } from '@/fnhome/components/home/v2/TeamsV2';
import { WeekV2 } from '@/fnhome/components/home/v2/WeekV2';
import { IntegrationsFlowV2 } from '@/fnhome/components/home/v2/IntegrationsFlowV2';
import { BeforeAfterV2 } from '@/fnhome/components/home/v2/BeforeAfterV2';
import { FaqV2 } from '@/fnhome/components/home/v2/FaqV2';
import { ServicesBlock, ChallengesGrid, CasesRow, ReviewsPlaceholder } from '@/fnhome/components/home/v2/BelkinsRhythm';
import { JourneyBlock, DifferenceCards } from '@/fnhome/components/home/v2/JourneyBlock';
import { StackStrip, CasesCarousel, ContentRow, LogoStrip } from '@/fnhome/components/home/v2/BelkinsExtra';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';

/**
 * Home no sistema de design do site público Funnels, com identidade RevHackers.
 * Mesma ordem de seções da home Funnels; sem números, selos ou depoimentos sem prova.
 */
const IndexFn = () => {
  const bk = typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('hero') === 'b';
  return (
    <div className="min-h-screen bg-white">
      <SEO
        title="Home"
        description="A primeira consultoria de Revenue Operations do Brasil. Integramos IA, CRM e automações para escalar operações B2B em São Paulo e todo o Brasil."
        canonical="https://revhackers.com.br/"
        faq={[
          { question: "O que faz a RevHackers?", answer: "A RevHackers é uma consultoria de Revenue Operations que integra marketing, vendas e customer success por meio de IA, CRM e automações, dentro da operação de empresas B2B." },
          { question: "O que é um vazamento de receita?", answer: "São falhas silenciosas na operação comercial: leads qualificados que se perdem, follow-ups esquecidos, dados desconectados entre CRM e marketing. A receita escapa sem que a empresa perceba." },
          { question: "Como é o diagnóstico de 30 minutos?", answer: "Uma sessão gratuita e objetiva. Olhamos a sua operação, apontamos onde a receita está vazando e indicamos os próximos passos. Sem compromisso." },
          { question: "Quanto tempo dura uma implementação?", answer: "O ciclo inicial é de 90 dias, dividido em três marcos: diagnóstico, fundação e escala." },
          { question: "Vocês trabalham com qual CRM?", answer: "Implementamos e integramos as principais plataformas do mercado, como HubSpot, Salesforce e Pipedrive, sempre alinhadas ao processo real da sua operação." },
        ]}
      />
      <Header />
      <main>
        <HeroV2 />
        {bk ? (<>
          <JourneyBlock afterCadence={<LogoStrip />} />
          <ServicesBlock />
          <ChallengesGrid />
          <DifferenceCards />
          <WeekV2 />
          <CasesCarousel />
          <ReviewsPlaceholder />
          <ContentRow />
        </>) : (<>
        <ProofV2 />
        <PillarsV2 />
        <FeatureGridV2 />
        <TeamsV2 />
        <WeekV2 />
        </>)}
        <IntegrationsFlowV2 />
        <BeforeAfterV2 />
        <FaqV2 />
        <FinalCtaV2 />
      {bk && <StackStrip />}
      </main>
      <Footer dark={bk} />
    </div>
  );
};

export default IndexFn;
