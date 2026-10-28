# Definição do MVP — CargaMatch

Este documento define o escopo funcional do MVP, suas regras de negócio, critérios de aceite e exclusões. Use-o junto ao [Guia de testes do MVP](GUIA_TESTES_MVP.md) durante a homologação.

## 1. Objetivo

Validar o fluxo básico entre despachantes e motoristas: o despachante publica um frete, motoristas demonstram interesse, o despachante seleciona um candidato e o motorista confirma ou recusa a atribuição.

O MVP organiza a publicação e a seleção inicial. Não acompanha a execução física da entrega até sua conclusão.

## 2. Perfis e funcionalidades

**Motorista**

- Cadastrar conta e dados do veículo.
- Autenticar-se e consultar fretes abertos, com filtros de origem e destino.
- Demonstrar interesse uma vez por frete e acompanhar candidaturas e atribuições.
- Confirmar ou recusar uma atribuição recebida.

**Despachante**

- Cadastrar empresa e autenticar-se.
- Publicar fretes e consultar os próprios fretes e seus candidatos.
- Consultar nome, cidade, tipo de caminhão e capacidade dos candidatos.
- Selecionar um candidato elegível para um frete próprio.

## 3. Regras de negócio aprovadas

### 3.1 Contas, autenticação e autorização

- A CNH do motorista deve conter 11 dígitos e ser única. O MVP não consulta bases externas nem valida dígitos verificadores.
- Senhas são armazenadas com hash. A sessão usa cookie `HttpOnly`; senha e token não devem ser enviados no JSON nem armazenados no navegador.
- A API exige autenticação e papel autorizado nos recursos protegidos.
- O despachante só pode consultar e selecionar candidatos dos próprios fretes.

### 3.2 Fretes

- O frete contém origem, destino, tipo e quantidade de carga/contêineres, peso, remuneração e prazo de entrega.
- O prazo deve ser uma data de calendário válida no formato `AAAA-MM-DD` e estritamente futura. A interface permite escolher a partir de amanhã.
- A remuneração é expressa em reais (BRL), aceita no máximo duas casas decimais e é armazenada em tipo decimal.
- O peso do frete é expresso em quilogramas.
- Um frete publicado começa no estado `ABERTO`.

### 3.3 Candidatura, capacidade e seleção

- Um motorista pode registrar uma candidatura para um frete `ABERTO`. A combinação frete/motorista é única; após recusar uma atribuição, não pode candidatar-se novamente ao mesmo frete.
- A seleção é manual. Não há recomendação automática nem compatibilidade por tipo de contêiner.
- A capacidade é escolhida em toneladas na interface e armazenada, enviada e comparada em quilogramas pela API. A regra é `capacidadeEmKg >= pesoEmKg`.
- Na consulta de candidatos, o despachante vê somente nome, cidade, tipo de caminhão e capacidade. CNH, RENAVAM, senha e placa não fazem parte desses dados exibidos. Avaliações e histórico ou total de entregas ficam fora do MVP.
- O despachante pode selecionar candidato com interesse `PENDENTE` para um frete próprio `ABERTO`, desde que a capacidade seja suficiente e o motorista não tenha outro frete `SELECIONADO` ou `EM_ANDAMENTO`.

### 3.4 Estados e atribuição

| Entidade    | Estado        | Significado no MVP                                                                                              |
| ----------- | ------------- | --------------------------------------------------------------------------------------------------------------- |
| Frete       | `ABERTO`      | Publicado e disponível para candidaturas ou nova seleção após recusa                                            |
| Frete       | `SELECIONADO` | Motorista escolhido; aguarda confirmação ou recusa                                                              |
| Frete       | `EM_ANDAMENTO` | Atribuição confirmada pelo motorista; entrega em execução                                                       |
| Frete       | `FINALIZADO`   | Entrega concluída pelo motorista; motorista volta a ficar disponível                                            |
| Candidatura | `PENDENTE`    | Interesse registrado                                                                                            |
| Candidatura | `ACEITO`      | Candidato selecionado pelo despachante; no fluxo atual, aguarda resposta do motorista ou registra a confirmação |
| Candidatura | `RECUSADO`    | Atribuição recusada; a recusa é definitiva para aquele frete                                                    |
| Candidatura | `CANCELADO`   | Candidatura removida automaticamente porque o motorista confirmou outro frete                                  |

Transições do frete: `ABERTO → SELECIONADO → EM_ANDAMENTO → FINALIZADO` após confirmação e conclusão, ou `ABERTO → SELECIONADO → ABERTO` após recusa. `SELECIONADO` e `EM_ANDAMENTO` bloqueiam nova candidatura ou atribuição ao motorista. A confirmação cancela as demais candidaturas pendentes; a recusa mantém essas candidaturas.

## 4. Critérios de aceite

