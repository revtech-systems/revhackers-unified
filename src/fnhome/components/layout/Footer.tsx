import React from 'react';
import { Link } from 'react-router-dom';
import { ASSETS } from '../../constants/assets';
import { Container } from '../ui';
import NewsletterForm from '@/components/shared/NewsletterForm';
import { Linkedin } from 'lucide-react';

export const Footer = ({ dark = false }: { dark?: boolean }) => {
    return (
        <footer className={dark ? 'dark-footer bg-black text-white pt-24 pb-10' : 'bg-surface-1 text-ink-900 pt-24 pb-10 border-t border-ink-100'}>
            {dark && <style dangerouslySetInnerHTML={{ __html: '.dark-footer .text-ink-900{color:#fff}.dark-footer .text-ink-500{color:#a3a3a3}.dark-footer .text-ink-300{color:#737373}.dark-footer .border-ink-100{border-color:#262626}.dark-footer h4{text-transform:none!important;letter-spacing:0!important;font-size:14px!important;font-family:inherit!important}.dark-footer img.brightness-0{filter:none!important}' }} />}
            <Container>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-24">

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
                        <div className="flex gap-5 -ml-1.5">
                            <a
                                href="https://www.linkedin.com/company/revhackers"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="LinkedIn"
                                className="p-1.5 flex items-center justify-center text-ink-300 hover:text-ink-900 transition-colors duration-200"
                            >
                                <Linkedin className="w-[18px] h-[18px]" />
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
                            <li><Link to="/comunidade" className="hover:text-ink-900 transition-colors">Comunidade</Link></li>
                            <li><Link to="/blog" className="hover:text-ink-900 transition-colors">Blog</Link></li>
                        </ul>
                    </div>

                    {/* Legal Column */}
                    <div className="md:col-span-2">
                        <h4 className="font-bold text-[10px] mb-6 text-ink-900 uppercase tracking-widest font-space">Legal</h4>
                        <ul className="space-y-4 text-sm text-ink-500 font-inter font-medium">
                            <li><Link to="/privacidade" className="hover:text-ink-900 transition-colors">Privacidade</Link></li>
                            <li><Link to="/termos-de-uso" className="hover:text-ink-900 transition-colors">Termos</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter Column (embed GHL existente, inalterado) */}
                    <div className="md:col-span-3">
                        <h4 className="font-bold text-[10px] mb-6 text-ink-900 uppercase tracking-widest font-space">Newsletter</h4>
                        <div className={dark ? 'rounded-lg bg-white p-4 text-ink-900' : ''}><NewsletterForm variant="footer" /></div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-ink-100 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-ink-300 font-space">
                    <p>&copy; {new Date().getFullYear()} REVHACKERS. Brasil.</p>
                    <div className="flex gap-4">
                        <span className="flex items-center gap-2"><span className="w-1.5 h-1.5 bg-[#00CC6A] rounded-full"></span> Operação online</span>
                    </div>
                </div>
            </Container>
        </footer>
    );
};
