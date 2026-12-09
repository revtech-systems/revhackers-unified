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
    description: 'Consultoria de Revenue Operations e Growth B2B. Conheça nossa história, o fundador e a metodologia de arquitetura de receita.',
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

// Lote 5: paginas que antes serviam o <head> da home no HTML cru.
const IMG = '/uploads/oftw/67f7fc91b95d208445a1317a.jpeg';
const staticSnap = fs.existsSync(path.join(root, 'src', 'data', 'static-pages.json'))
  ? JSON.parse(fs.readFileSync(path.join(root, 'src', 'data', 'static-pages.json'), 'utf-8'))
  : {};
const serviceDescription = (slug) => {
  const items = (staticSnap['/servicos/' + slug] || { items: [] }).items;
  const h1 = items.findIndex((i) => i.t === 'h1');
  const next = items.slice(h1 + 1).find((i) => i.t === 'p');
  return next ? next.x : '';
};
const serviceTitle = (slug) => {
  const h1 = ((staticSnap['/servicos/' + slug] || { items: [] }).items.find((i) => i.t === 'h1') || {}).x;
  return h1 || slug;
};
for (const slug of ['ecossistema-crm', 'automacao-inteligente', 'founder-led-growth', 'tracao-midia-paga', 'web-conversion', 'ai-operations']) {
  pages.push({
    route: `servicos/${slug}`,
    title: `${serviceTitle(slug)} | RevHackers`,
    description: serviceDescription(slug).slice(0, 160),
    defaultImage: IMG,
    canonical: `https://revhackers.com.br/servicos/${slug}`,
    snap: `/servicos/${slug}`
  });
}
pages.push(
  { route: 'metodologia', title: 'Metodologia RevOps | RevHackers', description: 'Conheça a metodologia RevHackers: Diagnóstico, Fundação, Growth Loops e Escala. Integramos IA, CRM e automação para eliminar vazamentos de receita.', defaultImage: IMG, canonical: 'https://revhackers.com.br/metodologia', snap: '/metodologia' },
  { route: 'materiais', title: 'Materiais Gratuitos de Vendas B2B | RevHackers', description: 'Frameworks, checklists, playbooks e templates gratuitos para escalar sua operação de receita B2B. Conteúdo para gestores de vendas e RevOps no Brasil.', defaultImage: IMG, canonical: 'https://revhackers.com.br/materiais', snap: '/materiais' },
  { route: 'privacidade', title: 'Política de Privacidade | RevHackers', description: 'Como a RevHackers coleta, usa e protege dados pessoais conforme a LGPD.', defaultImage: IMG, canonical: 'https://revhackers.com.br/privacidade' },
  { route: 'termos-de-uso', title: 'Termos de Uso | RevHackers', description: 'Condições de uso do site e dos serviços da RevHackers, consultoria estratégica de receita B2B.', defaultImage: IMG, canonical: 'https://revhackers.com.br/termos-de-uso' },
  { route: 'integracoes', title: 'Integrações | RevHackers', description: 'Quais serviços de terceiros a RevHackers usa, para quê, e como você controla o acesso.', defaultImage: IMG, canonical: 'https://revhackers.com.br/integracoes' },
  { route: 'materiais/obrigado', title: 'Material liberado | RevHackers', description: 'Acesse seu material RevHackers.', defaultImage: IMG, canonical: 'https://revhackers.com.br/materiais/obrigado', noindex: true },
  { route: 'score', title: 'Score 360 de Growth B2B | RevHackers', description: 'Faça o diagnóstico gratuito de Growth e descubra onde sua operação B2B está vazando receita.', defaultImage: IMG, canonical: 'https://revhackers.com.br/' },
  { route: 'score-revenue', title: 'Score de Revenue | RevHackers', description: 'Avalie a maturidade da sua operação de revenue B2B em 5 perguntas.', defaultImage: IMG, canonical: 'https://revhackers.com.br/' },
  { route: 'score-site', title: 'Auditoria de Site B2B | RevHackers', description: 'Analise a performance, SEO e conformidade do seu site B2B.', defaultImage: IMG, canonical: 'https://revhackers.com.br/' },
  { route: 'score-founder', title: 'Diagnóstico Founder | RevHackers', description: 'Descubra se você é um CEO Estrategista ou um Gargalo Operacional.', defaultImage: IMG, canonical: 'https://revhackers.com.br/' },
  { route: 'autoridade', title: 'Nota do seu post em 6 critérios | RevHackers', description: 'Nota do seu post no LinkedIn em 6 critérios objetivos, sem conta e sem OAuth.', defaultImage: IMG, canonical: 'https://revhackers.com.br/autoridade' },
);
for (const pg of pages) {
  if (pg.route === 'servicos') pg.snap = '/servicos';
  if (pg.route === 'quem-somos') pg.snap = '/quem-somos';
  if (pg.route === 'diagnostico') pg.snap = '/diagnostico';
  if (pg.route === 'booking') pg.noindex = true;
}

const SITE = 'https://revhackers.com.br';

