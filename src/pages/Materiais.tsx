import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import { Button } from '@/components/ui/button';
import { FileText, Book, BookOpen, BarChart3, PlaySquare, FileSpreadsheet, Search, ArrowRight } from 'lucide-react';
import DOMPurify from 'dompurify';
import Section from '@/components/ui/Section';
import { Input } from '@/components/ui/input';
import SEO from '@/components/shared/SEO';
import { PageHero } from '@/fnhome/components/home/v2/PageHero';
import { FinalCtaV2 } from '@/fnhome/components/home/v2/FinalCtaV2';
import { removeEmojis } from '@/utils/stringUtils';
import { materialsData } from '@/data/materialsData';

// Icon map for dynamic icon rendering
const IconMap: Record<string, React.ElementType> = {
  FileText,
  Book,
  BookOpen,
  BarChart3,
  PlaySquare,
  FileSpreadsheet
};

// Texto da vitrine: remove HTML do cadastro, corta por palavra e evita
// exibir markup quebrado no card. Nada aqui toca na captura (GHL).
function plainText(html: string): string {
  return html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
}

function truncateWords(text: string, max = 140): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > 40 ? cut.slice(0, lastSpace) : cut).trimEnd() + '…';
}

const Materiais = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');
  const navigate = useNavigate();

  // Mais recentes primeiro: materiais novos entram no fim do array/fonte de dados
  const materials = materialsData.slice().reverse();

  const categories = ['Todos', ...Array.from(new Set(materials.map(m => m.type).filter(Boolean)))];

  const filteredMaterials = materials.filter(material => {
    const title = material.title || '';
    const type = material.type || '';
    const description = material.description || '';

    const matchesSearch = title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'Todos' || type === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <PageLayout>
      <SEO
        title="Materiais Gratuitos para Escalar Vendas B2B"
        description="Frameworks, checklists, playbooks e templates gratuitos para escalar sua operação de revenue B2B. Conteúdo exclusivo para gestores de vendas e RevOps no Brasil."
        canonical="https://revhackers.com.br/materiais"
        breadcrumbs={[
          { name: "Home", url: "https://revhackers.com.br/" },
          { name: "Materiais", url: "https://revhackers.com.br/materiais" }
        ]}
      />
      <PageHero
        compact
        title={<>Frameworks e playbooks para <span className="text-[#00CC6A]">rodar a sua operação de receita</span>.</>}
        sub="Guias, frameworks e templates de GTM prontos para aplicar no seu CRM."
        cta={null}
      />

      <section className="bg-white pb-20 pt-10 md:pt-14">
        <div className="mx-auto max-w-[1216px] px-5 md:px-6">
          <div className="flex flex-col gap-4 pb-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={activeCategory === c}
                  onClick={() => setActiveCategory(c)}
                  className={`rounded-full border px-4 py-2 text-sm transition-colors ${activeCategory === c ? 'border-[#00CC6A] bg-[#00CC6A]/10 text-black' : 'border-black/10 text-ink-600 hover:border-black/30 hover:text-black'}`}
                >
                  {c}
                </button>
              ))}
            </div>
            <input
              type="search"
              aria-label="Buscar materiais"
              placeholder="Buscar materiais"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-11 w-full rounded-full border border-black/10 bg-white px-5 text-sm text-black outline-none placeholder:text-ink-400 focus:border-black/40 lg:w-64"
            />
          </div>

          {filteredMaterials.length === 0 ? (
            <div className="mx-auto max-w-2xl rounded-3xl border border-black/10 py-16 text-center">
              <h3 className="text-lg font-bold text-black">Nenhum material encontrado</h3>
              <p className="mt-2 text-ink-600">Tente ajustar os termos da busca.</p>
              <button type="button" className="mt-5 text-sm font-semibold text-black underline" onClick={() => { setSearchQuery(''); setActiveCategory('Todos'); }}>
                Limpar filtros
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {filteredMaterials.map((material) => {
                const title = material.title || 'Sem título';
                return (
                  <Link
                    key={material.slug}
                    to={`/materiais/${material.slug}`}
                    className="group flex h-full flex-col rounded-3xl border border-black/10 bg-white p-6 transition-colors hover:border-black/30 md:p-7"
                    aria-label={`${title}: acessar material`}
                  >
                    <p className="text-sm font-medium text-[#00995a]">{material.type || 'Material'}</p>
                    <h3
                      className="mt-3 text-[21px] font-bold leading-snug tracking-tight text-black"
                      dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(removeEmojis(title)) }}
                    />
                    <p className="mt-3 line-clamp-3 flex-1 text-base text-ink-600">
                      {truncateWords(plainText(material.description || ''))}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-black">
                      Acessar material <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={1.75} />
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <FinalCtaV2 />
    </PageLayout>
  );
};

export default Materiais;
