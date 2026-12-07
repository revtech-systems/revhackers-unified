const HistorySection = () => (
  <section className="bg-white py-16 md:py-24">
    <div className="mx-auto max-w-[1216px] px-5 md:px-6">
      <div className="mx-auto max-w-[760px] text-center">
        <span className="block text-sm font-semibold text-[#00853F]">Nossa história</span>
        <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-black md:text-[40px]">Arquitetura de receita no lugar do achismo.</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-600">Substituímos o "achismo" por uma estrutura de vendas previsível e automatizada.</p>
      </div>
      <div className="mt-12 grid gap-5 md:mt-16 md:grid-cols-2">
        {[
          { n: 'Origem', t: <>Nascemos como <strong className="text-black">GrowthAG</strong>. Percebemos cedo que vaidade e métrica de fachada não sustentam operações sérias. Onde o mercado via criatividade, instalamos processos.</> },
          { n: 'Evolução', t: <>Evoluímos para a <strong className="text-black">RevHackers</strong>. Deixamos de ser agência para ser laboratório. Hoje, instalamos a arquitetura de receita que suporta o próximo nível de escala B2B.</> },
        ].map((c, i) => (
          <div key={c.n} className="relative overflow-hidden rounded-3xl border border-black/10 bg-white p-8 md:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(45% 60% at 100% 0%, rgba(0,204,106,0.07), transparent 70%)' }} />
            <span className="relative inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#00CC6A] text-sm font-semibold text-black">{i + 1}</span>
            <h3 className="relative mt-5 text-2xl font-bold tracking-tight text-black">{c.n}</h3>
            <p className="relative mt-3 text-lg leading-relaxed text-ink-600">{c.t}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default HistorySection;
