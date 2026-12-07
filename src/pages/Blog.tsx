import { useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import PostListItem from '@/components/blog/PostListItem';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { posts } from '@/lib/blog';
import { cn } from '@/lib/utils';

const PER_PAGE = 20;

const Blog = () => {
  const [params, setParams] = useSearchParams();
  const category = params.get('categoria') ?? '';
  const query = params.get('q') ?? '';
  const page = Math.max(1, Number(params.get('pagina')) || 1);

  const categories = useMemo(() => {
    const counts = new Map<string, number>();
    for (const post of posts) counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([name]) => name);
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter(
      (post) =>
        (!category || post.category === category) &&
        (!q || `${post.title} ${post.description} ${post.category}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const currentPage = Math.min(page, totalPages);
  const visible = filtered.slice((currentPage - 1) * PER_PAGE, currentPage * PER_PAGE);
  const pristine = !category && !query.trim();

  const update = (changes: Record<string, string>) => {
    const next = new URLSearchParams(params);
    for (const [key, value] of Object.entries(changes)) {
      if (value) next.set(key, value);
      else next.delete(key);
    }
    setParams(next, { replace: true });
  };

  const pageLink = (target: number) => {
    const next = new URLSearchParams(params);
    if (target > 1) next.set('pagina', String(target));
    else next.delete('pagina');
    const search = next.toString();
    return '/blog' + (search ? '?' + search : '');
  };

  return (
    <PageLayout>
      <SEO
        title="Blog de Revenue Operations & Growth B2B"
        description="Artigos sobre Growth, Revenue Operations, ABM, Automação e Tecnologia B2B. Estratégias avançadas para escalar sua operação de receita no Brasil."
        canonical="https://revhackers.com.br/blog"
        breadcrumbs={[
          { name: 'Home', url: 'https://revhackers.com.br/' },
          { name: 'Blog', url: 'https://revhackers.com.br/blog' },
        ]}
      />
      <PageHero compact title="Blog" sub="Artigos sobre operações de receita B2B." cta={null} />
      <section className="bg-white pb-24 pt-10 md:pt-14">
        <div className="mx-auto max-w-[1216px] px-5 md:px-6">
        <div className="flex flex-col gap-4 pb-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {['', ...categories].map((name) => {
              const active = category === name;
              return (
                <button
                  key={name || 'todos'}
                  type="button"
                  aria-pressed={active}
                  onClick={() => update({ categoria: name, pagina: '' })}
                  className={cn(
                    'rounded-full border px-4 py-2 text-sm transition-colors',
                    active ? 'border-[#00CC6A] bg-[#00CC6A]/10 text-black' : 'border-black/10 text-ink-600 hover:border-black/30 hover:text-black',
                  )}
                >
                  {name || 'Todos'}
                </button>
              );
            })}
          </div>
          <input
            type="search"
            aria-label="Buscar no blog"
            placeholder="Buscar artigos"
            value={query}
            onChange={(event) => update({ q: event.target.value, pagina: '' })}
            className="h-11 w-full rounded-full border border-black/10 bg-white px-5 text-sm text-black outline-none placeholder:text-ink-400 focus:border-black/40 lg:w-64"
          />
        </div>

        {visible.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((post, index) => (
              <PostListItem key={post.slug} post={post} featured={pristine && currentPage === 1 && index === 0} />
            ))}
          </div>
        ) : (
          <div className="py-16">
            <p className="text-ink-700">Nenhum artigo encontrado.</p>
            <Link to="/blog" className="mt-2 inline-block text-black underline">
              Limpar filtros
            </Link>
          </div>
        )}

        {totalPages > 1 && (
          <nav aria-label="Paginação" className="mt-8 flex items-center justify-between text-sm text-ink-600">
            {currentPage > 1 ? (
              <Link to={pageLink(currentPage - 1)} className="text-zinc-950 underline">
                Mais recentes
              </Link>
            ) : (
              <span />
            )}
            <span>
              Página {currentPage} de {totalPages}
            </span>
            {currentPage < totalPages ? (
              <Link to={pageLink(currentPage + 1)} className="text-zinc-950 underline">
                Mais antigos
              </Link>
            ) : (
              <span />
            )}
          </nav>
        )}
        </div>
      </section>
    </PageLayout>
  );
};

export default Blog;
