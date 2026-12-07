import { useEffect, useState } from 'react';
import PageLayout from '@/components/layout/PageLayout';
import { Check, Plus } from 'lucide-react';
import SEO from '@/components/shared/SEO';
import { GhlBookingEmbed } from '@/components/shared/GhlBookingEmbed';
import { GHL_CALENDARS } from '@/config/ghl';


const nextSteps = [
  { t: 'Você agenda', d: 'Escolhe o horário no calendário e recebe o e-mail de confirmação.' },
  { t: 'Sessão de 30 minutos', d: 'Online, pelo Google Meet, conduzida pelo fundador.' },
  { t: 'Você sai com o plano', d: 'O mapa das principais perdas da operação e o plano de 90 dias.' },
];

const levaDaSessao = [
  'As 3 maiores perdas entre lead, reunião e venda',
  'O que consertar primeiro, em ordem de impacto',
  'Plano de 90 dias com meta de receita',
];

const duvidas: [string, string][] = [
  ['Tem custo?', 'Não. O diagnóstico de 30 minutos é gratuito e sem compromisso.'],
  ['Preciso contratar a RevHackers depois?', 'Não. Sem pitch: você sai com um plano, contrate a gente ou não.'],
  ['Quem conduz a sessão?', 'O Giulliano Alves, fundador da RevHackers, com agentes de IA na operação.'],
  ['E se eu precisar cancelar?', 'O e-mail de confirmação traz o link para cancelar o agendamento.'],
  ['Para quem é?', 'Para empresas B2B de ticket alto que já vendem, com fundador ou C-level na sessão.'],
];

const GRAD = 'radial-gradient(55% 50% at 80% 100%, rgba(0,204,106,0.16) 0%, transparent 70%), radial-gradient(40% 40% at 0% 0%, rgba(0,204,106,0.08) 0%, transparent 70%)';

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
      <section className="relative overflow-hidden bg-black pb-12 pt-28 text-white md:pb-16 md:pt-32">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(60% 70% at 50% 0%, rgba(0,204,106,0.14), rgba(0,0,0,0) 70%)' }} />
        <div className="relative mx-auto max-w-[900px] px-5 text-center md:px-6">
          {leadContext.company ? (
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#00CC6A]/30 px-3.5 py-1.5 text-sm font-semibold text-[#00CC6A]">
              <span className="h-2 w-2 rounded-full bg-[#00CC6A]" />
              Diagnóstico preparado para você
            </span>
          ) : null}
          <h1 className="text-[34px] font-extrabold leading-[1.12] tracking-[-0.02em] md:text-[50px]">
            {leadContext.company ? (
              <>Diagnóstico RevHackers para a <span className="text-[#00CC6A]">{leadContext.company}</span></>
            ) : (
              <>Em 30 minutos, você descobre onde sua operação comercial <span className="text-[#00CC6A]">perde vendas</span> e o que corrigir primeiro.</>
            )}
          </h1>
          <p className="mx-auto mt-6 max-w-[680px] text-lg leading-relaxed text-ink-300 md:text-xl">
            {leadContext.name ? (
              <>{leadContext.name}, agende 30 minutos comigo para mostrarmos como aplicar este framework de receita na <strong>{leadContext.company}</strong> nos próximos 90 dias.</>
            ) : (
              <>Diagnóstico do seu funil e CRM, gratuito e sem pitch. Você sai com um plano, contrate a gente ou não.</>
            )}
          </p>
        </div>
      </section>

      <section className="bg-white py-14 md:py-20">
        <div className="mx-auto max-w-[1216px] px-5 md:px-6">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
            <div className="order-2 flex flex-col gap-4 lg:order-1 lg:sticky lg:top-24">
              <div className="flex items-center gap-4 rounded-3xl border border-black/10 bg-white p-5">
                <img src="/uploads/giulliano-founder-square.png" alt="Giulliano Alves" className="h-16 w-16 rounded-full border-2 border-[#00CC6A] object-cover object-top" />
                <div>
                  <p className="text-[19px] font-semibold leading-snug text-black">Giulliano Alves</p>
                  <p className="text-sm text-ink-600">Fundador da RevHackers</p>
                  <p className="mt-1 text-sm text-ink-500">30 minutos, online (Google Meet)</p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-3xl bg-black p-7 text-white">
                <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: GRAD }} />
                <p className="relative text-sm font-semibold text-[#00CC6A]">O que você leva da sessão</p>
                <ul className="relative mt-4 space-y-3">
                  {levaDaSessao.map((x) => (
                    <li key={x} className="flex items-start gap-3 text-base leading-relaxed"><Check className="mt-1 h-4 w-4 shrink-0 text-[#00CC6A]" strokeWidth={2} />{x}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl border border-black/10 bg-white p-6">
                <p className="text-sm font-semibold text-[#00853F]">Para quem é</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  <li className="rounded-full border border-black/15 px-3 py-1 text-sm text-black">B2B de ticket alto, já vendendo</li>
                  <li className="rounded-full border border-black/15 px-3 py-1 text-sm text-black">Fundador ou C-level na sessão</li>
                </ul>
              </div>
            </div>

            <div className="order-1 min-h-[920px] overflow-hidden rounded-3xl border border-black/10 bg-white lg:order-2">
              <GhlBookingEmbed calendarId={GHL_CALENDARS.diagnostico} title="Diagnóstico RevHackers" minHeight={920} />
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: GRAD }} />
        <div className="relative mx-auto max-w-[1216px] px-5 md:px-6">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="block text-sm font-semibold text-[#00CC6A]">Depois do agendamento</span>
            <h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] md:text-[48px]">O que acontece em seguida.</h2>
          </div>
          <ol className="mt-12 grid gap-4 md:mt-16 md:grid-cols-3">
            {nextSteps.map((st, i) => (
              <li key={st.t} className="rounded-3xl border border-white/10 bg-[#111] p-7">
                <span className="flex h-[29px] w-[29px] items-center justify-center rounded-full border border-[#00CC6A] text-xs font-semibold text-[#00CC6A]">{i + 1}</span>
                <h3 className="mt-5 text-[19px] font-semibold leading-snug tracking-[-0.01em]">{st.t}</h3>
                <p className="mt-2 text-base leading-relaxed text-ink-300">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-[800px] px-5 md:px-6">
          <div className="mx-auto max-w-[760px] text-center">
            <span className="block text-sm font-semibold text-[#00853F]">Antes de agendar</span>
            <h2 className="mt-4 text-[32px] font-bold leading-[1.1] tracking-[-0.02em] text-black md:text-[48px]">Perguntas comuns.</h2>
          </div>
          <div className="mt-12 flex flex-col gap-3">
            {duvidas.map(([q, r]) => (
              <details key={q} className="group rounded-2xl border border-black/10 bg-white px-6 py-5 open:border-black">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold text-black">{q}<Plus className="h-5 w-5 shrink-0 text-[#00853F] transition-transform group-open:rotate-45" strokeWidth={1.75} /></summary>
                <p className="mt-3 text-base leading-relaxed text-ink-600">{r}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </PageLayout>
  );
};

export default BookingPage;
