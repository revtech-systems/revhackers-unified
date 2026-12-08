import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const root = path.resolve(__dirname, '..');

const pages = [
  {
    route: 'booking',
    title: 'Agendar Sessão Estratégica de RevOps | RevHackers',
    description: 'Agende uma auditoria de receita gratuita. Mapeamos os vazamentos da sua operação B2B e apresentamos um plano de crescimento acelerado.',
    defaultImage: '/uploads/oftw/67f7fc91b95d208445a1317a.jpeg',
    canonical: 'https://revhackers.com.br/booking'
  },
  {
    route: 'diagnostico',
    title: 'Diagnóstico de Maturidade RevOps & Growth | RevHackers',
    description: 'Avalie a maturidade das suas operações de Marketing, Vendas e Customer Success. Receba um score detalhado da sua máquina de receita.',
    defaultImage: '/uploads/oftw/67f7fc91b95d208445a1317a.jpeg',
    canonical: 'https://revhackers.com.br/diagnostico'
  },
  {
    route: 'servicos',
    title: 'Serviços de Revenue Operations & Inteligência de Dados | RevHackers',
    description: 'Consultoria completa em RevOps: Arquitetura de CRM, Agentes de IA, Founder-Led Growth, Mídia Paga B2B e Automação de Processos.',
    defaultImage: '/uploads/oftw/67f7fc91b95d208445a1317a.jpeg',
    canonical: 'https://revhackers.com.br/servicos'
  },
  {
    route: 'cases',
    title: 'Cases de Sucesso em Revenue Operations B2B | RevHackers',
    description: 'Conheça como empresas B2B escalaram receita e eliminaram gargalos operacionais com a consultoria RevHackers.',
    defaultImage: '/uploads/oftw/67f7fc91b95d208445a1317a.jpeg',
    canonical: 'https://revhackers.com.br/cases'
  },
  {
    route: 'quem-somos',
    title: 'Quem Somos | RevHackers Consultoria RevOps',
    description: 'A primeira consultoria de Revenue Operations do Brasil. Conheça nossa história, o fundador e a metodologia de arquitetura de receita.',
    defaultImage: '/uploads/oftw/67f7fc91b95d208445a1317a.jpeg',
    canonical: 'https://revhackers.com.br/quem-somos'
  },
  {
    route: 'blog',
    title: 'Blog de Revenue Operations & Growth B2B | RevHackers',
    description: 'Artigos sobre Growth, Revenue Operations, ABM, Automação e Tecnologia B2B. Estratégias avançadas para escalar sua operação de receita no Brasil.',
    defaultImage: 'https://revhackers.com.br/og/home.png',
    canonical: 'https://revhackers.com.br/blog'
  }
];

const SITE = 'https://revhackers.com.br';

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderHtml(baseHtml, { title, description, canonical, image }) {
  const t = esc(title);
  const d = esc(description);
  const c = esc(canonical);
  const i = esc(image);
  const set = (html, pattern, replacement) => html.replace(pattern, () => replacement);
  let html = baseHtml;
  html = set(html, /<title>.*?<\/title>/gi, `<title>${t}</title>`);
  html = set(html, /<meta name="description"\s+content="[^"]*"/gi, `<meta name="description" content="${d}"`);
  html = set(html, /<link rel="canonical"\s+href="[^"]*"/gi, `<link rel="canonical" href="${c}"`);
  html = set(html, /<meta property="og:title"\s+content="[^"]*"/gi, `<meta property="og:title" content="${t}"`);
  html = set(html, /<meta property="og:description"\s+content="[^"]*"/gi, `<meta property="og:description" content="${d}"`);
  html = set(html, /<meta property="og:url"\s+content="[^"]*"/gi, `<meta property="og:url" content="${c}"`);
  html = set(html, /<meta property="og:image"\s+content="[^"]*"/gi, `<meta property="og:image" content="${i}"`);
  html = set(html, /<meta name="twitter:title"\s+content="[^"]*"/gi, `<meta name="twitter:title" content="${t}"`);
  html = set(html, /<meta name="twitter:description"\s+content="[^"]*"/gi, `<meta name="twitter:description" content="${d}"`);
  html = set(html, /<meta name="twitter:image"\s+content="[^"]*"/gi, `<meta name="twitter:image" content="${i}"`);
  return html;
}


