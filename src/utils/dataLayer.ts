/**
 * Pushes de eventos para o dataLayer do GTM. So adiciona eventos; nao altera embeds, campos ou UTMs.
 */
import { GHL_FORMS } from '@/config/ghl';
import { captureEvent } from '@/utils/analytics';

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
  // Espelha no PostHog so os campos de identificacao do evento (sem valores digitados).
  const { event, form_name, form_id, calendar_id, page_path } = payload as Record<string, string | undefined>;
  if (event) {
    const props: Record<string, string> = {};
    if (form_name) props.form_name = form_name;
    if (form_id) props.form_id = form_id;
    if (calendar_id) props.calendar_id = calendar_id;
    if (page_path) props.page_path = page_path;
    captureEvent(event, props);
  }
}
