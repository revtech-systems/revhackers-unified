import { ArrowUpRight, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const SEC_H = 'text-[30px] font-extrabold leading-[1.15] tracking-tight md:text-[40px]';

export const FounderShowcase = () => (
  <section className="relative overflow-hidden bg-black py-16 text-white md:py-24">
    <div aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ background: 'radial-gradient(50% 60% at 0% 100%, rgba(0,204,106,0.12), transparent 70%)' }} />
    <div className="relative mx-auto max-w-[1216px] px-5 md:px-6">
      <div className="mx-auto max-w-[760px] text-center">
        <span className="block text-sm font-semibold text-[#00CC6A]">Quem conduz</span>
        <h2 className={`mt-4 ${SEC_H}`}>Giulliano Alves, fundador, com agentes de IA.</h2>
        <p className="mt-5 text-lg leading-relaxed text-ink-300">A operação é conduzida pelo fundador, com agentes de IA executando a rotina.</p>
      </div>
      <div className="mt-12 grid items-center gap-8 rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:mt-16 md:p-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
        <div className="mx-auto h-[260px] w-[260px] overflow-hidden rounded-full border-4 border-[#00CC6A] md:h-[340px] md:w-[340px]">
          <img src="/uploads/giulliano-founder-square.png" alt="Giulliano Alves, fundador da RevHackers" className="h-full w-full object-cover object-top" loading="lazy" />
        </div>
        <div className="text-center lg:text-left">
          <p className="text-xl font-semibold leading-snug text-white md:text-2xl">Na RevHackers, nós eliminamos o "achismo" e a vaidade corporativa das operações de vendas B2B.</p>
          <p className="mt-4 text-lg leading-relaxed text-ink-300">Nossa missão é instalar uma arquitetura de receita previsível baseada em dados, automações de CRM e inteligência artificial.</p>
          <p className="mt-6 text-sm text-ink-400">Giulliano Alves, fundador da RevHackers</p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row lg:justify-start">
            <Link to="/booking" className="inline-flex h-12 items-center rounded-lg bg-[#00CC6A] px-6 text-sm font-semibold text-black">Agendar diagnóstico de 30 minutos</Link>
            <a href="https://www.linkedin.com/in/giullianoalves/" target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center gap-2 rounded-lg border border-white/15 px-5 text-sm font-semibold text-white">
              <Linkedin className="h-4 w-4" strokeWidth={1.75} /> LinkedIn <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default FounderShowcase;
