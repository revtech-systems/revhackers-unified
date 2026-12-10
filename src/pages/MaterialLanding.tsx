import React, { useEffect } from 'react';
import { useParams, Link, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import DOMPurify from 'dompurify';
import { GhlFormEmbed } from '@/components/shared/GhlFormEmbed';
import { GHL_FORMS } from '@/config/ghl';
import PageLayout from '@/components/layout/PageLayout';
import SEO from '@/components/shared/SEO';
import { Button } from '@/components/ui/button';
import { materialsData, MATERIAL_SLUG_ALIASES } from '@/data/materialsData';
import { materialsCopy } from '@/data/materialsCopy';
import { materialsRelated } from '@/data/materialsRelated';
import { RhWordmark } from '@/fnhome/components/ui/RhWordmark';
import { captureUtmParams } from '@/utils/utm';

const formatHeadlineWithGreen = (text: string) => {
    if (!text) return null;
    const clean = text.replace(/<[^>]*>/g, '');
    if (clean.includes(':')) {
        const parts = clean.split(':');
        return (
            <>
                {parts[0]}: <span className="text-[#00CC6A]">{parts.slice(1).join(':')}</span>
            </>
        );
    }
    const words = clean.split(' ');
    if (words.length >= 4) {
        const main = words.slice(0, Math.ceil(words.length * 0.55)).join(' ');
        const highlight = words.slice(Math.ceil(words.length * 0.55)).join(' ');
        return (
            <>
                {main} <span className="text-[#00CC6A]">{highlight}</span>
            </>
        );
    }
    return <span className="text-white">{clean}</span>;
};

export default function MaterialLanding() {
    const { slug } = useParams<{ slug: string }>();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        if (slug && MATERIAL_SLUG_ALIASES[slug]) {
            navigate(`/materiais/${MATERIAL_SLUG_ALIASES[slug]}${location.search}`, { replace: true });
        }
    }, [slug, navigate, location.search]);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const foundMaterial = materialsData.find((m) => m.slug === slug);
    const material = foundMaterial && {
        slug: foundMaterial.slug,
        title: foundMaterial.title.replace(/<[^>]*>/g, ''),
        headline: foundMaterial.title.replace(/<[^>]*>/g, ''),
        subheadline: (() => { const t = foundMaterial.description.replace(/<[^>]*>/g, ''); return t.length <= 160 ? t : t.slice(0, 160).replace(/\s+\S*$/, '') + '…'; })(),
        description: foundMaterial.description,
        type: foundMaterial.type,
        linkMaterial: foundMaterial.link_material,
    };

    const copy = material ? materialsCopy[material.slug] : undefined;
    const seoDescription = copy ? copy.lead : material?.subheadline;
    if (material && !material.linkMaterial) console.error('[MaterialLanding] link_material ausente', material.slug);

    if (!material) {
        return (
            <PageLayout>
                <div className="min-h-[70vh] bg-black flex flex-col items-center justify-center px-6 text-center">
                    <h1 className="text-2xl font-bold text-white tracking-tight mb-3">Material não encontrado</h1>
                    <p className="text-zinc-400 text-sm mb-8 max-w-md">O material solicitado pode ter sido atualizado ou relocado.</p>
                    <Button asChild className="bg-zinc-900 border border-zinc-800 text-white hover:bg-zinc-800 font-semibold text-xs h-10 px-5 rounded-lg">
                        <Link to="/materiais">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Ver todos os materiais
                        </Link>
                    </Button>
                </div>
            </PageLayout>
        );
    }

    return (
        <PageLayout>
            <SEO
                title={material.headline}
                description={seoDescription || 'Material gratuito RevHackers'}
                canonical={`https://revhackers.com.br/materiais/${slug}`}
                breadcrumbs={[{ name: 'Início', url: 'https://revhackers.com.br/' }, { name: 'Materiais', url: 'https://revhackers.com.br/materiais' }, { name: material.title, url: `https://revhackers.com.br/materiais/${slug}` }]}
            />
            {/* Hero Section, Fundo Black Purificado */}
            <section className="relative min-h-[50vh] flex flex-col justify-center items-center overflow-hidden pt-28 pb-16 bg-black border-b border-zinc-900">
                <div className="relative z-10 w-full max-w-4xl mx-auto px-6 flex flex-col items-center text-center">
                    
                    <span className="text-[#00CC6A] text-xs font-semibold mb-4">
                        {material.type}
                    </span>

                    <h1 className="font-sans text-[2.25rem] sm:text-[2.75rem] md:text-[3.25rem] font-extrabold text-white mb-5 leading-[1.15] tracking-tight text-center max-w-3xl mx-auto">
                        {formatHeadlineWithGreen(material.headline)}
                    </h1>

                    <p className="text-zinc-400 mb-6 text-base md:text-lg font-normal leading-relaxed max-w-2xl mx-auto text-center">
                        {copy ? copy.lead : material.subheadline}
                    </p>

                    <div className="flex items-center gap-2 text-zinc-500 text-xs font-medium">
                        <span>Material 100% Gratuito</span>
                        <span>•</span>
                        <span>Enviado para o seu e-mail</span>
                    </div>
                </div>
            </section>

            {/* Content & Form Section, Fundo 100% Branco Puro com Contexto Rico */}
            <section className="py-14 md:py-20 bg-white text-zinc-900 border-b border-zinc-200/80">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start lg:items-center">
                        
                        {/* Coluna Esquerda: Headline H1 proeminente, Subheadline H2 e Bullet points SEO/GEO */}
                        <div className="lg:col-span-7 space-y-10 text-left py-2">
                            <div className="space-y-4">
                                <h2 className="text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold text-zinc-950 tracking-tight leading-[1.2]">
                                    {copy ? copy.headline : material.title}
                                </h2>
                                {copy && (
                                    <p className="text-base text-zinc-600 leading-relaxed">
                                        <strong className="text-zinc-900 font-semibold">Para quem é: </strong>{copy.who}
                                    </p>
                                )}
                            </div>

                            {copy && (
                                <div className="flex flex-col gap-8 pt-2 sm:flex-row sm:items-start">
                                    <div
                                        className="relative flex aspect-[3/4] w-48 sm:w-52 shrink-0 flex-col justify-between overflow-hidden rounded-3xl bg-black p-5 text-white shadow-lg"
                                        style={{ backgroundImage: 'radial-gradient(90% 60% at 50% 0%, rgba(0,204,106,0.18), transparent 70%)' }}
                                        aria-hidden="true"
                                    >
                                        <span className="text-[1.05rem]"><RhWordmark dark /></span>
                                        <span className="line-clamp-6 text-[0.95rem] font-bold leading-snug tracking-tight">{material.title}</span>
                                        <span className="text-xs font-medium text-[#00CC6A]">{material.type}</span>
                                    </div>
                                    <div className="space-y-4">
                                        <h3 className="text-lg font-bold tracking-tight text-zinc-900">O que você recebe</h3>
                                        <ul className="space-y-3.5 text-base">
                                            {copy.bullets.map((b) => (
                                                <li key={b} className="flex items-start gap-3 text-zinc-700 font-medium">
                                                    <span className="w-2 h-2 rounded-full bg-[#00CC6A] mt-2.5 shrink-0" />
                                                    <span>{b}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {materialsRelated[material.slug] && (
                                <div className="space-y-3 border-t border-zinc-200 pt-8">
                                    <h3 className="text-lg font-bold tracking-tight text-zinc-900">Leia também no blog</h3>
                                    <ul className="space-y-2.5">
                                        {materialsRelated[material.slug].map((r) => (
                                            <li key={r.slug}>
                                                <Link to={`/blog/${r.slug}`} className="text-base font-medium text-zinc-700 underline decoration-zinc-300 underline-offset-4 hover:text-zinc-950 hover:decoration-[#00CC6A]">
                                                    {r.title}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Coluna Direita: Formulário Padronizado para Download de Materiais */}
                        <div className="lg:col-span-5 bg-white border border-zinc-200/90 p-8 sm:p-10 pb-4 sm:pb-5 rounded-3xl shadow-lg space-y-6 lg:sticky lg:top-28 text-left">
                            <div className="space-y-1">
                                <h3 className="text-xl font-bold text-zinc-900 tracking-tight">Baixe seu material</h3>
                                <p className="text-xs sm:text-sm text-zinc-500">Preencha com seus dados corporativos. O material chega no seu e-mail.</p>
                            </div>
                            
                            {material.linkMaterial ? (
                                <GhlFormEmbed
                                    formId={GHL_FORMS.materiais}
                                    title="Receber material"
                                    params={{ rh_material_slug: material.slug, rh_material_title: material.title }}
                                    minHeight={490}
                                    onSubmitted={(email) => {
                                        const utm = captureUtmParams();
                                        const q = new URLSearchParams({ m: material.slug, ...utm });
                                        navigate(`/materiais/obrigado?${q.toString()}`, { state: { email } });
                                    }}
                                />
                            ) : (
                                <p className="text-sm text-zinc-500">Material indisponível no momento.</p>
                            )}
                        </div>

                    </div>
                </div>
            </section>
        </PageLayout>
    );
}
