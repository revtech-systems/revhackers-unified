import { useEffect, useRef, useState } from 'react';

/** Divide "+280%", "4.5x", "1.000+", "30 dias" em prefixo, numero e sufixo. */
function parse(value: string) {
  const m = value.match(/^([^\d]*)(\d{1,3}(?:\.\d{3})+|\d+(?:[.,]\d+)?)(.*)$/);
  if (!m) return null;
  const raw = m[2];
  const thousands = /^\d{1,3}(\.\d{3})+$/.test(raw);
  const decimals = thousands ? 0 : (raw.split(/[.,]/)[1] ?? '').length;
  const num = thousands ? Number(raw.replace(/\./g, '')) : Number(raw.replace(',', '.'));
  return { prefix: m[1], suffix: m[3], num, decimals, thousands };
}

/** Numero que conta de 0 ate o valor final quando entra na tela. Sem JS ou com reduced motion mostra o valor final. */
export const CountUp = ({ value, duration = 1800 }: { value: string; duration?: number }) => {
  const p = parse(value);
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState<number | null>(null);

  useEffect(() => {
    if (!p || typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const el = ref.current;
    if (!el) return;
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / duration);
        setN(p.num * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(tick);
        else setN(null);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!p || n === null) return <span ref={ref} className="tabular-nums">{value}</span>;
  const shown = p.thousands
    ? Math.round(n).toLocaleString('pt-BR')
    : n.toFixed(p.decimals).replace('.', value.includes(',') ? ',' : '.');
  return <span ref={ref} className="tabular-nums">{p.prefix}{shown}{p.suffix}</span>;
};
