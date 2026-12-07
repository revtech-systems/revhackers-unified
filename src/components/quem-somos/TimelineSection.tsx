
interface TimelineEvent {
  year: number;
  title: string;
  description: string;
}

const TimelineSection = () => {
  const timelineEvents: TimelineEvent[] = [
    {
      year: 2014,
      title: "GrowthAG",
      description: "Nascemos como GrowthAG, focada em Pequenas e Médias empresas com estratégias de Mídia Paga."
    },
    {
      year: 2018,
      title: "A Era do Inbound",
      description: "Evolução para estratégias de Inbound Marketing, Automação e primeiras integrações de CRM."
    },
    {
      year: 2021,
      title: "Growth Agency",
      description: "Nos tornamos a Growth Agency. Consolidação da metodologia de Receita e expansão para grandes contas."
    },
    {
      year: 2025,
      title: "REVHACKERS",
      description: "O Rebranding definitivo. Deixamos de ser apenas serviço para ser um Hub de Tecnologia e Inteligência Artificial."
    },
    {
      year: 2026,
      title: "O Ápice da Essência",
      description: "Processo 100% Automatizado. Onboarding Orquestrado. Tudo Conectado. O estado da arte em Revenue Hacking."
    }
  ];

  return (
    <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 50% at 80% 100%, rgba(0,204,106,0.12), transparent 70%)' }} />
      <div className="relative mx-auto max-w-[1216px] px-5 md:px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <span className="block text-sm font-semibold text-[#00CC6A]">Trajetória</span>
          <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]">De agência local a um ecossistema integrado.</h2>
        </div>
        <ol className="relative mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {timelineEvents.map((event) => (
            <li key={event.year} className="rounded-3xl border border-white/10 bg-white/[0.03] p-7">
              <span className="text-3xl font-bold tracking-tight text-[#00CC6A]">{event.year}</span>
              <h3 className="mt-3 text-xl font-bold text-white">{event.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-300">{event.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default TimelineSection;
