// Gera src/data/static-pages.json a partir do site renderizado (headings, textos e links do conteudo principal).
// Uso: node scripts/snapshot-static.cjs https://revhackers.com.br
const { chromium } = require('playwright-core');
const fs = require('fs');
const base = process.argv[2] || 'https://revhackers.com.br';
const routes = ['/', '/servicos', '/servicos/ecossistema-crm', '/servicos/automacao-inteligente', '/servicos/founder-led-growth', '/servicos/tracao-midia-paga', '/servicos/web-conversion', '/servicos/ai-operations', '/quem-somos', '/metodologia', '/materiais', '/diagnostico', '/autoridade'];
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const out = {};
  for (const r of routes) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    await p.goto(base + r, { waitUntil: 'load' });
    await p.waitForTimeout(3500);
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); } window.scrollTo(0, 0); });
    await p.waitForTimeout(1200);
    out[r] = await p.evaluate(() => {
      const skip = (el) => el.closest('header, footer, nav, [role="dialog"], chat-widget, iframe, script, style, noscript, svg');
      const items = [];
      const seen = new Set();
      document.querySelectorAll('h1, h2, h3, p, li').forEach((el) => {
        if (skip(el)) return;
        const t = el.innerText.replace(/\s+/g, ' ').trim();
        if (!t || t.length < 2 || seen.has(el.tagName + t)) return;
        seen.add(el.tagName + t);
        items.push({ t: el.tagName.toLowerCase(), x: t });
      });
      const links = [];
      const ls = new Set();
      document.querySelectorAll('a[href]').forEach((a) => {
        if (skip(a)) return;
        const h = a.getAttribute('href');
        if (!h || !h.startsWith('/') || h.startsWith('//')) return;
        const x = a.innerText.replace(/\s+/g, ' ').trim();
        if (!x || ls.has(h + x)) return;
        ls.add(h + x);
        links.push({ h, x });
      });
      return { items, links };
    });
    await p.close();
    console.log(r, out[r].items.length, 'itens', out[r].links.length, 'links');
  }
  fs.mkdirSync('src/data', { recursive: true });
  fs.writeFileSync('src/data/static-pages.json', JSON.stringify(out, null, 1));
  await b.close();
})();
