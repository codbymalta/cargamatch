# Guia de testes do MVP — CargaMatch

Este roteiro orienta a homologação manual do MVP do CargaMatch. Execute os casos na ordem indicada e registre, para cada falha, o identificador do caso, evidência (captura de tela ou resposta HTTP), ambiente e passos para reprodução.

## 1. Objetivo e critério de aprovação

O MVP está aprovado quando todos os casos **críticos** passam, não há falha que exponha dados de autenticação ou permita acesso fora do perfil do usuário, e os fluxos principais de motorista e despachante terminam com a mensagem esperada.

Fluxos críticos:

- cadastro e autenticação;
- publicação de frete;
- candidatura do motorista;
- seleção, confirmação, recusa ou finalização da atribuição;
- consulta da frota pelo despachante;
- encerramento de sessão e bloqueio de rotas protegidas.

## 2. Pré-requisitos

1. Use uma base MySQL exclusiva para homologação e configure `api/.env` com `DATABASE_URL`, `JWT_SECRET`, `FRONTEND_URL` e `PORT`.
2. No diretório `api`, execute:

   ```bash
   npm install
   npm run prisma:generate
   npm run prisma:migrate
   npm run seed
   npm run dev
   ```

3. Em outro terminal, no diretório `app`, execute:

   ```bash
   npm install
   npm run dev
   ```

4. Confirme a disponibilidade da API em `http://localhost:3333/health` e abra `http://localhost:3000`.
5. Faça os testes em janela anônima ou limpe os cookies entre cenários independentes. Use dois navegadores ou perfis para manter uma sessão de motorista e outra de despachante simultaneamente.

> Não utilize dados pessoais reais. Crie contas de teste com e-mails únicos, por exemplo `motorista.mvp+data@teste.com` e `empresa.mvp+data@teste.com`.

## 3. Massa de teste recomendada

| Item | Valor de exemplo |
| --- | --- |
| Motorista | Nome válido, CNH válida, placa `ABC1D23`, RENAVAM válido e capacidade compatível |
| Despachante | Empresa, CNPJ válido, telefone e e-mail único |
| Frete | Rio Grande/RS → Porto Alegre/RS, carga geral, contêiner de 40 pés, 1 unidade, 20.000 kg, remuneração positiva e prazo futuro |
| Dados inválidos | CNPJ/CNH/placa/RENAVAM em formato incorreto, e-mail repetido, peso/remuneração inválidos e prazo passado |

## 4. Roteiro funcional

### A. Navegação pública

| ID | Passos | Resultado esperado | Prioridade |
| --- | --- | --- | --- |
| PUB-01 | Abra a página inicial e acione os CTAs de login e cadastro. | Cada ação encaminha para a rota correta; layout permanece utilizável em desktop e celular. | Média |
| PUB-02 | Na tela de login, acione o link para criação de conta. | A rota `/register` é aberta. | Alta |
| PUB-03 | Na criação de conta, verifique a ação de retorno para login. | A rota `/login` é aberta. | Média |

### B. Cadastro

| ID | Passos | Resultado esperado | Prioridade |
| --- | --- | --- | --- |
| CAD-01 | Cadastre um motorista com todos os campos válidos. | Conta criada, toast de sucesso exibido e redirecionamento ao login. | Crítica |
| CAD-02 | Cadastre um despachante com todos os campos válidos. | Conta criada, toast de sucesso exibido e redirecionamento ao login. | Crítica |
| CAD-03 | Tente cadastrar e-mail, CNPJ, placa ou RENAVAM já utilizados. | Cadastro é rejeitado com mensagem compreensível; nenhum registro duplicado é criado. | Alta |
| CAD-04 | Informe formatos inválidos para CNH, CNPJ, placa, RENAVAM, e-mail e telefone. | Máscaras e/ou mensagens indicam o formato esperado; envio inválido não ocorre. | Alta |
| CAD-05 | Informe dados obrigatórios vazios, capacidade inválida ou senha curta. | Formulário não cria conta e comunica o campo que precisa ser corrigido. | Alta |

### C. Login e sessão

| ID | Passos | Resultado esperado | Prioridade |
| --- | --- | --- | --- |
| AUT-01 | Faça login como motorista com credenciais válidas. | Toast de sucesso e redirecionamento para `/motorista/fretes`. | Crítica |
| AUT-02 | Faça login como despachante com credenciais válidas. | Toast de sucesso e redirecionamento para `/despachante/fretes`. | Crítica |
| AUT-03 | Use senha, e-mail ou papel incorreto. | Acesso negado, mensagem sem revelar informação sensível e nenhuma rota protegida aberta. | Crítica |
| AUT-04 | Atualize a página após login. | Sessão permanece válida enquanto o cookie existir. | Alta |
| AUT-05 | Acione sair e tente voltar pelo histórico ou abrir uma rota protegida diretamente. | Retorno ao login; rota protegida não exibe dados. | Crítica |

### D. Motorista: painel de fretes e candidaturas

