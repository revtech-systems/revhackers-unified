import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import CaseNotFound from '@/components/cases/CaseNotFound';
import { getCaseBySlug } from '@/api/cases';
import { casesData, rawCasesData } from '@/data/cases';
import { CaseStory } from '@/components/cases/CaseStory';
import SEO from '@/components/shared/SEO';

/** Numeros liberados para producao pelo Giulliano (19:04). Qualquer outro case segue com o filtro "sem prova". */
const RELEASED: Record<string, { metrics?: { value: string; label: string }[]; quote?: string }> = {
  blueforecast: {},
  lindoya: {
    metrics: [
      { value: '+280%', label: 'Tráfego orgânico (SEO)' },
      { value: '4.5x', label: 'ROAS em campanhas' },
    ],
    quote: 'A RevHackers transformou a Lindoya Thermal em um produto digital. Saímos do zero para uma operação de ecommerce estruturada vendendo todos os dias.',
  },
};

const CasesDetalhe = () => {
  const { slug } = useParams<{ slug: string }>();

  const caseRow = slug ? getCaseBySlug(slug) : null;
  const localCase = slug && Object.prototype.hasOwnProperty.call(casesData, slug) ? casesData[slug as keyof typeof casesData] : undefined;

  // Metricas e depoimento brutos so para os cases liberados (RELEASED); os demais usam o dado filtrado.
  const rel = slug && Object.prototype.hasOwnProperty.call(RELEASED, slug) ? RELEASED[slug] : undefined;
  const rawCase = rel && slug ? rawCasesData[slug] : undefined;
  const caseData = localCase ? {
    title: caseRow?.client_name || localCase.title,
    category: localCase.category || 'Go-To-Market',
    logo: caseRow?.client_logo || localCase.logo || '',
    challenge: localCase.challenge,
    solution: localCase.solution,
    results: localCase.results,
    metrics: rel?.metrics ?? rawCase?.metrics ?? localCase.metrics,
    quote: rel?.quote ?? rawCase?.quote ?? localCase.quote,
    author: rawCase?.author ?? localCase.author,
    role: rawCase?.role ?? localCase.role,
    authorImage: localCase.authorImage || '',
    techStack: localCase.techStack || [],
    preview_description: localCase.preview_description || '',
    period: localCase.period,
    logoScale: localCase.logoScale,
    services: localCase.tags,
    source: localCase.source,
    highlight: rawCase?.highlight ?? localCase.highlight,
    timeline: rawCase?.timeline ?? localCase.timeline,
  } : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!caseData) {
    return (
      <PageLayout>
        <CaseNotFound />
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <SEO
        title={`${caseData.title} | Case de Sucesso`}
        description={caseData.preview_description || `Confira como a ${caseData.title} transformou seus resultados com a RevHackers.`}
        canonical={`https://revhackers.com.br/cases/${slug}`}
      />

      <CaseStory c={{
        title: caseData.title,
        category: caseData.category,
        logo: caseData.logo,
        challenge: caseData.challenge,
        solution: caseData.solution,
        metrics: caseData.metrics,
        highlight: caseData.highlight,
        quote: caseData.quote,
        author: caseData.author,
        role: caseData.role,
        authorImage: caseData.authorImage,
        techStack: caseData.techStack,
        period: caseData.period,
        logoScale: caseData.logoScale,
        services: caseData.services,
        timeline: caseData.timeline,
      }} />
    </PageLayout>
  );
};

export default CasesDetalhe;
