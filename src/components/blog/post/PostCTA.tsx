interface PostCTAProps {
  onClick: () => void;
}

const PostCTA = ({ onClick }: PostCTAProps) => (
  <section className="relative mt-16 max-w-[44rem] overflow-hidden rounded-3xl bg-black p-8 sm:p-10">
    <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_90%_at_0%_0%,rgba(0,204,106,0.16),transparent_70%)]" />
    <div className="relative">
      <h2 className="text-2xl font-bold text-white sm:text-[2rem] sm:leading-tight">Quer aplicar isso na sua operação de receita?</h2>
      <p className="mt-3 text-zinc-300">No diagnóstico de 30 minutos, o Giulliano olha seu funil e aponta onde está o gargalo mais caro.</p>
      <button type="button" onClick={onClick} className="mt-6 h-12 rounded-full bg-[#00CC6A] px-6 font-bold text-black hover:bg-[#00e676]">
        Agendar diagnóstico de 30 minutos
      </button>
    </div>
  </section>
);

export default PostCTA;