const esc = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function renderHtml(baseHtml, { title, description, canonical, image, noindex }) {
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
  if (noindex) html = html.replace('</head>', () => '<meta name="robots" content="noindex, nofollow" data-prerender="1" />\n</head>');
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

const HIDDEN = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap';
// Corpo estatico (so texto e links que ja aparecem na pagina) para crawlers que nao executam JS.
function staticBody(snapKey, extraHtml = '') {
  const snap = staticSnap[snapKey];
  if (!snap) return '';
  const items = snap.items.filter((i) => i.t === 'h1' || i.t === 'h2' || i.t === 'h3' || i.x.length >= 30);
  const keep = [];
  const seen = new Set();
  const blocks = items.filter((i) => i.t !== 'li').map((i) => i.x);
  for (const i of items) {
    if (i.t === 'li' && blocks.some((b) => b.length >= 15 && i.x.includes(b))) continue;
    const k = i.t + i.x;
    if (seen.has(k)) continue;
    seen.add(k);
    keep.push(i);
  }
  let html = '';
  let inList = false;
  for (const i of keep) {
    if (i.t === 'li') { if (!inList) { html += '<ul>'; inList = true; } html += `<li>${esc(i.x)}</li>`; continue; }
    if (inList) { html += '</ul>'; inList = false; }
    html += `<${i.t}>${esc(i.x)}</${i.t}>`;
  }
  if (inList) html += '</ul>';
  const seenHref = new Set();
  const links = snap.links.filter((l) => { if (seenHref.has(l.h)) return false; seenHref.add(l.h); return l.x.length > 1; });
  const nav = links.length ? `<nav><ul>${links.map((l) => `<li><a href="${esc(l.h)}">${esc(l.x)}</a></li>`).join('')}</ul></nav>` : '';
  return `<div id="prerender" style="${HIDDEN}">${html}${extraHtml}${nav}</div>`;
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
    if (page.snap && page.route !== 'cases') {
      const body = staticBody(page.snap);
      if (body) customHtml = customHtml.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    }
    if (page.route === 'quem-somos') {
      const person = { '@context': 'https://schema.org', '@type': 'Person', '@id': `${SITE}/#giulliano`, name: 'Giulliano Alves', jobTitle: 'Fundador da RevHackers', worksFor: { '@type': 'Organization', name: 'RevHackers', url: SITE }, url: 'https://www.linkedin.com/in/giullianoalves/', sameAs: ['https://www.linkedin.com/in/giullianoalves/'] };
      customHtml = customHtml.replace('</head>', () => `<script type="application/ld+json" data-prerender="1">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>\n</head>`);
    }
    if (page.route === 'blog') {
      const bi = path.join(distDir, 'blog-index.json');
      if (fs.existsSync(bi)) {
        const list = JSON.parse(fs.readFileSync(bi, 'utf-8')).map((x) => `<li><a href="/blog/${esc(x.slug)}">${esc(x.title)}</a></li>`).join('');
        customHtml = customHtml.replace('<div id="root"></div>', () => `<div id="root"><div id="prerender" style="${HIDDEN}"><h1>Blog de Revenue Operations e Growth B2B</h1><p>Artigos sobre RevOps, vendas B2B, CRM, Customer Success e métricas.</p><ul>${list}</ul></div></div>`);
      }
    }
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

  // Home: H1, abertura nomeando a entidade, secoes e links; JSON-LD Organization.
  const homeBody = staticBody('/', '');
  if (homeBody) {
    const intro = '<p>A RevHackers é uma consultoria de Revenue Operations e Growth B2B. Conectamos CRM, automações e agentes de IA para gerar reuniões com as contas certas.</p>';
    const org = { '@context': 'https://schema.org', '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'RevHackers', url: SITE, logo: `${SITE}/brand/revhackers-mark.png`, sameAs: ['https://www.linkedin.com/company/revhacker/', 'https://www.linkedin.com/in/giullianoalves/', 'https://www.youtube.com/@RevHackersTV', 'https://www.instagram.com/revhackers.com.br/'] };
    let homeHtml = baseHtml.replace('<div id="root"></div>', () => `<div id="root">${homeBody.replace(/(<h1>.*?<\/h1>)/, (m) => m + intro)}</div>`);
    homeHtml = homeHtml.replace('</head>', () => `<script type="application/ld+json" data-prerender="1">${JSON.stringify(org).replace(/</g, '\\u003c')}</script>\n</head>`);
    fs.writeFileSync(indexPath, homeHtml, 'utf-8');
    console.log('✅ Home pré-renderizada');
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
    const sitemap = fs.readFileSync(sitemapPath, 'utf-8').replace(/\s*<url>(?:(?!<\/url>)[\s\S])*?<loc>[^<]*\/(?:score[^<]*|booking)<\/loc>[\s\S]*?<\/url>/g, '');
    fs.writeFileSync(sitemapPath, sitemap.replace('</urlset>', () => `${entries}\n</urlset>`), 'utf-8');
  }

  fs.rmSync(blogIndexPath);
}

generatePageHtml();
