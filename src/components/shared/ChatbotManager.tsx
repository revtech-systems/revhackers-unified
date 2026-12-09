import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Widgets de chat da RevHackers (um por area do site).
const WIDGETS = {
    site: '6b161d6ecd02f49b70e0ef27', // RH Lead Site
    blog: '6b161f64d7cd2cb8be6101ab', // RH Blog
    materiais: '6b162bc7afe76b8365a9bf72', // RH Materiais
} as const;

type Area = keyof typeof WIDGETS;

const SITE_ROUTES = ['/', '/servicos', '/quem-somos', '/metodologia', '/diagnostico'];

function areaFor(path: string): Area | null {
    if (path === '/blog' || path.startsWith('/blog/')) return 'blog';
    if (path === '/materiais' || (path.startsWith('/materiais/') && !path.startsWith('/materiais/obrigado') && !path.startsWith('/materiais/acesso'))) return 'materiais';
    if (path === '/cases' || path.startsWith('/cases/')) return 'blog';
    if (SITE_ROUTES.includes(path) || path.startsWith('/servicos/') || path.startsWith('/partners/')) return 'site';
    return null;
}

function removeChatWidget() {
    document.querySelectorAll('script[data-rh-chat]').forEach((el) => el.remove());
    document.querySelectorAll('chat-widget, #chat-widget, #leadconnector-chat-widget, .hl-chat-widget, #hl-chat-widget-container, [id^="lc_text-widget"], [id*="chat-widget"]').forEach((el) => el.remove());
    document.querySelectorAll('iframe[src*="chat-widget"]').forEach((el) => el.remove());
}

const AUTO_OPEN_KEY = 'rh_chat_auto_open';

// Abre o chat em silencio uma vez por visita: 8s depois de montar, ate 15 tentativas de 2s.
export function useChatAutoOpen() {
    useEffect(() => {
        let done = false;
        try {
            if (sessionStorage.getItem(AUTO_OPEN_KEY)) return;
        } catch {
            return;
        }
        let tries = 0;
        let timer: number | undefined;
        const attempt = () => {
            if (done) return;
            tries += 1;
            const root = (document.querySelector('chat-widget') as (Element & { shadowRoot: ShadowRoot | null }) | null)?.shadowRoot;
            const bubble = root?.querySelector('button.lc_text-widget--bubble') as HTMLButtonElement | null;
            if (bubble) {
                if (!root?.querySelector('.chat-pane')) bubble.click();
                try {
                    sessionStorage.setItem(AUTO_OPEN_KEY, '1');
                } catch {
                    /* sem storage */
                }
                done = true;
                return;
            }
            if (tries < 15) timer = window.setTimeout(attempt, 2000);
        };
        timer = window.setTimeout(attempt, 8000);
        return () => {
            done = true;
            if (timer) window.clearTimeout(timer);
        };
    }, []);
}

/** Mobile estreito: o painel do chat tem 340px fixos e estoura em telas de 320px. So largura/margem, sem tocar na logica. */
function useChatFitNarrow() {
    useEffect(() => {
        let tries = 0;
        let timer: number | undefined;
        const apply = () => {
            tries += 1;
            const root = (document.querySelector('chat-widget') as (Element & { shadowRoot: ShadowRoot | null }) | null)?.shadowRoot;
            if (root) {
                if (!root.querySelector('#rh-chat-fit')) {
                    const st = document.createElement('style');
                    st.id = 'rh-chat-fit';
                    st.textContent = '.lc_text-widget--prompt{display:none!important}@media (max-width: 639px){.lc_text-widget{bottom:calc(20px + var(--rh-cookie-h,0px))!important;max-height:calc(100dvh - 114px - var(--rh-cookie-h,0px))!important}.lc_text-widget--bubble{bottom:calc(20px + var(--rh-cookie-h,0px))!important}.lc_text-widget--box{height:min(660px,calc(100dvh - 114px - var(--rh-cookie-h,0px)))!important;max-height:calc(100dvh - 114px - var(--rh-cookie-h,0px))!important}}@media (max-width: 400px){.lc_text-widget{width:calc(100vw - 24px)!important;max-width:calc(100vw - 24px)!important;min-width:0!important;right:12px!important;left:auto!important}.lc_text-widget--box,.lc_text-widget--header-wrapper{width:100%!important;max-width:100%!important;min-width:0!important}}';
                    root.appendChild(st);
                }
                return;
            }
            if (tries < 40) timer = window.setTimeout(apply, 1000);
        };
        timer = window.setTimeout(apply, 1000);
        return () => {
            if (timer) window.clearTimeout(timer);
        };
    }, []);
}

const ChatbotManager = () => {
    // Chat abre so por clique do visitante (auto-abertura desligada).
    useChatFitNarrow();
    const { pathname } = useLocation();
    const area = areaFor(pathname);

    useEffect(() => {
        if (!area) return;
        // Atraso curto: rotas que redirecionam (ex.: /partners/x) nao chegam a montar um widget que depois sobra.
        const t = window.setTimeout(() => {
            removeChatWidget();
            const s = document.createElement('script');
            s.src = 'https://widgets.leadconnectorhq.com/loader.js';
            s.setAttribute('data-resources-url', 'https://widgets.leadconnectorhq.com/chat-widget/loader.js');
            s.setAttribute('data-widget-id', WIDGETS[area]);
            s.setAttribute('data-rh-chat', area);
            s.async = true;
            document.body.appendChild(s);
        }, 400);
        return () => {
            window.clearTimeout(t);
            removeChatWidget();
        };
    }, [area]);

    return null;
};

export default ChatbotManager;
