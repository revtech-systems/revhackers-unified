import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConsent, setConsent } from '@/utils/analytics';

/** Aviso de cookies minimalista: o visitante escolhe; sem escolha, nada de analytics e gravacao. */
const CookieBanner = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (getConsent() === null) {
      const t = window.setTimeout(() => setVisible(true), 1200);
      return () => window.clearTimeout(t);
    }
  }, []);

  if (!visible) return null;

  const choose = (value: 'granted' | 'denied') => {
    setConsent(value);
    setVisible(false);
  };

  return (
    <div
      role="dialog"
      aria-label="Aviso de cookies"
      className="fixed bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-auto z-[2147483647] sm:max-w-sm max-h-[40vh] overflow-auto rounded-2xl border border-zinc-200 bg-white p-3.5 sm:p-5 shadow-xl"
    >
      <p className="text-xs sm:text-sm leading-snug sm:leading-relaxed text-zinc-700">
        Usamos cookies para entender como o site é usado. Nada que você digita em formulários é gravado.{' '}
        <Link to="/privacidade" className="underline underline-offset-2 text-zinc-900">
          Privacidade
        </Link>
      </p>
      <div className="mt-3 sm:mt-4 flex items-center gap-4">
        <button
          type="button"
          onClick={() => choose('granted')}
          className="h-9 sm:h-10 rounded-xl bg-zinc-900 px-5 text-sm font-semibold text-white hover:bg-zinc-800 transition-colors"
        >
          Aceitar
        </button>
        <button
          type="button"
          onClick={() => choose('denied')}
          className="text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors"
        >
          Recusar
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