| ID        | Critério                   | Resultado esperado                                                                                                                                                                                                             |
| --------- | -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| MVP-AC-01 | Cadastro                   | Dados válidos criam a conta; dados ausentes, formatos inválidos e identificadores únicos duplicados são rejeitados. CNH tem 11 dígitos. Senha não aparece em respostas nem telas.                                              |
| MVP-AC-02 | Sessão e perfil            | Credenciais válidas abrem a área do perfil escolhido; credenciais inválidas são negadas; a API rejeita ausência de sessão ou papel inadequado em recursos protegidos.                                                          |
| MVP-AC-03 | Publicação                 | Despachante autenticado publica frete válido, com prazo futuro real e remuneração BRL de até duas casas decimais. O frete fica associado ao despachante e começa `ABERTO`.                                                     |
| MVP-AC-04 | Consulta                   | Motorista autenticado consulta fretes `ABERTO`; filtros de origem e destino restringem os resultados.                                                                                                                          |
| MVP-AC-05 | Interesse                  | Motorista candidata-se uma vez a um frete aberto; candidatura e estado persistem após recarregar. Uma recusa impede nova candidatura ao mesmo frete.                                                                           |
| MVP-AC-06 | Privacidade dos candidatos | Despachante consulta apenas candidatos dos próprios fretes; outro despachante ou papel não autorizado não acessa esses dados. A lista exibe nome, cidade, tipo de caminhão e capacidade, sem CNH, RENAVAM, senha ou placa.     |
| MVP-AC-07 | Seleção e unidades         | Despachante seleciona candidato `PENDENTE` para frete próprio `ABERTO`. Capacidade e peso são comparados em quilogramas (`capacidadeEmKg >= pesoEmKg`). Capacidade insuficiente ou outro frete `SELECIONADO`/`EM_ANDAMENTO` impede a seleção. |
| MVP-AC-08 | Confirmação                | Somente o motorista selecionado confirma. O frete passa a `EM_ANDAMENTO`, a candidatura permanece `ACEITO` e as demais candidaturas pendentes são canceladas. |
| MVP-AC-09 | Recusa                     | Somente o motorista selecionado recusa. O frete volta a `ABERTO`, a candidatura passa a `RECUSADO` e outro candidato pendente pode ser selecionado.                                                                            |
| MVP-AC-10 | Finalização                | Somente o motorista responsável finaliza um frete `EM_ANDAMENTO`. O frete passa a `FINALIZADO` e o motorista volta a ficar disponível. |
| MVP-AC-10 | Feedback                   | Sucesso, validação, sessão inválida e falha de serviço apresentam retorno compreensível, sem expor detalhes internos, credenciais ou tokens.                                                                                   |
| MVP-AC-11 | Uso básico                 | Cadastro, login, publicação, candidatura e seleção têm rótulos associados, controles operáveis por teclado e foco visível. Conferir em viewports de 360 px, 768 px e 1440 px, conforme o guia de testes.                       |

## 5. Fora do escopo

- Finalização ou cancelamento de entrega, solicitação e aprovação da finalização, e estado `FINALIZADO`.
- Prazo de confirmação, expiração automática e reabertura por temporizador.
- Edição ou exclusão de frete publicado.
- Avaliações, nota média, histórico e contagem de entregas concluídas.
- Compatibilidade automática por contêiner ou por outros atributos além da regra de capacidade/peso.
- Notificações em tempo real, chat, rastreamento do veículo e pagamentos.
- Validação de documentos em bases externas.
- Garantia de disponibilidade 24/7 ou latência inferior a dois segundos. Não há SLA; desempenho pode ser descrito apenas como esperado em condições normais de uso.

## 6. Definição de pronto

O MVP está pronto quando os critérios de aceite forem verificados na branch integrada, os workflows de CI passarem e os fluxos críticos forem homologados em uma base descartável. Falhas de autenticação/autorização, persistência ou exposição indevida de dados bloqueiam a homologação.

## 7. Rastreabilidade de escopo

Os requisitos iniciais são mais amplos que este MVP. Cadastro, autenticação, publicação, consulta, candidaturas, seleção e confirmação compõem o fluxo aprovado. “Histórico” significa acompanhar candidaturas e atribuições, não consultar entregas concluídas.

Requisitos e diagramas que incluam aprovação da finalização, expiração, avaliação, total de entregas ou recursos operacionais adicionais devem ser removidos do recorte do MVP ou identificados como evolução futura. O fluxo aprovado termina em `FINALIZADO`. Requisitos de resposta inferior a dois segundos e disponibilidade 24/7 não são compromissos do MVP.

## 8. Aderência observada no código

Esta seção registra uma leitura estática da branch atual. Ela não afirma que os testes, workflows de CI ou a homologação com banco foram executados nesta revisão.

- O código contém o fluxo principal de cadastro, autenticação, publicação, candidatura, consulta de candidatos, seleção, confirmação e recusa.
- O schema Prisma define CNH única e remuneração `Decimal(12,2)`; há migration correspondente no repositório. A aplicação dessa migration em todos os ambientes não foi verificada.
- As validações da API cobrem formato e unicidade da CNH, data real futura e limite de casas decimais. A interface inicia o prazo a partir do dia seguinte.
- O cadastro de capacidade apresenta toneladas, os valores são tratados como quilogramas e a seleção compara capacidade e peso nessa unidade.
- A consulta de candidatos usa uma projeção com os quatro dados aprovados. A rota de fretes próprios pode incluir a placa do motorista já atribuído; confirmar com a equipe se essa resposta também deve ocultá-la.
- A regra de bloqueio considera fretes `SELECIONADO` e `EM_ANDAMENTO`. A seleção usa atualizações condicionais dentro de transação para impedir que requisições concorrentes reservem o mesmo motorista ou frete.
- Falhas inesperadas de frete/candidatura não expõem detalhes internos. O login devolve erro genérico com status 401 para qualquer falha, inclusive uma possível falha interna, que pode parecer credencial inválida.
- Existem testes automatizados, mas os testes de API usam Prisma mockado e o CI não inicia MySQL. A homologação em base descartável prevista na definição de pronto continua necessária. O roteiro manual de cadastro deve incluir explicitamente a tentativa de CNH duplicada.

## 9. Referência de homologação

Use o [Guia de testes do MVP](GUIA_TESTES_MVP.md) para preparar dados, executar cenários e registrar resultados. A documentação define o que deve ser verificado; não substitui a execução da homologação.
