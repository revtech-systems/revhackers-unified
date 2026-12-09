import PageLayout from '@/components/layout/PageLayout';
import { ArrowRight, BarChart2, Globe, TrendingUp, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';

const DiagnosticoGateway = () => {
  const navigate = useNavigate();

  const diagnostics = [
    {
      id: 'growth',
      title: 'Diagnóstico 360º de Growth',
      description: 'Avaliação dos canais de aquisição, retenção, tração e métricas de receita.',
      icon: TrendingUp,
      path: '/score',
    },
    {
      id: 'revenue',
      title: 'Diagnóstico CRM & Revenue Ops',
      description: 'Mapeamento de gargalos no pipeline comercial, SLA de vendas e automações.',
      icon: BarChart2,
      path: '/score-revenue',
    },
    {
      id: 'founder',
      title: 'Diagnóstico de Autoridade do Fundador',
      description: 'Análise da presença digital, do Social Selling e da autoridade no LinkedIn.',
      icon: User,
      path: '/score-founder',
    },
    {
      id: 'authority',
      title: 'Authority no LinkedIn (novo)',
      description: 'Nota do seu post em 6 dimensões, com o que melhorar para virar autoridade.',
      icon: User,
      path: '/autoridade',
    },
    {
      id: 'site',
      title: 'Diagnóstico de Site & Landing Page',
      description: 'Auditoria de taxa de conversão (CRO), velocidade, SEO e infraestrutura digital.',
      icon: Globe,
      path: '/score-site',
    },
  ];

  return (
    <PageLayout>
      <SEO title="Central de Diagnósticos" description="Descubra onde estão os vazamentos na sua operação B2B com diagnósticos de Growth, CRM, Founder e Site." canonical="https://revhackers.com.br/diagnostico" />
      <PageHero
        title={<>Descubra onde sua operação comercial <span className="text-[#00CC6A]">perde receita.</span></>}
        sub="Escolha o diagnóstico da área que você quer avaliar."
        cta={null}
      />
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[1216px] px-5 md:px-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {diagnostics.map((diag, i) => {
              const Icon = diag.icon;
              const dark = i === 0 || i === 3;
              return (
                <button
                  key={diag.id}
                  type="button"
                  onClick={() => navigate(diag.path)}
                  className={`group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-3xl border p-8 text-left ${dark ? 'border-white/10 bg-[#111] text-white' : 'border-black/10 bg-white text-black'}`}
                >
                  {dark && <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.14), transparent 70%)' }} />}
                  <div className="relative">
                    <span className={`flex h-12 w-12 items-center justify-center rounded-xl border ${dark ? 'border-white/10 bg-black' : 'border-black/10 bg-black'}`}>
                      <Icon size={22} className="text-[#00CC6A]" strokeWidth={1.75} />
                    </span>
                    <h3 className="mt-6 text-[22px] font-semibold leading-snug tracking-[-0.01em]">{diag.title}</h3>
                    <p className={`mt-3 text-base leading-relaxed ${dark ? 'text-ink-300' : 'text-ink-600'}`}>{diag.description}</p>
                  </div>
                  <span className={`relative mt-8 inline-flex items-center gap-2 text-base font-semibold ${dark ? 'text-[#00CC6A]' : 'text-[#00853F]'}`}>
                    Iniciar diagnóstico <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <FinalCtaV2 />
    </PageLayout>
  );
};

export default DiagnosticoGateway;
