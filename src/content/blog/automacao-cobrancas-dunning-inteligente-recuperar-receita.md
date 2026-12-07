---
title: "Automação de Cobranças: Como Recuperar Receita Perdida com Dunning Inteligente"
description: "Automação de Cobranças: o que é, como funciona e como aplicar na sua operação de receita B2B."
category: "Dados"
author: "giulliano-alves"
date: "2026-02-19"
---

É receita perdida por inércia operacional.


---

## O Problema do Involuntary Churn

| Causa | Frequência | Solução |
|---|---|---|
| Cartão expirado | 45% | Aviso prévio + retry |
| Limite insuficiente | 25% | Retry em horário diferente |
| Dados incorretos | 15% | Email para atualizar dados |
| Banco bloqueou | 10% | Tentativa em outro método |
| Fraude | 5% | Verificação manual |

---

## Fluxo de Dunning Automatizado

| Dia | Ação | Canal |
|---|---|---|
| D-7 (antes vencimento) | Aviso: "Seu pagamento será cobrado em 7 dias" | Email |
| D0 (vencimento) | Cobrança automática | Gateway |
| D0 (falha) | Retry imediato | Gateway |
| D+1 | Email: "Houve um problema com seu pagamento" | Email |
| D+3 | Retry automático | Gateway |
| D+3 (falha) | SMS/WhatsApp: "Atualize seus dados de pagamento" | SMS |
| D+5 | Retry automático | Gateway |
| D+7 | Email: "Sua conta será suspensa em 3 dias" | Email |
| D+10 | Suspensão do acesso + email de recovery | Email |
| D+15 | Retry final | Gateway |
| D+30 | Cancelamento definitivo | Sistema |

---

## Estratégias Avançadas

| Estratégia | Resultado |
|---|---|
| Retry em horários diferentes (manhã vs noite) | +15% recovery |
| Retry no 1º dia do mês (mais saldo) | +20% recovery |
| Oferecer método alternativo (PIX, boleto) | +25% recovery |
| Email com 1-click update link | +30% engajamento |
| Downgrade automático ao invés de cancelar | +40% retenção |

---

## Implementação no CRM

No [Funnels](https://usefunnels.io), workflows de cobrança podem ser configurados com triggers de tag (ex: "pagamento_falhou") e automações de email + SMS em sequência.

---

## Métricas

| Métrica | Benchmark |
|---|---|
| Recovery rate (dunning) | 50% a 70% |
| Involuntary churn rate | < 3% ao mês |
| Revenue recovered/mês | 2% a 5% do MRR |
| Days to recovery | < 7 dias |
| Customer satisfaction após recovery | > 70% |

---

## Conclusão

Automação de cobranças é ROI garantido. Se você tem churn involuntário e não tem dunning, está queimando dinheiro.