| ID | Passos | Resultado esperado | Prioridade |
| --- | --- | --- | --- |
| MOT-01 | Autentique como motorista e abra `/motorista/fretes`. | Lista exibe fretes abertos, com rota, prazo, remuneração, status e empresa quando disponível. | Crítica |
| MOT-02 | Solicite atribuição em um frete aberto. | Toast confirma a solicitação; a ação não permite candidatura duplicada. | Crítica |
| MOT-03 | Atualize a lista após solicitar interesse. | O frete permanece identificado como solicitado e não reaparece como nova candidatura disponível. | Alta |
| MOT-04 | Abra `/motorista/trabalhos` após o despachante selecionar o motorista. | A atribuição aparece com dados de carga, rota, prazo, remuneração e estado pendente. | Crítica |
| MOT-05 | Confirme uma atribuição. | Toast de sucesso; frete passa para `EM_ANDAMENTO`, as demais candidaturas pendentes são canceladas e a tela oferece apenas a finalização. | Crítica |
| MOT-06 | Em uma nova atribuição, recuse o trabalho. | Toast de sucesso; estado é atualizado sem fechar incorretamente o frete de outro motorista. | Alta |
| MOT-07 | Finalize uma entrega em andamento. | Toast de sucesso; frete passa para `FINALIZADO`, sai de trabalhos ativos e o motorista pode voltar a candidatar-se. | Crítica |
| MOT-08 | Com frete `SELECIONADO` ou `EM_ANDAMENTO`, tente candidatar-se ou ser selecionado em outro frete. | API recusa a ação sem criar atribuição concorrente. | Crítica |
| MOT-09 | Simule API indisponível ou lista vazia. | Página mostra estado de erro/vazio utilizável, sem travar o layout. | Média |

### E. Despachante: despacho e frota

| ID | Passos | Resultado esperado | Prioridade |
| --- | --- | --- | --- |
| DES-01 | Autentique como despachante e abra `/despachante/fretes`. | Terminal de despacho é carregado; navegação para frota e logout estão disponíveis. | Crítica |
| DES-02 | Preencha todos os campos válidos e transmita um frete. | Barra de integridade acompanha os campos; toast confirma publicação; frete fica aberto. | Crítica |
| DES-03 | Envie o formulário com campos vazios, valores negativos, prazo passado ou texto inválido. | Envio bloqueado e mensagens claras apontam as correções. | Alta |
| DES-04 | Consulte o frete criado e suas candidaturas. | São exibidos somente fretes do despachante autenticado e candidatos correspondentes. | Crítica |
| DES-05 | Selecione um motorista candidato para o frete. | A atribuição é criada; motorista passa a visualizar o trabalho pendente. | Crítica |
| DES-06 | Abra `/despachante/frota`. | Frotas/atribuições aparecem com status, motorista, rota e ações previstas pela tela. | Alta |
| DES-07 | Tente abrir fretes ou frota de outro despachante por URL, alteração de ID ou nova aba. | Dados de terceiros não são expostos nem alterados. | Crítica |

## 5. Segurança e integração HTTP

Execute estes testes pelo navegador (DevTools > Rede) ou por Thunder Client. Nunca registre senha ou token em capturas compartilhadas.

| ID | Verificação | Resultado esperado | Prioridade |
| --- | --- | --- | --- |
| SEG-01 | Após login, inspecione a resposta. | Cookie `cargamatch_session` é enviado com `HttpOnly` e `SameSite=Lax`; a resposta JSON não contém token. | Crítica |
| SEG-02 | Inspecione a requisição de login. | A senha aparece apenas no corpo da requisição HTTPS/local de teste; nunca em URL, console, toast ou armazenamento do navegador. | Crítica |
| SEG-03 | Faça `GET /auth/session` sem cookie. | Resposta de não autorizado. | Crítica |
| SEG-04 | Com sessão de motorista, acesse endpoints de despachante; repita o inverso. | Resposta de acesso negado; nenhuma alteração é persistida. | Crítica |
| SEG-05 | Envie IDs não numéricos, inexistentes ou de recursos de outro usuário em operações de frete/interesse. | API responde erro controlado (4xx), sem erro interno ou vazamento de dados. | Alta |
| SEG-06 | Faça logout e repita `GET /auth/session`. | Cookie é removido/inutilizado e a sessão é negada. | Crítica |

## 6. Responsividade e acessibilidade básica

Teste ao menos 360 px, 768 px e 1440 px de largura.

- Não há rolagem horizontal indevida, elementos sobrepostos ou conteúdo oculto.
- Cabeçalho, navegação, conta ativa e logout continuam alcançáveis por toque; no celular, logout fica no canto superior direito.
- Formulários podem ser preenchidos por teclado, com foco visível e rótulos associados aos campos.
- Toasts são legíveis, não escondem permanentemente ações e comunicam sucesso/erro.
- Contraste, textos e botões permanecem compreensíveis no tema escuro.

## 7. Evidências e encerramento

Para cada caso crítico, registre **status**, **data**, **responsável** e **evidência**. Uma execução pode usar esta tabela:

| Caso | Status (aprovado/reprovado) | Responsável | Evidência/observação |
| --- | --- | --- | --- |
| AUT-01 |  |  |  |
| DES-02 |  |  |  |
| MOT-02 |  |  |  |
| MOT-05 |  |  |  |
| MOT-07 |  |  |  |
| SEG-01 |  |  |  |
| SEG-04 |  |  |  |

Registre defeitos com passos de reprodução, resultado obtido, resultado esperado, prioridade e evidência. Itens críticos reprovados bloqueiam a aprovação do MVP.
