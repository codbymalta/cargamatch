# Definição do MVP — CargaMatch

| Campo | Definição |
| --- | --- |
| Status | Escopo aprovado pela equipe |
| Revisão | 23/10/2026 |
| Referência | Branch `main` integrada |

Este documento delimita o produto que será apresentado no Projeto Integrador. Ele deve ser lido junto ao [guia de testes](GUIA_TESTES_MVP.md) e não representa uma promessa de SLA, operação comercial ou certificação formal.

## 1. Objetivo

Validar um fluxo digital básico entre despachantes e motoristas: publicar um frete, receber candidaturas, selecionar um motorista e confirmar, recusar ou finalizar a atribuição. O MVP registra a conclusão informada pelo motorista, mas não acompanha a execução física por rastreamento, geolocalização ou aprovação operacional.

## 2. Perfis e funcionalidades

### Motorista

- Cadastra perfil, CNH, cidade-base e veículo.
- Entra e sai da própria sessão.
- Consulta fretes abertos e filtra por origem e destino.
- Demonstra interesse uma única vez em cada frete.
- Acompanha candidaturas e atribuições.
- Confirma ou recusa uma atribuição recebida.

### Despachante

- Cadastra empresa e entra e sai da própria sessão.
- Publica fretes com rota, carga, contêiner, peso, remuneração e prazo.
- Edita somente fretes próprios `ABERTO` que ainda não receberam candidaturas.
- Consulta os próprios fretes e seus candidatos.
- Vê nome, cidade, tipo de caminhão e capacidade dos candidatos.
- Seleciona um candidato elegível e acompanha o status da frota.

## 3. Regras de negócio aprovadas

### 3.1 Cadastro e acesso

- A CNH possui 11 dígitos e é única no banco. O MVP não consulta bases externas nem valida dígitos verificadores.
- Dados de motorista e despachante são validados antes da persistência; campos identificadores já cadastrados são recusados.
- Senhas são armazenadas com hash. A sessão é mantida em cookie `HttpOnly`; token e senha não são expostos em JSON, `localStorage` ou `sessionStorage`.
- Recursos de cada papel exigem autenticação e autorização na API.

### 3.2 Fretes

- Um frete começa em `ABERTO`.
- O prazo deve ser uma data válida de calendário e estritamente futura.
- A remuneração é informada em BRL com, no máximo, duas casas decimais e é persistida como valor decimal.
- Peso do frete é armazenado em quilogramas.

### 3.3 Candidatura e seleção

- Há no máximo uma candidatura para o par frete/motorista. Após recusar uma atribuição, o motorista não pode se candidatar novamente ao mesmo frete.
- Somente o despachante proprietário do frete consulta candidatos e seleciona quem está com candidatura `PENDENTE`.
- A tela de candidatos mostra apenas nome, cidade, tipo de caminhão e capacidade; CNH, RENAVAM, senha e placa não são expostos nesse fluxo.
- A capacidade é escolhida em toneladas na interface, mas enviada, armazenada e comparada em quilogramas. A seleção exige `capacidadeEmKg >= pesoEmKg`.
- Compatibilidade automática por contêiner, avaliação ou histórico de entregas não integra o MVP.

### 3.4 Estados e atribuição

| Entidade | Estado | Significado |
| --- | --- | --- |
| Frete | `ABERTO` | Disponível para candidaturas ou para nova seleção após uma recusa. |
| Frete | `SELECIONADO` | Um motorista foi escolhido e ainda deve responder. |
| Frete | `EM_ANDAMENTO` | O motorista confirmou a atribuição e está executando a entrega. |
| Frete | `FINALIZADO` | O motorista informou a conclusão da entrega e voltou a ficar disponível. |
| Candidatura | `PENDENTE` | Interesse registrado e ainda elegível à seleção. |
| Candidatura | `ACEITO` | Candidato selecionado pelo despachante. |
| Candidatura | `RECUSADO` | Atribuição recusada pelo motorista; o registro permanece para acompanhamento. |
| Candidatura | `CANCELADO` | Candidatura removida automaticamente após o motorista confirmar outro frete. |

