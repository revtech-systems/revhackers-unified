import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render } from '@testing-library/react';

vi.mock('@/utils/utm', () => ({
  getPersistedUtmParams: () => ({ utm_medium: 'social' }),
}));

import { GhlFormEmbed } from './GhlFormEmbed';

const FORM_ID = 'form-test-123';
const START_URL = '/materiais/vaga-e-sinal?utm_source=linkedin&utm_campaign=dec26';

function rawParam(search: string, key: string): string | null {
  const match = search.match(new RegExp(`[?&]${key}=([^&]*)`));
  return match ? match[1] : null;
}

describe('GhlFormEmbed - espelho de params na URL da página-mãe', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', START_URL);
  });

  it('serializa rh_material_title com %20 (espaço), %XX (acento) e %2B (+ literal)', () => {
    const title = 'Vaga é sinal: contratação + abordagem';
    render(
      <GhlFormEmbed
        formId={FORM_ID}
        title="Receber material"
        params={{ rh_material_slug: 'vaga-e-sinal', rh_material_title: title }}
      />
    );

    const search = window.location.search;
    const raw = rawParam(search, 'rh_material_title');

    expect(raw).not.toBeNull();
    expect(raw).toBe('Vaga%20%C3%A9%20sinal%3A%20contrata%C3%A7%C3%A3o%20%2B%20abordagem');
    expect(raw).not.toContain('+');
    // o GHL aplica decodeURIComponent no valor bruto da query
    expect(decodeURIComponent(raw as string)).toBe(title);
    // round-trip via URLSearchParams também devolve o título exato
    expect(new URL(window.location.href).searchParams.get('rh_material_title')).toBe(title);
  });

  it('preserva os demais parâmetros (UTMs da URL, UTMs persistidos e slug)', () => {
    render(
      <GhlFormEmbed
        formId={FORM_ID}
        title="Receber material"
        params={{ rh_material_slug: 'vaga-e-sinal', rh_material_title: 'Título simples' }}
      />
    );

    const params = new URL(window.location.href).searchParams;
    expect(params.get('utm_source')).toBe('linkedin');
    expect(params.get('utm_campaign')).toBe('dec26');
    expect(params.get('utm_medium')).toBe('social');
    expect(params.get('rh_material_slug')).toBe('vaga-e-sinal');
  });

  it('remove os params aplicados ao desmontar, sem tocar nos que já existiam', () => {
    const { unmount } = render(
      <GhlFormEmbed
        formId={FORM_ID}
        title="Receber material"
        params={{ rh_material_slug: 'vaga-e-sinal', rh_material_title: 'Título com espaço + mais' }}
      />
    );
    unmount();

    const params = new URL(window.location.href).searchParams;
    expect(params.get('rh_material_slug')).toBeNull();
    expect(params.get('rh_material_title')).toBeNull();
    expect(params.get('utm_source')).toBe('linkedin');
    expect(params.get('utm_campaign')).toBe('dec26');
    // comportamento pré-existente: UTM persistido que o componente espelhou
    // também entra na lista de remoção no desmontar
    expect(params.get('utm_medium')).toBeNull();
  });
});
