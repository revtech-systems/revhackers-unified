import { Children, isValidElement, type ReactNode } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import { slugifyHeading, type PostHeading } from '@/lib/blog/parse';
import { PostMaterial, PostVideo } from '@/components/blog/post/PostEmbeds';
import '@/styles/article.css';

/**
 * Convenções de escrita (markdown puro, sem componentes):
 * - `> **Em resumo**` + lista: caixa de resumo no topo.
 * - `> **Dica:**`, `> **Atenção:**`, `> **Exemplo:**`, `> **Definição:**`: caixas de destaque.
 * - `## Perguntas frequentes` com `### Pergunta?` e a resposta embaixo: sanfona + dados estruturados de FAQ.
 * - `## Fontes`: lista de referências, mostrada em bloco separado.
 */

interface ArticleBodyProps {
  markdown: string;
  headings: PostHeading[];
}

const textOf = (node: ReactNode): string =>
  Children.toArray(node)
    .map((c) => {
      if (typeof c === 'string' || typeof c === 'number') return String(c);
      if (isValidElement(c)) return textOf((c.props as { children?: ReactNode }).children);
      return '';
    })
    .join('');

const CALLOUTS: Record<string, string> = {
  'em resumo': 'summary',
  dica: 'tip',
  'atenção': 'warn',
  atencao: 'warn',
  exemplo: 'example',
  'definição': 'def',
  definicao: 'def',
};

function splitSections(markdown: string) {
  const lines = markdown.split('\n');
  let fenced = false;
  let faqAt = -1;
  let srcAt = -1;
  lines.forEach((l, i) => {
    if (/^\s*(```|~~~)/.test(l)) fenced = !fenced;
    if (fenced) return;
    if (/^##\s+Perguntas frequentes\s*$/i.test(l)) faqAt = i;
    if (/^##\s+Fontes\s*$/i.test(l)) srcAt = i;
  });
  const cuts = [faqAt, srcAt].filter((n) => n >= 0).sort((a, b) => a - b);
  const mainEnd = cuts.length ? cuts[0] : lines.length;
  const part = (start: number) => {
    if (start < 0) return '';
    const next = cuts.find((c) => c > start) ?? lines.length;
    return lines.slice(start + 1, next).join('\n').trim();
  };
  return { main: lines.slice(0, mainEnd).join('\n'), faq: part(faqAt), sources: part(srcAt) };
}

function parseFaq(raw: string): { q: string; a: string }[] {
  const out: { q: string; a: string }[] = [];
  let cur: { q: string; a: string[] } | null = null;
  const flush = () => {
    if (cur && cur.a.join('').trim()) out.push({ q: cur.q, a: cur.a.join('\n').trim() });
  };
  for (const line of raw.split('\n')) {
    const m = /^###\s+(.*)$/.exec(line);
    if (m) {
      flush();
      cur = { q: m[1].trim(), a: [] };
    } else if (cur) cur.a.push(line);
  }
  flush();
  return out;
}

const plain = (md: string) =>
  md.replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`>#]/g, '').replace(/\s+/g, ' ').trim();

const mdComponents = (headings: PostHeading[]) => ({
  h2: ({ children }: { children?: ReactNode }) => {
    const t = textOf(children);
    const id = headings.find((h) => h.text === t)?.id ?? slugifyHeading(t);
    return <h2 id={id}>{children}</h2>;
  },
  a: ({ href = '', children }: { href?: string; children?: ReactNode }) =>
    href.startsWith('/') ? (
      <Link to={href}>{children}</Link>
    ) : (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ),
  img: ({ src, alt }: { src?: string; alt?: string }) => (
    <figure>
      <img loading="lazy" decoding="async" alt={alt} src={src} />
      <figcaption>{alt}</figcaption>
    </figure>
  ),
  p: ({ children }: { children?: ReactNode }) => {
    const t = textOf(children).trim();
    const v = /^\[\[video:([\w-]{11})\|(.+?)(?:\|(funnels))?\]\]$/.exec(t);
    if (v) return <PostVideo id={v[1]} title={v[2]} channel={v[3] ? 'Funnels' : undefined} />;
    const m = /^\[\[material:([\w-]+)\]\]$/.exec(t);
    if (m) return <PostMaterial slug={m[1]} />;
    return <p>{children}</p>;
  },
  table: ({ children }: { children?: ReactNode }) => (
    <div className="post-table">
      <table>{children}</table>
    </div>
  ),
  blockquote: ({ children }: { children?: ReactNode }) => {
    const first = Children.toArray(children).find((c) => isValidElement(c));
    const label = first ? textOf((first.props as { children?: ReactNode }).children).split(/[:\n]/)[0].trim().toLowerCase() : '';
    const kind = CALLOUTS[label];
    return <blockquote className={kind ? `callout callout-${kind}` : undefined}>{children}</blockquote>;
  },
});

const ArticleBody = ({ markdown, headings }: ArticleBodyProps) => {
  const { main, faq, sources } = splitSections(markdown);
  const faqItems = faq ? parseFaq(faq) : [];
  const components = mdComponents(headings);

  const faqLd = faqItems.length
    ? JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faqItems.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: plain(f.a) },
        })),
      })
    : '';

  return (
    <>
      <div className="post-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
          {main}
        </ReactMarkdown>
      </div>

      {faqItems.length > 0 && (
        <section className="post-faq" aria-labelledby="perguntas-frequentes">
          <h2 id="perguntas-frequentes">Perguntas frequentes</h2>
          {faqItems.map((f) => (
            <details key={f.q}>
              <summary>{f.q}</summary>
              <div className="post-body">
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
                  {f.a}
                </ReactMarkdown>
              </div>
            </details>
          ))}
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqLd }} />
        </section>
      )}

      {sources && (
        <section className="post-sources" aria-labelledby="fontes">
          <h2 id="fontes">Fontes</h2>
          <div className="post-body">
            <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
              {sources}
            </ReactMarkdown>
          </div>
        </section>
      )}
    </>
  );
};

export default ArticleBody;
