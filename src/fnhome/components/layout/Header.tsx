import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Container } from '../ui';
import { ASSETS } from '../../constants/assets';
import ContactFormModal from '@/components/shared/ContactFormModal';
import {
    Megaphone,
    Database,
    Bot,
    Users,
    FileText,
    Sparkles,
} from 'lucide-react';

interface MegaMenuColumn {
    title: string;
    items: {
        name: string;
        path: string;
        description?: string;
        icon: React.ComponentType<{ className?: string }>;
    }[];
}

const MEGA_MENU_COLUMNS: MegaMenuColumn[] = [
    {
        title: "Receita e Dados",
        items: [
            { name: "Tração & Mídia Paga", path: "/servicos/tracao-midia-paga", description: "Mídia que vira pipeline", icon: Megaphone },
            { name: "Ecossistema & CRM", path: "/servicos/ecossistema-crm", description: "Dados no centro da operação", icon: Database },
            { name: "Automação Inteligente + IA", path: "/servicos/automacao-inteligente", description: "Agentes que qualificam 24/7", icon: Bot },
        ]
    },
    {
        title: "Demanda e Escala",
        items: [
            { name: "Founder-Led Growth", path: "/servicos/founder-led-growth", description: "Marca pessoal que gera demanda", icon: Users },
            { name: "Web & Conversion", path: "/servicos/web-conversion", description: "Sites que convertem", icon: FileText },
            { name: "AI Operations", path: "/servicos/ai-operations", description: "IA em tarefas cognitivas", icon: Sparkles },
        ]
    }
];

