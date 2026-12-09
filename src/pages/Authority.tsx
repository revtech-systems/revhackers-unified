import { useState } from 'react';
import { Link } from 'react-router-dom';
import PageLayout from '@/components/layout/PageLayout';
import SEO from '@/components/shared/SEO';
import { GhlFormEmbed } from '@/components/shared/GhlFormEmbed';
import { GHL_FORMS } from '@/config/ghl';
import { scoreAuthorityPost, normalizeLinkedinUrl, isCorporateEmail, type AuthorityScore } from '@/lib/authorityScore';

export default function Authority() {
  const [linkedin, setLinkedin] = useState('');
  const [post, setPost] = useState('');
  const [step, setStep] = useState<'entry' | 'lead' | 'done'>('entry');
  const [error, setError] = useState('');
  const [blocked, setBlocked] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [report, setReport] = useState<AuthorityScore | null>(null);

  const handleEntry = () => {
    const url = normalizeLinkedinUrl(linkedin);
    if (!url) {
      setError('Informe seu LinkedIn (linkedin.com/in/seu-nome).');
      return;
    }
    if (post.trim().length < 100) {
      setError('Cole o texto do seu post mais recente (mínimo 100 caracteres).');
      return;
    }
    setError('');
    setLinkedin(url);
    setStep('lead');
  };

  const handleSubmitted = (email?: string) => {
    if (!email || !isCorporateEmail(email)) {
      setBlocked(true);
      return;
    }
    setBlocked(false);
    setReport(scoreAuthorityPost(post));
    setStep('done');
  };

  return (
    <PageLayout>
      <SEO
        title="Diagnóstico de Autoridade no LinkedIn"
        description="Nota do seu post em 6 dimensões, com o que melhorar para virar autoridade."
        canonical="https://revhackers.com.br/autoridade"
      />
      <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20">
        <div className="mx-auto max-w-3xl px-5">
          <p className="text-xs font-mono font-bold text-[#00CC6A] uppercase tracking-widest mb-2">Authority · LinkedIn</p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">Quanto do seu post o algoritmo entrega?</h1>
          <p className="text-sm text-zinc-400 mb-8">Nota em 6 dimensões, pesos públicos. Sem conta, sem OAuth — só seu perfil público.</p>

          {step === 'entry' && (
            <div className="space-y-4 bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
              <div>
                <label className="text-[11px] font-mono font-bold text-zinc-400 block mb-1">SEU LINKEDIN</label>
                <input type="url" value={linkedin} onChange={e => setLinkedin(e.target.value)} placeholder="https://linkedin.com/in/seu-nome"
                  className="w-full h-11 px-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white text-sm focus:border-[#00CC6A] outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-mono font-bold text-zinc-400 block mb-1">TEXTO DO SEU POST MAIS RECENTE</label>
                <textarea value={post} onChange={e => setPost(e.target.value)} rows={8} placeholder="Cole aqui o texto integral do post…"
                  className="w-full p-4 bg-zinc-900 border border-zinc-800 rounded-xl text-white text-sm focus:border-[#00CC6A] outline-none" />
              </div>
              {error && <p className="text-xs font-bold text-amber-400">{error}</p>}
              <button type="button" onClick={handleEntry}
                className="h-12 px-8 bg-[#00CC6A] text-black font-bold text-sm rounded-xl hover:brightness-110 transition-all">
                Continuar
              </button>
            </div>
          )}

          {step === 'lead' && (
            <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-6">
              <p className="text-xs text-zinc-400 mb-4">Para liberar sua nota, identifique-se com seu e-mail corporativo (gmail, hotmail e similares não valem).</p>
              {blocked && (
                <div className="bg-amber-400/10 border border-amber-400/30 rounded-xl p-3 mb-4 space-y-2">
                  <p className="text-xs font-bold text-amber-400">Use seu e-mail corporativo para ver o relatório. Para tentar de novo:</p>
                  <button type="button" onClick={() => { setBlocked(false); setFormKey(k => k + 1); }}
                    className="text-xs font-bold text-white underline">Recarregar formulário</button>
                </div>
              )}
              <GhlFormEmbed
                key={formKey}
                formId={GHL_FORMS.score}
                title="Liberar minha nota"
                params={{ rh_diagnostic_type: 'authority', rh_diagnostic_score: '', rh_diagnostic_category: 'Founder Authority', linkedin: linkedin }}
                minHeight={620}
                onSubmitted={handleSubmitted}
              />
            </div>
          )}

          {step === 'done' && report && (
            <div className="space-y-4">
              <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-8 text-center">
                <p className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">Nota Authority</p>
                <p className="text-6xl font-black text-[#00CC6A] my-2">{report.total.toFixed(1)}</p>
                <p className="text-sm font-bold">Grau {report.grade} · pesos públicos: save 30 · hook 20 · algoritmo 20 · estrutura 15 · CTA 10 · dados 5</p>
              </div>
              {report.dimensions.map(d => (
                <div key={d.id} className="bg-zinc-950 border border-zinc-800 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-bold text-sm">{d.label} <span className="text-zinc-500 font-mono text-xs">peso {Math.round(d.weight * 100)}%</span></p>
                    <p className="font-black text-xl">{d.score.toFixed(1)}<span className="text-xs text-zinc-500">/10</span></p>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full mb-3"><div className="h-2 bg-[#00CC6A] rounded-full" style={{ width: `${d.score * 10}%` }} /></div>
                  <ul className="space-y-1">{d.reasons.map((r, i) => <li key={i} className="text-xs text-zinc-400">• {r}</li>)}</ul>
                </div>
              ))}
              <Link to="/booking" className="block text-center h-12 leading-[3rem] bg-[#00CC6A] text-black font-bold text-sm rounded-xl hover:brightness-110 transition-all">
                Quero o plano completo (perfil, pilares e calendário)
              </Link>
            </div>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