// Pré-render do corpo do artigo e do JSON-LD no HTML estático (para crawlers sem JS).
// O React substitui #root ao montar; os scripts estáticos são removidos no mount (data-prerender).
const inline = (t) =>
  esc(t)
    .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img alt="$1" src="$2" />')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
function mdToHtml(md) {
  const lines = md.split('\n');
  const out = [];
  let list = null, table = null, para = [];
  const flushPara = () => { if (para.length) { out.push(`<p>${inline(para.join(' '))}</p>`); para = []; } };
  const flushList = () => { if (list) { out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.tag}>`); list = null; } };
  const flushTable = () => {
    if (table) {
      const [head, ...rows] = table;
      out.push(`<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      table = null;
    }
  };
  for (const raw of lines) {
    const line = raw.trimEnd();
    if (/^\[\[(material|video):/.test(line.trim())) continue;
    if (/^\|/.test(line)) {
      flushPara(); flushList();
      if (/^\|\s*:?-{2,}/.test(line)) continue;
      (table ||= []).push(line.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
      continue;
    }
    flushTable();
    let m;
    if ((m = line.match(/^(#{2,3})\s+(.*)$/))) { flushPara(); flushList(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); continue; }
    if ((m = line.match(/^\s*[-*]\s+(.*)$/))) { flushPara(); if (!list || list.tag !== 'ul') { flushList(); list = { tag: 'ul', items: [] }; } list.items.push(m[1]); continue; }
    if ((m = line.match(/^\s*\d+\.\s+(.*)$/))) { flushPara(); if (!list || list.tag !== 'ol') { flushList(); list = { tag: 'ol', items: [] }; } list.items.push(m[1]); continue; }
    if (!line.trim()) { flushPara(); flushList(); continue; }
    flushList(); para.push(line.trim());
  }
  flushPara(); flushList(); flushTable();
  return out.join('\n');
}
const plain = (t) => t.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\*\*/g, '').trim();
function faqFrom(md) {
  const sec = md.split(/^## Perguntas frequentes\s*$/m)[1];
  if (!sec) return [];
  const body = sec.split(/^## /m)[0];
  return [...body.matchAll(/^### (.+)\n+([\s\S]*?)(?=^### |$(?![\s\S]))/gm)].map((m) => ({ q: plain(m[1]), a: plain(m[2].trim().replace(/\n+/g, ' ')) })).filter((x) => x.q && x.a);
}
function prerenderPost(html, post, md) {
  const body = md.replace(/^---[\s\S]*?---\s*/, '');
  const url = `${SITE}/blog/${post.slug}`;
  const isG = (post.author || '').toLowerCase().includes('giulliano');
  const article = {
    '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.description,
    datePublished: post.date, dateModified: (md.match(/^updated:\s*"?([\d-]+)/m) || [])[1] || post.updated || post.date, mainEntityOfPage: url, inLanguage: 'pt-BR',
    author: isG ? { '@type': 'Person', '@id': `${SITE}/#giulliano`, name: 'Giulliano Alves' } : { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'RevHackers' },
    publisher: { '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'RevHackers' },
  };
  const ld = [article];
  const faq = faqFrom(body);
  if (faq.length) ld.push({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) });
  const scripts = ld.map((o) => `<script type="application/ld+json" data-prerender="1">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`).join('\n');
  const visuallyHidden = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
  const content = `<div id="prerender" style="${visuallyHidden}"><article><h1>${esc(post.title)}</h1>\n${mdToHtml(body)}</article></div>`;
  let out = html.replace('</head>', () => `${scripts}\n</head>`);
  out = out.replace('<div id="root"></div>', () => `<div id="root">${content}</div>`);
  return out;
}

// Lista estática de cases (só nome e categoria, sem métricas) para crawlers sem JS.
function casesStaticList() {
  const dir = path.join(root, 'src', 'data', 'cases');
  const items = [];
  for (const f of fs.readdirSync(dir)) {
    if (f === 'index.ts') continue;
    const src = fs.readFileSync(path.join(dir, f), 'utf-8');
    const title = (src.match(/^\s*title:\s*"([^"]+)"/m) || [])[1];
    const category = (src.match(/^\s*category:\s*"([^"]+)"/m) || [])[1];
    if (title) items.push({ slug: f.replace(/\.ts$/, ''), title, category });
  }
  items.sort((a, b) => a.title.localeCompare(b.title, 'pt-BR'));
  return items;
}

function generatePageHtml() {
  const indexPath = path.join(distDir, 'index.html');
  if (!fs.existsSync(indexPath)) {
    console.error('dist/index.html not found!');
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(indexPath, 'utf-8');

  for (const page of pages) {
    // Use page-specific hero screenshot if generated, else fallback image
    const ogScreenshotFile = path.join(distDir, 'og', `${page.route}.png`);
    const pageImage = fs.existsSync(ogScreenshotFile)
      ? `${SITE}/og/${page.route}.png`
      : page.defaultImage;

    let customHtml = renderHtml(baseHtml, { ...page, image: pageImage });
    if (page.route === 'cases') {
      const hidden = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
      const list = casesStaticList().map((c) => `<li><a href="/cases/${esc(c.slug)}">${esc(c.title)}</a>${c.category ? ' (' + esc(c.category) + ')' : ''}</li>`).join('');
      customHtml = customHtml.replace('<div id="root"></div>', () => `<div id="root"><div id="prerender" style="${hidden}"><h1>Cases de Revenue Operations e Growth B2B</h1><p>Projetos da RevHackers em estratégia comercial, CRM, automação e mídia.</p><ul>${list}</ul></div></div>`);
    }

    // Write directory structure: dist/<route>/index.html
    const routeDir = path.join(distDir, page.route);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    fs.writeFileSync(path.join(routeDir, 'index.html'), customHtml, 'utf-8');

    // Also write dist/<route>.html for direct file matching
    fs.writeFileSync(path.join(distDir, `${page.route}.html`), customHtml, 'utf-8');

    console.log(`✅ Generated pre-rendered OG HTML for /${page.route} (Image: ${pageImage})`);
  }

  // Um HTML por post do blog, a partir do índice gerado no build (blog-index.json).
  const blogIndexPath = path.join(distDir, 'blog-index.json');
  if (!fs.existsSync(blogIndexPath)) {
    console.error('dist/blog-index.json not found!');
    process.exit(1);
  }
  const posts = JSON.parse(fs.readFileSync(blogIndexPath, 'utf-8'));
  const blogDir = path.join(distDir, 'blog');
  fs.mkdirSync(blogDir, { recursive: true });
  for (const post of posts) {
    const html = renderHtml(baseHtml, {
      title: `${post.title} | RevHackers`,
      description: post.description.slice(0, 160),
      canonical: `${SITE}/blog/${post.slug}`,
      image: post.cover ? SITE + post.cover : `${SITE}/og/home.png`,
    });
    const mdPath = path.join(root, 'src', 'content', 'blog', `${post.slug}.md`);
    const finalHtml = fs.existsSync(mdPath) ? prerenderPost(html, post, fs.readFileSync(mdPath, 'utf-8')) : html;
    fs.writeFileSync(path.join(blogDir, `${post.slug}.html`), finalHtml, 'utf-8');
  }
  console.log(`✅ Generated pre-rendered OG HTML for ${posts.length} blog posts`);

  // Sitemap: um <url> por post.
  const sitemapPath = path.join(distDir, 'sitemap.xml');
  if (fs.existsSync(sitemapPath)) {
    const entries = posts
      .map((post) => `  <url><loc>${SITE}/blog/${post.slug}</loc><lastmod>${post.updated ?? post.date}</lastmod></url>`)
      .join('\n');
    const sitemap = fs.readFileSync(sitemapPath, 'utf-8');
    fs.writeFileSync(sitemapPath, sitemap.replace('</urlset>', () => `${entries}\n</urlset>`), 'utf-8');
  }

  fs.rmSync(blogIndexPath);
}

generatePageHtml();
