---
title: "NRR (Net Revenue Retention): como calcular e o que é um bom número"
description: "NRR mede quanto da receita recorrente dos clientes atuais se mantém e cresce em um período. Veja a fórmula, um exemplo, a diferença para GRR e como interpretar o resultado."
category: "RevOps"
author: "giulliano-alves"
date: "2026-03-11"
updated: "2026-12-07"
---

**Em resumo**

- NRR mostra quanto da receita recorrente dos clientes que você já tinha no início do período sobrou no fim, contando expansões, downgrades e cancelamentos.
- Acima de 100%, a base atual cresce sozinha, sem nenhum cliente novo.
- NRR alto pode esconder perda de clientes. Por isso, olhe também o GRR.

Esta leitura é para você se:

- vende assinatura ou outro modelo recorrente e quer saber se a base de clientes está crescendo ou vazando;
- precisa apresentar retenção para sócios, conselho ou investidores;
- trabalha em CS ou RevOps e quer um número simples para acompanhar todo mês.

## O que é NRR?

NRR (Net Revenue Retention, ou retenção líquida de receita) é a métrica que mede a capacidade de uma empresa de manter a receita dos clientes existentes ao longo de um período. Segundo a Stripe, ela é mais completa que o GRR ou que a retenção de clientes, porque considera tanto a receita que cresce com upsell e expansão quanto a que se perde com cancelamentos.

Receita de clientes novos fica de fora. O NRR olha apenas para quem já era cliente no início do período.

![Fórmula do NRR em quatro passos, segundo a Stripe](/images/blog/nrr-formula.svg)

## Como calcular o NRR?

A fórmula, como descrita pela Stripe:

**Definição:** NRR = (receita recorrente inicial, menos MRR perdido com cancelamentos, menos MRR perdido com downgrades, mais receita de upgrades) dividida pela receita recorrente inicial, vezes 100.

**Exemplo ilustrativo** (números hipotéticos, para mostrar a conta): uma empresa começa janeiro com R$ 100 mil de receita recorrente de clientes existentes. No mês, perde R$ 5 mil com cancelamentos, R$ 2 mil com downgrades e ganha R$ 8 mil com upgrades.

1. R$ 100 mil menos R$ 5 mil menos R$ 2 mil mais R$ 8 mil = R$ 101 mil.
2. R$ 101 mil dividido por R$ 100 mil = 1,01.
3. NRR = 101%.

O período pode ser mensal, trimestral ou anual, e dá para calcular por segmento, campanha ou safra de clientes.

## Qual a diferença entre NRR e GRR?

GRR (Gross Revenue Retention) usa a mesma base, mas ignora a expansão. Ele mostra só o que foi retido ou perdido.

| | NRR | GRR |
|---|---|---|
| Conta expansão (upsell, cross-sell)? | Sim | Não |
| Pode passar de 100%? | Sim | Não |
| O que revela | Potencial de crescimento da base | Saúde real da retenção |

A Stripe chama o GRR de indicador mais honesto de sustentabilidade de longo prazo, justamente porque ele não pode passar de 100%.

**Atenção:** o NRR pode mascarar um problema de retenção. Se a expansão de poucos clientes grandes for forte, você pode ter NRR alto e ainda estar perdendo clientes. Acompanhe os dois números lado a lado.

## O que é um bom NRR?

A Stripe descreve três faixas gerais:

- **Acima de 100%:** a empresa retém a maior parte dos clientes e cresce a receita com upsell e expansão.
- **Entre 80% e 100%:** retém a maioria, mas cresce menos do que poderia. Vale olhar churn e LTV para saber se o problema é perda de clientes ou falta de expansão.
- **Abaixo de 80%:** geralmente considerado baixo, com sinal de dificuldade para reter.

Os benchmarks variam por setor e por estágio. Uma empresa em crescimento muito rápido pode ter NRR abaixo de 100% e ainda estar saudável, porque adiciona clientes novos mais rápido do que perde os antigos. O melhor comparativo é o seu próprio histórico.

## Como aumentar o NRR?

1. **Reduza o cancelamento primeiro.** Sem retenção, a expansão só tapa buraco. Olhe os motivos de cancelamento e o onboarding.
2. **Crie caminhos de upgrade claros.** Planos, módulos ou limites de uso que façam sentido para quem cresce.
3. **Acompanhe sinais de saúde da conta.** Uso, engajamento e suporte avisam o risco antes do pedido de cancelamento.
4. **Dê dono para a expansão.** Alguém precisa ser responsável por ela, seja CS, vendas ou os dois.

## O que ler e fazer a seguir?

Para continuar: veja [como montar um health score](/blog/customer-health-score-prever-churn), [como calcular o CAC payback](/blog/cac-payback-period-metrica-startups) e [os 6 modelos da Revenue Architecture](/blog/6-modelos-revops-revenue-architecture-pratica). Se preferir um material para aplicar, baixe o [Playbook de Handoff Vendas e Customer Success](/materiais/playbook-handoff-vendas-cs) ou veja todos os [materiais gratuitos](/materiais).

[[material:playbook-handoff-vendas-cs]]

A RevHackers também publica vídeos no canal [RevHackers TV](https://www.youtube.com/@RevHackersTV).

Para olhar a sua operação, conheça o [diagnóstico de 30 minutos](/diagnostico) ou a [metodologia da RevHackers](/metodologia).

## Perguntas frequentes

### NRR e NDR são a mesma coisa?

Na prática, muitas empresas usam como sinônimos. Segundo a Stripe, NRR é o termo mais amplo e comum, e NDR é mais usado na linguagem de investidores.

### NRR de 100% é bom ou ruim?

Significa que a receita dos clientes atuais ficou estável: o que entrou de expansão cobriu o que saiu. Não é ruim, mas o crescimento depende inteiramente de clientes novos.

### Com que frequência devo medir?

Mensalmente para acompanhar a tendência e anualmente para comparar com benchmarks e apresentar a investidores.

## Fontes

- Stripe, [Net revenue retention (NRR): What it is and why it matters for SaaS businesses](https://stripe.com/resources/more/net-revenue-retention)
