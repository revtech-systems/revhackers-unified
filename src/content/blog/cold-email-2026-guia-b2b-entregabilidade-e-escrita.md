---
title: "Cold email B2B em 2026: entregabilidade, escrita e cadência"
description: "Cold email é o primeiro e-mail enviado a alguém sem contato prévio. Veja as regras de autenticação do Gmail, como escrever, quando fazer follow-up e o que medir."
category: "Vendas"
author: "giulliano-alves"
date: "2026-12-07"
updated: "2026-12-07"
---

Cold email é o e-mail enviado a uma pessoa com quem você ainda não tem relacionamento, com o objetivo de abrir uma conversa comercial. Para funcionar, ele precisa de duas coisas que não têm a ver com texto: um domínio autenticado, que chegue à caixa de entrada, e uma lista bem definida, que faça sentido para quem recebe. O texto vem depois.

**Em resumo**

- Segundo o Google, todos os remetentes devem configurar SPF ou DKIM, e quem envia e-mail em massa deve configurar SPF, DKIM e DMARC.
- O Google pede taxa de spam abaixo de 0,3% no Postmaster Tools e cancelamento de inscrição com um clique em mensagens de marketing.
- Lista errada e domínio sem autenticação derrubam qualquer texto bom. Comece pelo [ICP](/blog/icp-persona-b2b-framework-definir-quem-prospectar) e pela [qualidade dos dados](/blog/data-quality-outbound-emails-nao-chegam-resolver).
- Escreva curto, para uma pessoa, com um único pedido, e meça respostas positivas e reuniões, não aberturas.

Este guia é para você se:

- vai começar uma operação de prospecção por e-mail;
- seus e-mails não estão sendo respondidos e você não sabe se o problema é entrega ou texto;
- quer incluir o e-mail dentro de uma [cadência de prospecção](/blog/sequencias-prospeccao-templates-cadencias-convertem-segmento).

## O que é preciso configurar antes de enviar?

As diretrizes do Gmail para remetentes dizem:

| Quem envia | O que o Google pede |
|---|---|
| Todos os remetentes | Autenticação SPF ou DKIM no domínio de envio |
| Remetentes de e-mail em massa | SPF, DKIM e DMARC no domínio. A política do DMARC pode ser "none" |
| Todos | Taxa de spam no Postmaster Tools abaixo de 0,3% |
| Mensagens de marketing e de inscrição | Cancelamento de inscrição com um clique e link visível no corpo da mensagem |
| Envio direto | Domínio do cabeçalho "De:" alinhado ao domínio SPF ou DKIM |

O Google define o limite de e-mail em massa como mais de 5 mil mensagens por dia para contas pessoais do Gmail. Mesmo abaixo disso, recomenda configurar SPF, DKIM e DMARC. Se você usa um provedor de e-mail, confirme que ele autentica o seu domínio. Para chaves DKIM, o envio ao Gmail pessoal exige no mínimo 1.024 bits, e o Google recomenda 2.048 quando o provedor permite.

Na prática: use um domínio de envio autenticado, não falsifique o cabeçalho "De:" e acompanhe a taxa de spam.

## Como montar a lista?

O desempenho de um cold email depende mais da lista do que do texto. Defina quem é o público (cargo, porte, setor e o motivo para ele se importar agora), valide os endereços e remova duplicados. Para entender o tema de dados, leia [enriquecimento de leads com IA](/blog/data-enrichment-ia-enriquecer-leads-automaticamente-dados). Para focar, veja [prospecção por nicho](/blog/prospeccao-por-nicho-dominar-vertical-antes-expandir) e [ABM na prática](/blog/abm-na-pratica-escolher-contas-alvo).

## Como escrever um cold email?

Estas são recomendações de prática, não dados de pesquisa:

1. **Assunto curto e específico.** Evite parecer propaganda.
2. **Primeira frase sobre o destinatário.** Mostre por que você escreveu para ele, com um fato verificável sobre a empresa ou o cargo.
3. **Uma ideia só.** Qual problema você resolve e para quem.
4. **Um pedido claro.** Por exemplo, uma conversa curta, em vez de vários links.
5. **Sem exageros.** Não prometa resultado que não pode comprovar.
6. **Opção de sair.** Respeite quem pede para não receber mais mensagens.

## Quantos follow-ups e em que intervalo?

Não há número universal. Trabalhe com uma cadência pequena, de poucos toques, combinando e-mail com outros canais como [LinkedIn](/blog/linkedin-sales-navigator-guia-completo-prospeccao-b2b) e [ligação](/blog/cold-calling-2026-script-metodo-gera-reunioes). Teste um intervalo por vez e compare os resultados na mesma lista. Para modelos de sequência, veja [sequências de prospecção](/blog/sequencias-prospeccao-templates-cadencias-convertem-segmento).

## O que medir?

- **Entrega:** e-mails que chegaram, taxa de rejeição e taxa de spam no Postmaster Tools.
- **Respostas:** total e positivas. Taxa de abertura é menos confiável como indicador, porque depende de recursos de rastreamento.
- **Reuniões marcadas** e oportunidades criadas por lote.
- **Custo por reunião**, quando há investimento em ferramenta ou pessoas.

Para painéis, veja [relatórios de outbound](/blog/outbound-reporting-dashboards-kpis-sales-manager).

## Quais cuidados legais observar?

Cold email para pessoas físicas identificáveis envolve dados pessoais e a LGPD. Valide a base legal e a política de privacidade com o seu jurídico antes de escalar. Este guia não substitui orientação jurídica.

## O que ler e fazer a seguir?

Leia o guia de [prospecção de clientes B2B](/blog/cold-outreach-2026-guia-definitivo-prospeccao-gera-reunioes), a [stack de ferramentas de prospecção](/blog/ferramentas-prospeccao-stack-essencial-sdr-moderno-2026) e o [playbook de SDR](/blog/sdr-playbook-completo-contratacao-ramp-up-90-dias). Para aplicar, baixe o material de [prospecção de decisores](/materiais/contato-decisores).

[[material:contato-decisores]]

Mais vídeos no canal [RevHackers TV](https://www.youtube.com/@RevHackersTV).

Para olhar a sua operação, [agende o diagnóstico de 30 minutos](/diagnostico).

## Perguntas frequentes

### O que é cold email?

É o e-mail enviado a alguém sem relacionamento prévio, com o objetivo de iniciar uma conversa comercial.

### Preciso configurar SPF, DKIM e DMARC?

Segundo o Google, todos os remetentes devem configurar SPF ou DKIM, e quem envia em massa deve configurar SPF, DKIM e DMARC.

### Qual a taxa de spam aceitável?

O Google pede que a taxa registrada no Postmaster Tools fique abaixo de 0,3%.

### Cold email funciona em 2026?

Funciona quando a lista é bem definida, o domínio está autenticado e a mensagem é relevante. Sem isso, não há texto que compense.

### Quantos e-mails enviar por dia?

Depende do provedor e da reputação do domínio. Comece com volume baixo, acompanhe entrega e spam e aumente aos poucos.

## Fontes

- Google, [Diretrizes para remetentes de e-mails (Ajuda do Gmail)](https://support.google.com/mail/answer/81126?hl=pt-BR)
