import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../constants/assets';
import { Container } from '../ui';
import NewsletterForm from '@/components/shared/NewsletterForm';

export const Footer = ({ dark = false }: { dark?: boolean }) => {
    return (
        <footer className={dark ? 'dark-footer bg-black text-white pt-24 pb-10' : 'bg-surface-1 text-ink-900 pt-24 pb-10 border-t border-ink-100'}>
            {dark && <style dangerouslySetInnerHTML={{ __html: '.dark-footer .text-ink-900{color:#fff}.dark-footer .text-ink-500{color:#a3a3a3}.dark-footer .text-ink-300{color:#737373}.dark-footer .border-ink-100{border-color:#262626}.dark-footer h4{text-transform:none!important;letter-spacing:0!important;font-size:14px!important;font-family:inherit!important}.dark-footer img.brightness-0{filter:none!important}' }} />}
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-14 mb-24">

                    {/* Brand Column (Left) */}
                    <div className="md:col-span-3 space-y-8">
                        <img
                            src={ASSETS.logoBlack}
                            alt="RevHackers"
                            className="h-7 w-auto brightness-0"
                            loading="lazy"
                        />
                        <p className="text-ink-500 text-sm leading-relaxed max-w-xs font-inter">
                            Consultoria de Revenue Operations: marketing, vendas e customer success
                            integrados por IA, CRM e automações.
                        </p>
                        <div className="flex gap-3 -ml-2">
                            <a href="https://www.linkedin.com/company/revhacker/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center text-ink-300 transition-colors duration-200 hover:text-ink-900">
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Serviços Column */}
                    <div className="md:col-span-2 md:col-start-4">
                        <h4 className="font-bold text-[10px] mb-6 text-ink-900 uppercase tracking-widest font-space">Serviços</h4>
                        <ul className="space-y-4 text-sm text-ink-500 font-inter font-medium">
                            <li><Link to="/servicos/tracao-midia-paga" className="hover:text-ink-900 transition-colors">Tração & Mídia Paga</Link></li>
                            <li><Link to="/servicos/ecossistema-crm" className="hover:text-ink-900 transition-colors">Ecossistema & CRM</Link></li>
                            <li><Link to="/servicos/automacao-inteligente" className="hover:text-ink-900 transition-colors">Automação & IA</Link></li>
                            <li><Link to="/servicos/founder-led-growth" className="hover:text-ink-900 transition-colors">Founder-Led Growth</Link></li>
                            <li><Link to="/servicos/web-conversion" className="hover:text-ink-900 transition-colors">Web & Conversion</Link></li>
                            <li><Link to="/servicos/ai-operations" className="hover:text-ink-900 transition-colors">AI Operations</Link></li>
                        </ul>
                    </div>

                    {/* Empresa Column */}
                    <div className="md:col-span-2">
                        <h4 className="font-bold text-[10px] mb-6 text-ink-900 uppercase tracking-widest font-space">Empresa</h4>
                        <ul className="space-y-4 text-sm text-ink-500 font-inter font-medium">
                            <li><Link to="/metodologia" className="hover:text-ink-900 transition-colors">Metodologia</Link></li>
                            <li><Link to="/cases" className="hover:text-ink-900 transition-colors">Cases</Link></li>
                            <li><Link to="/quem-somos" className="hover:text-ink-900 transition-colors">Quem Somos</Link></li>
                            <li><Link to="/diagnostico" className="hover:text-ink-900 transition-colors">Diagnóstico</Link></li>
                            <li><Link to="/materiais" className="hover:text-ink-900 transition-colors">Materiais</Link></li>
                            <li><Link to="/blog" className="hover:text-ink-900 transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Column (embed GHL existente, inalterado) */}
                    <div className="md:col-span-5">
                        <h4 className="font-bold text-[10px] mb-6 text-ink-900 uppercase tracking-widest font-space">Newsletter</h4>
                        <div className={dark ? 'rounded-3xl bg-white p-6 md:p-8 text-ink-900' : ''}><NewsletterForm variant="footer" /></div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-ink-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-ink-300 font-space">
                    <p>&copy; {new Date().getFullYear()} REVHACKERS. Brasil.</p>
                    <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                        <Link to="/privacidade" className="hover:text-ink-900 transition-colors">Privacidade</Link>
                        <Link to="/termos-de-uso" className="hover:text-ink-900 transition-colors">Termos</Link>
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#00CC6A] rounded-full"></span> Operação online</span>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
