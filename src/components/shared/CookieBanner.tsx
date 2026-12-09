import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, setConsent } from '@/utils/analytics';

/** Aviso de cookies minimalista: o visitante escolhe; sem escolha, nada de analytics e gravacao. */
const CookieBanner = () => {
  const [visible, setVisible] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (getConsent() === null) {
      const t = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(t);
    }
  }, []);

  // Mobile: sobe o chat acima do aviso para um nao cobrir o outro.
  useEffect(() => {
    const root = document.documentElement;
    if (!visible || !window.matchMedia('(max-width: 639px)').matches) {
      root.style.removeProperty('--rh-cookie-h');
      return;
    }
    const set = () => root.style.setProperty('--rh-cookie-h', `${(boxRef.current?.offsetHeight ?? 0) + 12}px`);
    set();
    window.addEventListener('resize', set);
    return () => {
      window.removeEventListener('resize', set);
      root.style.removeProperty('--rh-cookie-h');
    };
  }, [visible]);

  if (!visible) return null;

  const choose = (value: 'granted' | 'denied') => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto z-[2147483647] sm:max-w-[360px] max-h-[40vh] overflow-auto rounded-xl border border-zinc-200 bg-white px-3.5 py-3 shadow-lg flex items-center gap-3"
    >
      <p className="text-xs leading-snug text-zinc-700">
        Usamos cookies para medir o uso do site. Nada do que você digita é gravado.{' '}
        <Link to="/privacidade" className="underline underline-offset-2 text-zinc-900">
          Privacidade
        </Link>
      </p>
      <div className="flex shrink-0 items-center gap-3">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="h-8 rounded-lg bg-zinc-900 px-4 text-xs font-semibold text-white hover:bg-zinc-800 transition-colors"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="text-xs font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          Recusar
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
