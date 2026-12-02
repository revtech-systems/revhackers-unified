import { useEffect, useState } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import { CheckCircle, Clock, FileText, Zap } from 'lucide-react';
import SEO from '@/components/shared/SEO';
import ModernTechnicalBackground from '@/components/shared/ModernTechnicalBackground';
import { GhlBookingEmbed } from '@/components/shared/GhlBookingEmbed';
import { GHL_CALENDARS } from '@/config/ghl';


const nextSteps = [
  {
    icon: Clock,
    title: 'Confirmação em < 2h',
    desc: 'Você recebe um email de confirmação com as instruções de preparação.',
  },
  {
    icon: FileText,
    title: 'Diagnóstico Prévio',
    desc: 'Nossa equipe analisa sua operação antes da reunião para chegar com perguntas cirúrgicas.',
  },
  {
    icon: Zap,
    title: 'Plano de Ação no mesmo dia',
    desc: 'Na reunião, você sai com o mapa dos principais vazamentos da sua operação e os próximos passos.',
  },
];

const BookingPage = () => {
  const [leadContext, setLeadContext] = useState<{ company?: string; name?: string; material?: string }>({});

  useEffect(() => {
    window.scrollTo(0, 0);

    // Read search parameters for personalization
    const params = new URLSearchParams(window.location.search);
    const companyParam = params.get('company');
    const nameParam = params.get('name');
    const materialParam = params.get('material');

    if (companyParam || nameParam) {
      setLeadContext({
        company: companyParam || undefined,
        name: nameParam || undefined,
        material: materialParam || undefined
      });
    }
  }, []);

  return (
    <PageLayout minimalHeader>
      <SEO
        title={leadContext.company ? `Diagnóstico Comercial RevHackers para ${leadContext.company}` : "Diagnóstico Comercial RevHackers"}
        description="Agende um diagnóstico de 30 minutos com o fundador da RevHackers para mapear vazamentos na sua operação B2B."
        canonical="https://revhackers.com.br/booking"
      />
      {/* Hero Section (BLACK HERO STANDARD) */}
      <section className="relative overflow-hidden pt-14 pb-6 md:pt-10 md:pb-8 bg-black border-b border-zinc-900">
        <ModernTechnicalBackground />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-3">
          {leadContext.company ? (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#00CC6A]/10 border border-[#00CC6A]/30 text-[#00CC6A] text-xs font-bold uppercase tracking-wider mb-2">
              <span className="w-2 h-2 rounded-full bg-[#00CC6A] animate-pulse" />
              Sessão VIP de Arquitetura de Receita
            </div>
          ) : null}
          <h1 className="font-sans text-[1.75rem] sm:text-[2.25rem] md:text-[2.5rem] font-extrabold text-white leading-[1.1] tracking-tight text-center max-w-3xl mx-auto">
            {leadContext.company ? (
              <>Diagnóstico RevHackers para a <span className="text-[#00CC6A]">{leadContext.company}</span></>
            ) : (
              <>Em 30 minutos, você descobre onde sua operação comercial <span className="text-[#00CC6A]">perde vendas</span> e o que corrigir primeiro</>
            )}
          </h1>
          <p className="text-zinc-400 text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto text-center">
            {leadContext.name ? (
              <>{leadContext.name}, agende 30 minutos comigo para mostrarmos como aplicar este framework de receita na <strong>{leadContext.company}</strong> nos próximos 90 dias.</>
            ) : (
              <>Diagnóstico do seu funil e CRM, com base em +R$ 50 mi em pipeline auditado. Sem pitch: você sai com um plano, contrate a gente ou não.</>
            )}
          </p>
        </div>
      </section>

      {/* Main Section, Fundo 100% Branco Puro e Minimalista */}
      <section className="pt-10 pb-16 sm:pt-12 sm:pb-20 bg-white text-zinc-900 border-b border-zinc-200/80">
        <div className="w-full max-w-5xl mx-auto px-6">

          {/* Layout 2 colunas: info ultra-clean + calendário */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12 items-start">

            {/* Coluna esquerda: apresentação do fundador + contexto */}
            <div className="lg:col-span-2 order-2 lg:order-1 flex flex-col space-y-8 lg:sticky lg:top-6">

              {/* Quem conduz a sessão */}
              <div className="flex items-center gap-4">
                <img
                  src="https://files.leadconnectorhq.com/file/6af5e31ec007ee82acfc9318/giulliano-800.jpg"
                  alt="Giulliano Alves"
                  className="w-16 h-16 rounded-full object-cover border border-zinc-200"
                />
                <div>
                  <p className="text-base font-extrabold text-zinc-950">Giulliano Alves</p>
                  <p className="text-sm text-zinc-500">Founder RevHackers</p>
                  <p className="text-xs text-zinc-400 mt-1">30 minutos · online (Google Meet)</p>
                </div>
              </div>

              {/* Para quem é */}
              <div className="space-y-3">
                <span className="text-sm font-extrabold uppercase tracking-wider text-zinc-950 block mb-2">
                  PRÉ-REQUISITOS:
                </span>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center gap-2.5 text-zinc-950 font-extrabold">
                    <span className="w-2 h-2 rounded-full bg-zinc-950 shrink-0" />
                    B2B ticket alto, já vendendo
                  </li>
                  <li className="flex items-center gap-2.5 text-zinc-950 font-extrabold">
                    <span className="w-2 h-2 rounded-full bg-zinc-950 shrink-0" />
                    Fundador ou C-level na sessão
                  </li>
                </ul>
              </div>


              {/* Prova + o que você leva da sessão */}
              <div className="space-y-5">
                <div className="border border-zinc-200/80 rounded-lg p-3.5">
                  <p className="text-lg font-extrabold text-zinc-950">-40%</p>
                  <p className="text-xs text-zinc-500 mt-0.5">de CAC médio nas operações que arquitetamos</p>
                </div>
                <div className="space-y-3">
                  <span className="text-sm font-extrabold uppercase tracking-wider text-zinc-950 block mb-2">
                    O QUE VOCÊ LEVA DA SESSÃO:
                  </span>
                  <ul className="space-y-3 text-sm">
                    <li className="flex items-center gap-2.5 text-zinc-950 font-extrabold">
                      <span className="w-2 h-2 rounded-full bg-[#00CC6A] shrink-0" />
                      As 3 maiores perdas entre lead, reunião e venda
                    </li>
                    <li className="flex items-center gap-2.5 text-zinc-950 font-extrabold">
                      <span className="w-2 h-2 rounded-full bg-[#00CC6A] shrink-0" />
                      O que consertar primeiro, em ordem de impacto
                    </li>
                    <li className="flex items-center gap-2.5 text-zinc-950 font-extrabold">
                      <span className="w-2 h-2 rounded-full bg-[#00CC6A] shrink-0" />
                      Plano de 90 dias com meta de receita
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Coluna direita: calendário */}
            <div className="lg:col-span-3 order-1 lg:order-2 bg-white overflow-hidden min-h-[920px] border border-zinc-200/80 rounded-xl shadow-xs">
              <GhlBookingEmbed calendarId={GHL_CALENDARS.diagnostico} title="Diagnóstico RevHackers" minHeight={920} />
            </div>
          </div>

          {/* O que acontece depois */}
          <div className="mt-16 sm:mt-20">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-zinc-950 text-center mb-8">
              O QUE ACONTECE DEPOIS DO AGENDAMENTO
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {nextSteps.map((step) => (
                <div key={step.title} className="border border-zinc-200/80 rounded-xl p-6 space-y-3">
                  <step.icon className="w-6 h-6 text-[#00CC6A]" strokeWidth={2} />
                  <p className="text-base font-extrabold text-zinc-950">{step.title}</p>
                  <p className="text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>
    </PageLayout>
  );
};

export default BookingPage;
