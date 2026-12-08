---
title: "LTV vs CAC: como calcular a razão e o que fazer com ela"
description: "LTV/CAC compara o valor que um cliente gera com o custo de conquistá-lo. Veja as fórmulas, a referência de 3,0x e os erros mais comuns no cálculo."
category: "Dados"
author: "giulliano-alves"
date: "2025-01-10"
updated: "2026-12-07"
---

**Em resumo**

- LTV (valor do cliente ao longo da vida) dividido pelo CAC (custo de aquisição) mostra se vale a pena o que você gasta para trazer clientes.
- Uma referência muito citada para software é algo perto de 3,0x. Abaixo de 1,0x o modelo é insustentável.
- O cálculo só vale se churn, receita e margem estiverem no mesmo período e se o CAC incluir todo o custo de vendas e marketing.

Este guia é para você se:

- vai apresentar unit economics para sócios ou investidores;
- quer saber se pode gastar mais para crescer;
- calculou a razão e não sabe se o número é bom ou se está enganando você.

## O que é LTV/CAC?

É a razão entre o valor que um cliente gera ao longo do relacionamento (LTV) e o que custou para adquiri-lo (CAC). A Wall Street Prep a descreve como o retorno de cada real gasto para conquistar o cliente. Para o modelo ser sustentável, o lucro vindo dos clientes precisa superar o custo de trazê-los.

A a16z usa o LTV como o lucro bruto de um cliente ao longo do tempo e o CAC como todo o gasto de vendas e marketing por cliente. Para eles, uma razão maior significa mais margem para reinvestir e, no fim, valuation maior.

![As fórmulas de LTV, CAC e LTV/CAC e as faixas de referência da Wall Street Prep](/images/blog/ltv-cac.svg)

## Como calcular LTV, CAC e a razão?

Segundo a Wall Street Prep:

- **LTV** = (receita média por conta × margem bruta) ÷ taxa de churn
- **CAC** = despesas de vendas e marketing ÷ número de clientes novos
- **LTV/CAC** = LTV ÷ CAC

O tempo de vida médio do cliente é 1 dividido pelo churn. Com churn anual de 5%, a vida média é de 20 anos, no exemplo da própria fonte. Use sempre o mesmo período: se o churn é anual, a receita também é anual.

**Exemplo hipotético:** receita média de R$ 12.000 por ano, margem bruta de 80% e churn anual de 20%. LTV = (12.000 × 0,8) ÷ 0,20 = R$ 48.000. Se o CAC for R$ 16.000, a razão é 3,0x.

## Qual é uma razão boa?

A Wall Street Prep apresenta estas leituras para software:

| Razão | Leitura |
|---|---|
| Perto de 3,0x | Alvo citado para a maioria das empresas de software: ritmo sustentável e razoavelmente lucrativo |
| Abaixo de 1,0x | Insustentável: a empresa tem dificuldade para monetizar o cliente novo |
| Acima de 5,0x | O valor por real é alto, mas no início pode ser sinal de que se investe pouco em crescimento |

São referências, não metas universais. A a16z lembra que o 3x costuma ser medido em um horizonte de cinco anos e que existem várias formas de calcular a razão.

## Quais erros distorcem o cálculo?

1. **Ignorar o churn.** Sem churn, o LTV tende ao infinito.
2. **Esquecer a margem bruta.** Usar a receita inteira esconde o custo de entregar o serviço.
3. **Misturar períodos.** Churn mensal com receita anual dá um LTV sem sentido.
4. **CAC incompleto.** O CAC é todo o gasto de vendas e marketing, não só o de anúncios.

Para saber em quanto tempo o CAC volta, veja também o [CAC payback](/blog/cac-payback-period-metrica-startups). Se a razão está ruim, as duas alavancas são aumentar o valor do cliente (preço, expansão, menos churn) ou reduzir o custo de aquisição.

## O que ler e fazer a seguir?

Para continuar: veja [como calcular o CAC payback](/blog/cac-payback-period-metrica-startups), [o NRR](/blog/net-revenue-retention-nrr-metrica-unicornios) e [o SaaS Magic Number](/blog/magic-number-saas-eficiencia-vendas). Se preferir um material para aplicar, baixe o [Plano de Ação 90 Dias](/materiais/guia-precificacao-saas-b2b) ou veja todos os [materiais gratuitos](/materiais).

[[material:guia-precificacao-saas-b2b]]

Quem usa um CRM para acompanhar clientes e pipeline pode ler [o que é um CRM](https://usefunnels.io/blog/o-que-e-crm-guia-definitivo-para-iniciantes/). A RevHackers também publica vídeos no canal [RevHackers TV](https://www.youtube.com/@RevHackersTV).

Para olhar a sua operação, conheça o [diagnóstico de 30 minutos](/diagnostico) ou a [metodologia da RevHackers](/metodologia).

## Perguntas frequentes

### LTV/CAC de 3 serve para qualquer empresa?

É uma referência citada para software, não uma regra. O ideal depende do estágio, da margem e do caixa disponível.

### Devo usar receita ou lucro bruto no LTV?

A a16z trata o LTV como lucro bruto, e a Wall Street Prep multiplica a receita pela margem bruta. Receita sem margem superestima o valor do cliente.

### Com que frequência recalcular?

Quando churn, preço ou custo de aquisição mudarem de forma relevante. Prefira dados por coorte quando houver histórico.

## Fontes

- Wall Street Prep, [LTV/CAC Ratio](https://www.wallstreetprep.com/knowledge/ltv-cac-ratio/)
- a16z, [Why Do Investors Care So Much About LTV:CAC?](https://a16z.com/why-do-investors-care-so-much-about-ltvcac/)
