/**
 * Authority scorer — equivalente funcional ao 360Brew (pesos públicos).
 *
 * 6 dimensões (nota 0–10 cada), pesos: save 30%, hook 20%, algoritmo 20%,
 * estrutura 15%, CTA 10%, dados 5%. Regras determinísticas e auditáveis;
 * a IA entra depois, para o texto da avaliação — nunca para a nota.
 */

const FREE_MAIL_DOMAINS = ['gmail.com', 'hotmail.com', 'outlook.com', 'live.com', 'yahoo.com', 'icloud.com', 'aol.com', 'proton.me', 'protonmail.com', 'uol.com.br', 'terra.com.br', 'bol.com.br', 'ig.com.br'];

export function normalizeLinkedinUrl(v: string): string | null {
  const m = (v ?? '').trim().match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/([A-Za-z0-9\-_%]+)\/?/i);
  if (!m) return null;
  return `https://www.linkedin.com/in/${m[1]}/`;
}

export function isCorporateEmail(email?: string): boolean {
  const domain = (email ?? '').split('@')[1]?.toLowerCase() ?? '';
  if (!domain) return false;
  return !FREE_MAIL_DOMAINS.includes(domain);
}
export interface DimensionScore {
  id: 'save' | 'hook' | 'algoritmo' | 'estrutura' | 'cta' | 'dados';
  label: string;
  weight: number;
  score: number;
  max: 10;
  reasons: string[];
}

export interface AuthorityScore {
  dimensions: DimensionScore[];
  total: number;
  max: 10;
  grade: 'A' | 'B' | 'C' | 'D';
}

const clamp = (v: number) => Math.max(0, Math.min(10, Math.round(v * 10) / 10));

function lines(text: string): string[] {
  return text.split('\n').map(l => l.trim()).filter(Boolean);
}

function paragraphs(text: string): string[] {
  return text.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
}

function countMatches(text: string, re: RegExp): number {
  return (text.match(re) ?? []).length;
}

function scoreSave(text: string): DimensionScore {
  const reasons: string[] = [];
  let s = 2;
  const lower = text.toLowerCase();
  const numbered = countMatches(text, /^\s*\d+[).\-:]/gm);
  if (numbered >= 3) { s += 3; reasons.push(`${numbered} itens numerados (framework/lista)`); }
  else if (numbered >= 1) { s += 1; reasons.push('lista curta — expanda para 3+ itens'); }
  else reasons.push('sem lista numerada ou framework detectável');
  if (/checklist|passo a passo|framework|playbook|template/i.test(text)) { s += 2; reasons.push('gatilho de save: framework/checklist'); }
  if (/salve( esse post)?|salva( esse post)?/i.test(lower)) { s += 2; reasons.push('CTA explícito de save'); }
  if (/como (fazer|eu|a gente)|guia/i.test(lower)) { s += 1; reasons.push('promessa de utilidade ("como")'); }
  if (numbered === 0 && !/checklist|passo a passo|framework|playbook|template|como /i.test(text)) {
    reasons.push('sem gatilho de salvamento');
  }
  return { id: 'save', label: 'Potencial de save', weight: 0.3, score: clamp(s), max: 10, reasons };
}

function scoreHook(text: string): DimensionScore {
  const reasons: string[] = [];
  let s = 4;
  const first3 = lines(text).slice(0, 3).join(' ');
  if (/\d/.test(first3)) { s += 2; reasons.push('número concreto na abertura'); }
  else reasons.push('abertura sem número ou prova');
  if (/(cortei|saí de|fui de|multipliquei|dobrei|errei|quebrei|aprendi)/i.test(first3)) { s += 2; reasons.push('prova de trabalho ou transformação'); }
  if (/\?\s*$/.test(first3)) { s += 1; reasons.push('gancho em pergunta'); }
  if (/você não vai acreditar|segredo revelado|chocante|incrível|última chance/i.test(first3)) { s -= 3; reasons.push('isca barata detectada'); }
  if (/^(no mundo (atual|acelerado|de hoje)|é crucial|é fundamental|game[- ]?changer)/i.test(first3)) { s -= 2; reasons.push('clichê de IA na abertura'); }
  if (first3.length < 60) { s -= 1; reasons.push('abertura curta demais para contexto'); }
  return { id: 'hook', label: 'Hook', weight: 0.2, score: clamp(s), max: 10, reasons };
}

