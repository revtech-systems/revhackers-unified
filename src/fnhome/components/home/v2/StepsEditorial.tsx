import React from 'react';
import { Reveal } from '../../ui/Reveal';

/**
 * Passos reais de cada frente, tirados da página de serviços já publicada
 * (src/pages/ServicosDetalhe.tsx). Sem dado inventado: prazo, responsável e
 * entregável por passo entram quando a RH fornecer.
 */
const STEPS: Record<string, { title: string; text: string }[]> = {
    tracao: [
        { title: 'Auditoria de contas', text: 'Identificamos onde você está queimando dinheiro hoje.' },
        { title: 'Setup de rastreamento', text: 'Configuramos o tracking server-side para os dados serem confiáveis.' },
        { title: 'Lançamento de campanhas', text: 'Estruturamos campanhas separadas por nível de consciência do lead.' },
        { title: 'Otimização diária', text: 'Ajustes de lances, negativação e testes A/B constantes.' },
    ],
    crm: [
        { title: 'Mapeamento de processos', text: 'Desenhamos o fluxo ideal da sua operação comercial.' },
        { title: 'Limpeza de dados', text: 'Higienização da base e padronização de campos.' },
        { title: 'Implementação técnica', text: 'Configuração das ferramentas e das integrações por API e webhook.' },
        { title: 'Playbook de vendas', text: 'Treinamento do time para o CRM ser realmente usado.' },
    ],
    automacao: [
        { title: 'Treinamento da IA', text: 'Alimentamos a IA com os seus melhores scripts, objeções e dados do produto.' },
        { title: 'Setup de fluxos', text: 'Desenhamos o caminho que o lead percorre, por WhatsApp e e-mail.' },
        { title: 'Ativação', text: 'A IA assume o atendimento inicial.' },
        { title: 'Passagem ou venda', text: 'Leads quentes são agendados. Curiosos são nutridos automaticamente.' },
    ],
};

export const StepsEditorial: React.FC<{ id: string; label: string }> = ({ id, label }) => {
    const steps = STEPS[id] ?? [];
    return (
        <ol aria-label={label} className="border-t border-ink-200">
            {steps.map((s, k) => (
                <Reveal key={s.title} delay={k * 60}>
                    <li className="grid grid-cols-[3.25rem_1fr] gap-x-4 border-b border-ink-200 py-6 md:grid-cols-[4.5rem_1fr] md:py-7">
                        <span className="text-[32px] font-light leading-none text-ink-300 md:text-[44px]">{String(k + 1).padStart(2, '0')}</span>
                        <div>
                            <h3 className="text-xl font-semibold leading-snug text-ink-900 md:text-[22px]">{s.title}</h3>
                            <p className="mt-1.5 text-base leading-relaxed text-ink-600">{s.text}</p>
                        </div>
                    </li>
                </Reveal>
            ))}
        </ol>
    );
};
