import { describe, it, expect } from 'vitest';
import { scoreAuthorityPost } from './authorityScore';

const STRONG = `Cortei 23% do custo por entrega em 90 dias. O passo 2 quase ninguém faz.

Aqui estão os 4 passos que apliquei:

1) Renegociei 12 contratos de frete com dados de 6 meses.
2) Consolidei rotas em 3 hubs regionais.
3) Troquei 40% da frota terceirizada.
4) Criei um comitê semanal de custo por entrega.

Resultado: R$ 1,2 milhão economizados em 12 meses, 98% de OTIF.

O framework completo está no checklist que uso com clientes.

Salve esse post para rever antes da próxima renegociação.`;

const WEAK = `Algumas lições sobre frete que aprendi essa semana! Incrível como o mercado está mudando, é crucial se adaptar. Confira mais no link https://meusite.com.br/artigo #logistica #frete #supplychain #transporte #inovacao #tecnologia. Você não vai acreditar no que aconteceu! Comenta QUERO que eu mando tudo no seu direct.`;

describe('authorityScore (pesos 30/20/20/15/10/5)', () => {
  it('post forte tira nota alta com motivos', () => {
    const r = scoreAuthorityPost(STRONG);
    expect(r.total).toBeGreaterThanOrEqual(7);
    expect(r.grade === 'A' || r.grade === 'B').toBe(true);
    const save = r.dimensions.find(d => d.id === 'save')!;
    expect(save.score).toBeGreaterThanOrEqual(7);
    const dados = r.dimensions.find(d => d.id === 'dados')!;
    expect(dados.score).toBe(10);
  });

  it('post fraco é punido em algoritmo, hook e CTA', () => {
    const r = scoreAuthorityPost(WEAK);
    expect(r.total).toBeLessThan(5);
    const alg = r.dimensions.find(d => d.id === 'algoritmo')!;
    expect(alg.reasons.join(' ')).toMatch(/no corpo/i);
    const hook = r.dimensions.find(d => d.id === 'hook')!;
    expect(hook.score).toBeLessThanOrEqual(5);
    const cta = r.dimensions.find(d => d.id === 'cta')!;
    expect(cta.reasons.join(' ')).toMatch(/isca/i);
  });

  it('texto vazio zera sem quebrar', () => {
    const r = scoreAuthorityPost('');
    expect(r.total).toBe(0);
    expect(r.grade).toBe('D');
  });

  it('pesos somam 1 e total respeita o teto', () => {
    const r = scoreAuthorityPost(STRONG);
    const w = r.dimensions.reduce((a, d) => a + d.weight, 0);
    expect(w).toBeCloseTo(1);
    expect(r.total).toBeLessThanOrEqual(10);
  });
});