function scoreAlgoritmo(text: string): DimensionScore {
  const reasons: string[] = [];
  let s = 8;
  const links = countMatches(text, /https?:\/\/|www\./i);
  if (links > 0) { s -= 4; reasons.push(`${links} link(s) no corpo — derruba distribuição (vai no 1º comentário)`); }
  else reasons.push('sem link no corpo');
  const tags = countMatches(text, /#[\p{L}\d_]+/gu);
  if (tags > 3) { s -= 2; reasons.push(`${tags} hashtags (teto: 3 de nicho)`); }
  else if (tags > 0) { s += 1; reasons.push(`${tags} hashtag(s) de nicho`); }
  else { s += 1; reasons.push('zero hashtag — aceitável'); }
  if (/(link na bio|arrasta pro lado|comenta .* que eu mando)/i.test(text)) { s -= 2; reasons.push('padrão de isca punitivo'); }
  return { id: 'algoritmo', label: 'Algoritmo', weight: 0.2, score: clamp(s), max: 10, reasons };
}

function scoreEstrutura(text: string): DimensionScore {
  const reasons: string[] = [];
  let s = 5;
  const paras = paragraphs(text);
  const totalChars = text.length;
  if (totalChars >= 600 && totalChars <= 2600) { s += 2; reasons.push(`${totalChars} caracteres (faixa ideal)`); }
  else if (totalChars < 600) { s -= 1; reasons.push('texto curto para autoridade'); }
  else { s -= 1; reasons.push('texto longo — risco de abandono'); }
  if (paras.length >= 4 && paras.length <= 10) { s += 2; reasons.push(`${paras.length} parágrafos — boa escaneabilidade`); }
  else reasons.push(`${paras.length} bloco(s) — mirar 4–10 parágrafos curtos`);
  const dense = paras.filter(p => p.split('\n').length > 5).length;
  if (dense > 0) { s -= 2; reasons.push(`${dense} bloco(s) denso(s) demais`); }
  if (/^\s*\d+[).\-:]/m.test(text)) { s += 1; reasons.push('framework numerado detectado'); }
  return { id: 'estrutura', label: 'Estrutura', weight: 0.15, score: clamp(s), max: 10, reasons };
}

function scoreCta(text: string): DimensionScore {
  const reasons: string[] = [];
  let s = 3;
  const tail = text.slice(Math.floor(text.length * 0.7));
  const ctas = countMatches(tail, /comente|salve|salva|compartilhe|me chama|me conta|concorda\?|qual (sua|seu)|marca alguém|link nos comentários/i);
  if (ctas === 0) { reasons.push('sem CTA nos parágrafos finais — a nota trava'); }
  else if (ctas === 1) { s += 4; reasons.push('1 CTA claro no fecho'); }
  else { s += 2; reasons.push(`${ctas} CTAs — risco de CTA duplo, some ponto`); }
  if (/salve( esse post)?/i.test(tail)) { s += 2; reasons.push('CTA alinhado a save'); }
  if (/comenta .*quero|digita .*eu mando/i.test(tail)) { s -= 2; reasons.push('CTA de isca — penalizado'); }
  return { id: 'cta', label: 'CTA', weight: 0.1, score: clamp(s), max: 10, reasons };
}

function scoreDados(text: string): DimensionScore {
  const reasons: string[] = [];
  const nums = countMatches(text, /\d+([.,]\d+)?\s*(%|x|mil|mi|bi|k|anos?|meses|dias?|reais|r\$)?/gi);
  const money = countMatches(text, /r\$\s?[\d.,]+/gi);
  const points = nums + money;
  let s = 0;
  if (points >= 5) { s = 10; reasons.push(`${points} pontos concretos de prova`); }
  else if (points >= 3) { s = 6; reasons.push(`${points} pontos de prova — mirar 5+`); }
  else if (points >= 1) { s = 3; reasons.push('prova escassa'); }
  else { reasons.push('zero dado concreto — nota mínima'); }
  return { id: 'dados', label: 'Dados', weight: 0.05, score: clamp(s), max: 10, reasons };
}

export function scoreAuthorityPost(text: string): AuthorityScore {
  const clean = (text ?? '').trim();
  if (!clean) {
    const empty: DimensionScore[] = (['save', 'hook', 'algoritmo', 'estrutura', 'cta', 'dados'] as const).map(id => ({
      id, label: id, weight: 0, score: 0, max: 10, reasons: ['texto vazio'],
    }));
    return { dimensions: empty, total: 0, max: 10, grade: 'D' };
  }
  const dimensions = [scoreSave(clean), scoreHook(clean), scoreAlgoritmo(clean), scoreEstrutura(clean), scoreCta(clean), scoreDados(clean)];
  const total = Math.round(dimensions.reduce((acc, d) => acc + d.score * d.weight, 0) * 10) / 10;
  const grade = total >= 8 ? 'A' : total >= 6 ? 'B' : total >= 4 ? 'C' : 'D';
  return { dimensions, total, max: 10, grade };
}