Transições suportadas:

```text
ABERTO -> SELECIONADO -> EM_ANDAMENTO -> FINALIZADO  (motorista confirma e conclui)
ABERTO -> SELECIONADO -> ABERTO   (motorista recusa)
```

Enquanto houver um frete `SELECIONADO` ou `EM_ANDAMENTO`, o motorista não pode se candidatar ou ser selecionado para outro. A confirmação cancela suas demais candidaturas `PENDENTE`; a recusa preserva essas candidaturas. Somente `FINALIZADO` libera o motorista novamente.

## 4. Critérios de aceite

| ID | Critério | Resultado esperado |
| --- | --- | --- |
| MVP-AC-01 | Cadastro | Dados válidos criam a conta; campos inválidos ou identificadores duplicados são recusados. Senha não aparece em respostas ou telas. |
| MVP-AC-02 | Sessão e perfil | Credenciais válidas direcionam para a área do perfil; credenciais inválidas, ausência de sessão e papel inadequado são recusados. |
| MVP-AC-03 | Publicação | Despachante publica frete com prazo futuro válido e remuneração BRL de até duas casas; o estado inicial é `ABERTO`. |
| MVP-AC-04 | Consulta | Motorista vê fretes `ABERTO` e filtros não alteram dados persistidos. |
| MVP-AC-05 | Interesse | Motorista cria uma candidatura por frete e seu estado persiste após recarga. |
| MVP-AC-06 | Privacidade | Apenas o proprietário do frete vê candidatos; dados sensíveis não são retornados nesse fluxo. |
| MVP-AC-07 | Seleção | Despachante seleciona candidato `PENDENTE` de frete próprio e aberto. A capacidade em kg deve suportar o peso em kg; motorista com frete `SELECIONADO` ou `EM_ANDAMENTO` é recusado. |
| MVP-AC-08 | Confirmação | Somente o motorista selecionado confirma. Frete passa para `EM_ANDAMENTO`, a candidatura permanece `ACEITO` e as demais candidaturas pendentes do motorista são `CANCELADO`. |
| MVP-AC-09 | Recusa | Somente o motorista selecionado recusa. Frete reabre, candidatura vira `RECUSADO` e outro pendente pode ser selecionado. |
| MVP-AC-10 | Finalização | Somente o motorista responsável finaliza um frete `EM_ANDAMENTO`. O frete passa para `FINALIZADO` e o motorista volta a ficar disponível. |
| MVP-AC-11 | Feedback e segurança | Ações mostram feedback compreensível; erros inesperados não expõem detalhes internos, senhas ou tokens. |
| MVP-AC-12 | Uso básico | Formulários possuem rótulos, foco visível e operação por teclado. Validar em 360 px e 1280 px. |

## 5. Fora do escopo

- Aprovação da finalização pelo despachante ou cancelamento de entrega após confirmação.
- Expiração automática, prazo de confirmação ou reabertura por temporizador.
- Exclusão de frete publicado e edição de frete que já recebeu candidatura ou mudou de status.
- Avaliações, nota média, histórico ou total de entregas concluídas.
- Compatibilidade automática por contêiner ou tipo de caminhão além da capacidade/peso.
- Notificações em tempo real, chat, rastreamento, pagamento e consulta documental externa.
- Garantia de disponibilidade 24/7 ou latência inferior a dois segundos.

## 6. Definição de pronto

O MVP está pronto para apresentação quando os critérios de aceite forem verificados na branch integrada, os workflows de CI estiverem aprovados e os fluxos críticos forem homologados em uma base descartável. Falhas de autenticação, autorização, persistência ou exposição de dados impedem a homologação.

## 7. Rastreabilidade de escopo

O documento de requisitos mais amplo menciona expiração, avaliações e disponibilidade operacional. Para este MVP, esses tópicos são evolução futura. A finalização manual pelo motorista e a edição restrita de frete fazem parte do escopo definido neste documento. Caso diagramas exibam funcionalidades fora da seção 5, devem ser identificados como futuras ou atualizados antes da apresentação.
