/**
 * Pushes de eventos para o dataLayer do GTM. So adiciona eventos; nao altera embeds, campos ou UTMs.
 */
import { GHL_FORMS } from '@/config/ghl';

type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

export function pushDataLayer(payload: Record<string, unknown>): void {
  if (typeof window === 'undefined') return;
  const w = window as DataLayerWindow;
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(payload);
}

/** Nome estavel do formulario a partir do ID do GHL (ex.: newsletter, materiais, contato). */
export function formNameFromId(formId: string): string {
  const hit = Object.entries(GHL_FORMS).find(([, id]) => id === formId);
  return hit ? hit[0] : formId;
}

const lastPush: Record<string, number> = {};

/** Evita push duplicado do mesmo evento (o widget pode repetir a mensagem). */
export function pushOnce(key: string, payload: Record<string, unknown>, windowMs = 3000): void {
  const now = Date.now();
  if (lastPush[key] && now - lastPush[key] < windowMs) return;
  lastPush[key] = now;
  pushDataLayer(payload);
}
