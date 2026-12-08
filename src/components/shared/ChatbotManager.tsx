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

const ChatbotManager = () => {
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
