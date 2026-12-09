/**
 * PostHog (projeto gratuito da RevHackers): so captura apos consentimento de cookies (opt-in).
 * - Sem consentimento: o SDK nem e carregado.
 * - Gravacao de sessao sempre com maskAllInputs: valores digitados nunca saem do navegador.
 * - Conversoes: GA4 (via GTM) continua sendo o dono. Aqui entram apenas como eventos de produto.
 */
const POSTHOG_KEY = 'phc_AVfbmKBUukFToefK2sEpQkTmLHDDJcFw9CtnTVgyGx94';
const POSTHOG_HOST = 'https://us.i.posthog.com';
export const CONSENT_KEY = 'rh_cookie_consent';

export type Consent = 'granted' | 'denied' | null;
type PostHogClient = typeof import('posthog-js').default;

let client: PostHogClient | null = null;
let loading: Promise<PostHogClient | null> | null = null;

export function getConsent(): Consent {
  try {
    const v = localStorage.getItem(CONSENT_KEY);
    return v === 'granted' || v === 'denied' ? v : null;
  } catch {
    return null;
  }
}

async function loadPosthog(): Promise<PostHogClient | null> {
  if (client) return client;
  if (!loading) {
    loading = import('posthog-js').then(({ default: posthog }) => {
      posthog.init(POSTHOG_KEY, {
        api_host: POSTHOG_HOST,
        defaults: '2025-05-24',
        person_profiles: 'identified_only',
        persistence: 'localStorage+cookie',
        autocapture: false,
        capture_pageview: 'history_change',
        disable_session_recording: false,
        session_recording: { maskAllInputs: true },
      });
      client = posthog;
      return posthog;
    }).catch(() => null);
  }
  return loading;
}

/** Consent Mode v2 do Google (GA4, Ads): o default negado fica no index.html; aqui vai a escolha do visitante. */
function pushConsentUpdate(value: 'granted' | 'denied'): void {
  if (typeof window === 'undefined') return;
  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // O GTM le objetos "arguments" do gtag; um array simples com os mesmos itens nao e entendido.
  (function (..._a: unknown[]) { w.dataLayer!.push(arguments); })('consent', 'update', {
    ad_storage: value, ad_user_data: value, ad_personalization: value, analytics_storage: value,
  });
}

export function setConsent(value: 'granted' | 'denied'): void {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {
    /* sem storage: segue so na sessao */
  }
  pushConsentUpdate(value);
  if (value === 'granted') {
    // Gatilho para tags do GTM que ja passaram em All Pages antes do aceite (ex.: PageView do Meta).
    const w = window as Window & { dataLayer?: unknown[] };
    (w.dataLayer = w.dataLayer || []).push({ event: 'consent_granted' });
    void loadPosthog();
  } else if (client) {
    client.opt_out_capturing();
    client.stopSessionRecording();
  }
}

/** Chamar no boot: so carrega o SDK se o visitante ja aceitou antes. */
export function initAnalytics(): void {
  if (getConsent() === 'granted') void loadPosthog();
}

/** Evento de produto. Sem consentimento nao faz nada. Nunca enviar valores digitados. */
export function captureEvent(name: string, props: Record<string, string | number | boolean>): void {
  if (getConsent() !== 'granted') return;
  void loadPosthog().then((ph) => ph?.capture(name, props));
}
