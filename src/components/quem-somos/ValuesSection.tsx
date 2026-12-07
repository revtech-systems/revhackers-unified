

interface ValueItem {
  title: string;
  description: string;
}

const ValuesSection = () => {
  const values: ValueItem[] = [
    {
      title: "Orientação por dados",
      description: "Todas as decisões e estratégias são fundamentadas em dados concretos, análises aprofundadas e evidências mensuráveis, não em suposições ou tendências passageiras."
    },
    {
      title: "Inovação constante",
      description: "Buscamos continuamente novas tecnologias, metodologias e abordagens para garantir que nossos clientes estejam sempre à frente em suas estratégias de crescimento."
    },
    {
      title: "Transparência",
      description: "Mantemos comunicação clara e honesta sobre resultados, desafios e oportunidades, construindo relações de confiança duradouras com nossos clientes e parceiros."
    },
    {
      title: "Resultados mensuráveis",
      description: "Focamos em KPIs claros e resultados tangíveis que impactam diretamente o crescimento e a lucratividade dos negócios que atendemos."
    },
    {
      title: "Transferência de conhecimento",
      description: "Não apenas implementamos soluções, mas capacitamos equipes para que possam continuar evoluindo e executando estratégias de crescimento com autonomia."
    },
    {
      title: "Excelência técnica",
      description: "Mantemos o mais alto padrão de qualidade técnica em nossas implementações, estratégias e recomendações, com atualização constante das práticas e das ferramentas."
    }
  ];

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="mx-auto max-w-[1216px] px-5 md:px-6">
        <div className="mx-auto max-w-[760px] text-center">
          <span className="block text-sm font-semibold text-[#00853F]">Princípios</span>
          <h2 className="mt-4 text-[30px] font-extrabold leading-[1.15] tracking-tight text-black md:text-[40px]">O que guia a nossa atuação.</h2>
        </div>
        <div className="mt-12 grid gap-4 md:mt-16 md:grid-cols-2 lg:grid-cols-3">
          {values.map((value, index) => (
            <div key={value.title} className="rounded-3xl border border-black/10 bg-white p-7">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-black text-xs font-semibold text-[#00CC6A]">{index + 1}</span>
              <h3 className="mt-5 text-xl font-bold tracking-tight text-black">{value.title}</h3>
              <p className="mt-2 text-base leading-relaxed text-ink-600">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValuesSection;
