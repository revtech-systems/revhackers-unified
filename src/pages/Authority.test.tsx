import { describe, it, expect, vi } from 'vitest';
import { render, screen, waitFor, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

vi.mock('@/components/layout/PageLayout', () => ({
  default: ({ children }: { children: React.ReactNode }) => <div>{children}</div>,
}));
vi.mock('@/components/shared/SEO', () => ({ default: () => null }));
vi.mock('@/components/shared/GhlFormEmbed', () => ({
  GhlFormEmbed: ({ onSubmitted }: { onSubmitted?: (email?: string) => void }) => (
    <div>
      <button type="button" onClick={() => onSubmitted?.('eu@empresa.com.br')}>enviar-corporativo</button>
      <button type="button" onClick={() => onSubmitted?.('eu@gmail.com')}>enviar-gratuito</button>
      <button type="button" onClick={() => onSubmitted?.()}>enviar-sem-email</button>
    </div>
  ),
}));

import Authority from './Authority';

const POST = `Cortei 23% do custo por entrega em 90 dias. O passo 2 quase ninguém faz.

1) Renegociei 12 contratos.
2) Consolidei rotas em 3 hubs.
3) Troquei 40% da frota.

Resultado: R$ 1,2 milhão em 12 meses e 98% de OTIF.

Salve esse post para rever antes da próxima renegociação.`;
describe('Authority (padrão ReachSales)', () => {
  it('entrada validada, gate corporativo, score real', async () => {
    render(<MemoryRouter><Authority /></MemoryRouter>);

    // LinkedIn inválido bloqueia antes do form
    fireEvent.change(screen.getByPlaceholderText('https://linkedin.com/in/seu-nome'), { target: { value: 'https://google.com/x' } });
    fireEvent.change(screen.getByPlaceholderText(/Cole aqui o texto integral/i), { target: { value: POST } });
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));
    expect(await screen.findByText(/linkedin\.com\/in/i)).toBeTruthy();
    expect(screen.queryByText('enviar-corporativo')).toBeNull();

    // LinkedIn válido abre o form
    fireEvent.change(screen.getByPlaceholderText('https://linkedin.com/in/seu-nome'), { target: { value: 'https://www.linkedin.com/in/teste/' } });
    fireEvent.click(screen.getByRole('button', { name: /continuar/i }));
    expect(await screen.findByText('enviar-corporativo')).toBeTruthy();

    // E-mail gratuito bloqueia com reenvio
    fireEvent.click(screen.getByText('enviar-gratuito'));
    expect(screen.queryByText(/Nota Authority/)).toBeNull();

    // E-mail corporativo libera relatório com 6 dimensões
    fireEvent.click(screen.getByText('Recarregar formulário'));
    fireEvent.click(screen.getByText('enviar-corporativo'));
    expect(await screen.findByText(/Nota Authority/)).toBeTruthy();
    for (const dim of ['Potencial de save', 'Hook', 'Algoritmo', 'Estrutura', 'CTA', 'Dados']) {
      expect(screen.getAllByText(dim, { exact: false }).length).toBeGreaterThanOrEqual(1);
    }
    expect(screen.queryByText('R$ 140M')).toBeNull();
  });
});
