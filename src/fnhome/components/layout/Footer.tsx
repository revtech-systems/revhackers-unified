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
                            <a href="https://www.linkedin.com/company/revhackers" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="flex h-10 w-10 items-center justify-center text-ink-300 transition-colors duration-200 hover:text-ink-900">
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
                            </a>
                            <a href="https://www.instagram.com/usefunnels.io/" target="_blank" rel="noopener noreferrer" aria-label="Instagram do Funnels" className="flex h-10 w-10 items-center justify-center text-ink-300 transition-colors duration-200 hover:text-ink-900">
                                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077" /></svg>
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