export const Header = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
    const [isLeadModalOpen, setIsLeadModalOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    useEffect(() => {
        if (isMobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [isMobileMenuOpen]);

    const navLinks = [
        { name: "Home", path: "/", megaMenu: null as MegaMenuColumn[] | null },
        { name: "Serviços", path: "/servicos", megaMenu: MEGA_MENU_COLUMNS },
        { name: "Metodologia", path: "/metodologia", megaMenu: null },
        { name: "Cases", path: "/cases", megaMenu: null },
        { name: "Diagnósticos", path: "/diagnostico", megaMenu: null },
        { name: "Materiais", path: "/materiais", megaMenu: null },
        { name: "Blog", path: "/blog", megaMenu: null },
    ];

    const linkClasses = ({ isActive }: { isActive: boolean }) => `relative font-space nav-link-variable text-sm transition-colors duration-300 uppercase tracking-wide py-5 flex items-center gap-1 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CC6A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A] ${isActive ? 'text-white' : 'text-ink-300 hover:text-white'}`;

    return (
        <>
            <header
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b transform-gpu will-change-transform ${isScrolled
                        ? 'bg-ink-900 border-white/[0.06] py-4 shadow-[0_1px_0_rgba(255,255,255,0.05)]'
                        : 'bg-ink-900 border-transparent py-5'
                    }`}
            >
                <style>{`
                    .nav-link-variable {
                        font-variation-settings: 'wght' 550;
                        transition: font-variation-settings 0.22s cubic-bezier(0.16, 1, 0.3, 1), color 0.25s ease;
                    }
                    .nav-link-variable:hover {
                        font-variation-settings: 'wght' 720;
                    }
                `}</style>
                <Container>
                    <nav className="flex items-center justify-between relative">
                        <Link to="/" className="flex items-center gap-2 z-50 relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CC6A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]">
                            <img src={ASSETS.logoWhite} alt="RevHackers" className="h-6 md:h-7 w-auto" />
                        </Link>

                        <div className="hidden xl:flex items-center gap-6">
                            {navLinks.map((link) => (
                                <div
                                    key={link.name}
                                    className="relative group"
                                    onMouseEnter={() => link.megaMenu && setActiveDropdown(link.name)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <Link
                                        to={link.path}
                                        className={linkClasses({ isActive: location.pathname === link.path })}
                                    >
                                        {link.name}
                                        {link.megaMenu && (
                                            <svg className={`w-3 h-3 transition-transform duration-300 ${activeDropdown === link.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                            </svg>
                                        )}
                                        <span className={`absolute bottom-0 left-0 w-0 h-[3px] transition-all duration-300 group-hover:w-full bg-white ${location.pathname === link.path ? 'w-full' : ''}`}></span>
                                    </Link>

                                    {link.megaMenu && (
                                        <div
                                            className={`absolute top-full left-1/2 -translate-x-1/2 w-[640px] bg-[#0C0C0C] border border-ink-900 rounded-[4px] shadow-[0_4px_0_#525252] overflow-hidden transition-all duration-300 origin-top flex z-40 ${activeDropdown === link.name
                                                ? 'opacity-100 translate-y-0 visible'
                                                : 'opacity-0 translate-y-4 invisible pointer-events-none'
                                                }`}
                                        >
                                            <div className="grid grid-cols-2 w-full divide-x divide-white/[0.05]">
                                                {link.megaMenu.map((column, idx) => (
                                                    <div key={idx} className="p-6">
                                                        <h3 className="text-[10px] font-bold text-ink-900 uppercase tracking-widest mb-6 border-b border-white/[0.04] pb-2 font-mono">
                                                            / {column.title}
                                                        </h3>
                                                        <div className="flex flex-col gap-2">
                                                            {column.items.map((item, i) => {
                                                                const Icon = item.icon;
                                                                return (
                                                                    <Link
                                                                        key={i}
                                                                        to={item.path}
                                                                        className="group/item flex items-start gap-3.5 p-2.5 -mx-2.5 rounded-[4px] hover:bg-white/[0.02] border border-transparent hover:border-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CC6A]/40 transition-all duration-300"
                                                                    >
                                                                        <div className="w-8 h-8 bg-neutral-900 border border-white/[0.08] rounded-[4px] flex items-center justify-center text-ink-300 group-hover/item:text-[#00CC6A] group-hover/item:border-[#00CC6A]/30 transition-all duration-300 shrink-0">
                                                                            <Icon className="w-4 h-4" />
                                                                        </div>
                                                                        <div>
                                                                            <div className="flex items-center gap-1.5 text-white font-space font-bold text-sm group-hover/item:text-[#00CC6A] transition-colors leading-tight">
                                                                                <span>{item.name}</span>
                                                                                <svg className="w-3 h-3 opacity-0 -translate-x-2 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all font-bold text-[#00CC6A]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M9 5l7 7-7 7" />
                                                                                </svg>
                                                                            </div>
                                                                            {item.description && (
                                                                                <span className="text-[11px] text-ink-500 font-normal mt-1 block group-hover/item:text-ink-300 transition-colors leading-normal">
                                                                                    {item.description}
                                                                                </span>
                                                                            )}
                                                                        </div>
                                                                    </Link>
                                                                );
                                                            })}
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>

                        <div className="hidden xl:flex items-center gap-5">
                            <button
                                type="button"
                                onClick={() => setIsLeadModalOpen(true)}
                                className="text-xs font-space font-bold text-ink-900 bg-[#00CC6A] px-6 py-2.5 rounded-[12px] transition-all hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CC6A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                            >
                                Agendar diagnóstico
                            </button>
                        </div>

                        <button
                            className="xl:hidden p-2 relative z-[60] transition-colors duration-300 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CC6A]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0A0A]"
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Menu"
                            aria-expanded={isMobileMenuOpen}
                        >
                            {isMobileMenuOpen ? (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </nav>
                </Container>
            </header>

            {/* Mobile Menu Portal / Overlay */}
            <div
                className={`fixed inset-0 bg-ink-900 z-40 transition-transform duration-300 xl:hidden flex flex-col pt-32 px-8 overflow-y-auto ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
                    }`}
            >
                <div className="flex flex-col gap-8 pb-20">
                    {navLinks.map((link) => (
                        <div key={link.name}>
                            {link.megaMenu ? (
                                <div className="flex flex-col gap-6">
                                    <span className="text-2xl font-bold font-space text-white">{link.name}</span>
                                    <div className="pl-4 border-l border-white/[0.06] flex flex-col gap-8">
                                        {link.megaMenu.map((col, idx) => (
                                            <div key={idx}>
                                                <span className="text-xs text-ink-500 mb-4 block font-semibold">/ {col.title}</span>
                                                <div className="flex flex-col gap-5">
                                                    {col.items.map((item, i) => {
                                                        const Icon = item.icon;
                                                        return (
                                                            <Link
                                                                key={i}
                                                                to={item.path}
                                                                className="flex items-start gap-3"
                                                                onClick={() => setIsMobileMenuOpen(false)}
                                                            >
                                                                <div className="w-8 h-8 bg-neutral-900 border border-white/[0.08] rounded-[4px] flex items-center justify-center text-[#00CC6A] shrink-0 mt-0.5">
                                                                    <Icon className="w-4 h-4" />
                                                                </div>
                                                                <div className="flex flex-col">
                                                                    <span className="text-base text-white font-bold font-space leading-tight active:text-[#00CC6A]">{item.name}</span>
                                                                    {item.description && (
                                                                        <span className="text-xs text-ink-500 mt-0.5 leading-normal">{item.description}</span>
                                                                    )}
                                                                </div>
                                                            </Link>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    to={link.path}
                                    className="text-2xl font-bold font-space text-white hover:text-ink-200 transition-colors block"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            )}
                        </div>
                    ))}
                    <div className="pt-8 border-t border-white/[0.06] flex flex-col gap-4">
                        <button
                            type="button"
                            className="w-full text-center py-3 text-lg font-bold font-space text-ink-900 bg-[#00CC6A] rounded-[12px]"
                            onClick={() => {
                                setIsMobileMenuOpen(false);
                                setIsLeadModalOpen(true);
                            }}
                        >
                            Agendar diagnóstico
                        </button>
                    </div>
                </div>
            </div>

            <ContactFormModal isOpen={isLeadModalOpen} onClose={() => setIsLeadModalOpen(false)} />
        </>
    );
};
