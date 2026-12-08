# CargaMatch

[![Continuous Integration](https://github.com/codbymalta/cargamatch/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/codbymalta/cargamatch/actions/workflows/ci.yml)

O CargaMatch é um MVP de plataforma logística para aproximar **despachantes** e **motoristas**. Despachantes publicam fretes, motoristas se candidatam e ambas as partes acompanham a atribuição até sua confirmação ou recusa.

> Status: MVP para desenvolvimento e homologação local. Antes de expor a aplicação publicamente, revise as dependências, as variáveis de produção e a configuração de HTTPS.

## Visão geral do projeto

Desenvolvido como projeto integrador do curso Técnico em Desenvolvimento de Sistemas do Senac RS, o CargaMatch propõe centralizar a publicação de fretes, as candidaturas de motoristas e o acompanhamento das atribuições em uma plataforma web.

- **Objetivo:** facilitar a conexão entre despachantes e motoristas de frete.
- **Solução:** aplicação full-stack com perfis distintos, autenticação e acompanhamento do fluxo de fretes.
- **Stack principal:** Next.js, React, TypeScript, Node.js, Express, Prisma ORM e MySQL.
- **Qualidade:** testes automatizados no frontend e backend, documentação técnica e roteiro de homologação.

## Funcionalidades do MVP

### Motorista

- Criar conta com validação de dados de motorista e veículo.
- Fazer login e encerrar a própria sessão.
- Consultar fretes abertos.
- Solicitar atribuição para um frete.
- Acompanhar trabalhos atribuídos.
- Confirmar ou recusar uma atribuição.
- Finalizar uma entrega em andamento para voltar a ficar disponível.

### Despachante

- Criar conta empresarial com validação de dados cadastrais.
- Fazer login e encerrar a própria sessão.
- Publicar fretes com rota, carga, contêiner, peso, remuneração e prazo.
- Consultar fretes próprios e candidatos.
- Selecionar um motorista candidato.
- Acompanhar a frota e os status de atribuição.

## Tecnologias

| Camada         | Tecnologias                                                                 |
| -------------- | --------------------------------------------------------------------------- |
| Frontend       | Next.js 16, React, TypeScript, styled-components, Jest e Testing Library    |
| Backend        | Express, TypeScript, Prisma ORM 7, adaptador MariaDB, Zod, bcrypt e jsonwebtoken |
| Banco de dados | MySQL                                                                       |
| Segurança      | Helmet, CORS com origem explícita, rate limit e cookie de sessão `HttpOnly` |

## Estrutura do repositório

| Diretório | Responsabilidade                                                               |
| --------- | ------------------------------------------------------------------------------ |
| `app/`    | Aplicação web Next.js, componentes, páginas, serviços HTTP e testes unitários. |
| `api/`    | API REST, regras de negócio, validações, middlewares e schema Prisma.          |
| `docs/`   | Documentação técnica e roteiro de homologação do MVP.                          |
| `shared/` | Espaço reservado para contratos ou tipos compartilhados.                       |

## Arquitetura do sistema

O monorepo separa a interface web, a API REST e a persistência de dados. O diagrama representa a comunicação lógica entre as camadas, independentemente do ambiente de hospedagem.

```mermaid
flowchart TD
    U[Motorista / Despachante] --> F[Frontend - Next.js / React]
    F -->|HTTP com cookies| A[API REST - Express / TypeScript]
    subgraph Backend
        A --> M[Middlewares - autenticação e autorização]
        M --> C[Controladores]
        C --> S[Serviços e regras de negócio]
        S --> P[Prisma ORM]
    end
    P --> D[(MySQL)]
```

Consulte também [ARCHITECTURE.md](ARCHITECTURE.md) para uma visão da comunicação entre as camadas.

## Modelo de dados (DER)

O diagrama abaixo resume o schema Prisma. Os atributos apresentados são uma seleção dos campos de negócio e das chaves.

```mermaid
erDiagram
    DISPATCHER ||--o{ FREIGHT : publica
    DRIVER o|--o{ FREIGHT : recebe
    FREIGHT ||--o{ INTEREST : possui
    DRIVER ||--o{ INTEREST : registra

    DISPATCHER {
        Int id PK
        String companyName
        String cnpj UK
        String email UK
    }
    DRIVER {
        Int id PK
        String name
        String cnh UK
        String email UK
        String plate UK
        String renavam UK
        Int capacity
        Boolean pendingSelection
    }
    FREIGHT {
        Int id PK
        Int dispatcherId FK
        Int driverId FK "opcional"
        String origin
        String destination
        Int weight
        Decimal value
        DateTime deadline
        FreightStatus status
    }
    INTEREST {
        Int id PK
        Int freightId FK
        Int driverId FK
        InterestStatus status
    }
```

A entidade `Interest` possui uma restrição de unicidade composta por `freightId` e `driverId`, impedindo candidaturas duplicadas. Cada frete pertence a um despachante e pode ter um motorista atribuído; um motorista pode estar associado a vários fretes ao longo do tempo.

Consulte o [schema Prisma](api/prisma/schema.prisma) para a definição completa.

## Preparação da máquina

Para executar o projeto pela primeira vez, instale os itens abaixo antes de clonar o repositório:

1. [Node.js LTS](https://nodejs.org/en/download), que já inclui o npm. Use a versão LTS e mantenha a opção de adicionar o Node ao `PATH` durante a instalação no Windows.
2. [Git](https://git-scm.com/downloads).
3. [MySQL Community Server](https://dev.mysql.com/downloads/mysql/) 8 ou compatível. No Windows, o [MySQL Installer](https://dev.mysql.com/downloads/installer/) simplifica a instalação do servidor e do MySQL Workbench. Em macOS e Linux, siga o [guia oficial de instalação do MySQL](https://dev.mysql.com/doc/refman/en/installing.html) para sua distribuição.

Durante a instalação do MySQL, anote a senha do usuário administrador, mantenha a porta padrão `3306` ou registre a porta escolhida e confirme que o serviço MySQL está em execução. No Windows, a instalação padrão configura o MySQL como um serviço do sistema.

Abra um terminal novo depois das instalações e confirme:

```bash
node --version
npm --version
git --version
mysql --version
```

## Configuração local

### 1. Clone o repositório

```bash
git clone https://github.com/codbymalta/cargamatch.git
cd cargamatch
```

### 2. Crie o banco de dados

Entre no cliente MySQL com a conta administradora configurada durante a instalação:

```bash
mysql -u root -p
```

Informe a senha solicitada e crie uma base exclusiva para desenvolvimento ou homologação:

```sql
CREATE DATABASE cargamatch
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Use um usuário MySQL com acesso apenas à base de desenvolvimento. Não utilize credenciais de produção localmente nem versiona arquivos `.env`.

Crie também um usuário local com acesso apenas a essa base, substituindo a senha de exemplo por uma senha local forte:

```sql
CREATE USER 'cargamatch'@'localhost' IDENTIFIED BY 'SENHA_LOCAL_FORTE';
GRANT ALL PRIVILEGES ON cargamatch.* TO 'cargamatch'@'localhost';
FLUSH PRIVILEGES;
```

Caso a senha tenha caracteres reservados em URL, codifique-os antes de usá-la em `DATABASE_URL`.

### 3. Configure e execute o backend

Copie o exemplo de ambiente e ajuste os valores locais:

```bash
copy api\.env.example api\.env
```

No macOS/Linux, use `cp api/.env.example api/.env`.

Exemplo de `api/.env`:

```env
DATABASE_URL="mysql://cargamatch:SENHA_LOCAL_FORTE@localhost:3306/cargamatch"
PORT=3333
JWT_SECRET="gere-um-segredo-longo-e-aleatorio"
FRONTEND_URL="http://localhost:3000"
TRUST_PROXY=""
SESSION_COOKIE_SAME_SITE="lax"
```

Gere um segredo local, por exemplo:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Instale dependências, gere o cliente Prisma, aplique migrações e inicie a API:

```bash
cd api
npm install
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Valide a API em `http://localhost:3333/health`. A resposta esperada contém `"status":"OK"`.

#### Prisma ORM 7

O backend utiliza o Prisma ORM 7 com o adaptador oficial para MySQL/MariaDB. A URL de conexão é lida por `api/prisma.config.ts`, enquanto o client é gerado em `api/src/generated/prisma` e não é versionado.

Execute `npm run prisma:generate` depois de instalar dependências ou modificar `api/prisma/schema.prisma`. Em um deploy, a etapa de build deve instalar as dependências de desenvolvimento, gerar o client e compilar a API antes de reduzir a imagem para as dependências de produção.

Em produção, aplique migrations existentes sem criar novas migrations com:

```bash
npm run prisma:migrate:deploy
```

Nunca execute `prisma migrate dev` ou `npm run seed` em produção. O seed é destinado somente a dados de demonstração.

#### Proxy e cookies de sessão

Em hospedagens atrás de proxy reverso, configure `TRUST_PROXY="1"` para preservar a identificação de IP usada pelo rate limit. Se frontend e API estiverem em domínios distintos, ambos devem usar HTTPS e a API deve usar `SESSION_COOKIE_SAME_SITE="none"`; para o mesmo site, mantenha `"lax"`. Em todos os casos, `FRONTEND_URL` deve corresponder exatamente à origem publicada do frontend.

#### Massa de teste opcional

Para inserir dados locais de demonstração:

```bash
npm run seed
```

> Atenção: o seed limpa os registros das tabelas de interesse, frete, motorista e despachante antes de inserir a massa de teste. Execute-o somente em uma base descartável de desenvolvimento/homologação.

As contas criadas pelo seed são exclusivamente locais:

| Perfil      | E-mail                  | Senha    |
| ----------- | ----------------------- | -------- |
| Motorista   | `motorista@teste.com`   | `123456` |
| Despachante | `despachante@teste.com` | `123456` |

Nunca use essas credenciais, banco ou `JWT_SECRET` de exemplo em produção.

### 4. Configure e execute o frontend

Crie `app/.env.local` a partir de `app/.env.example`:

```bash
copy app\.env.example app\.env.local
```

No macOS/Linux, use `cp app/.env.example app/.env.local`.

O conteúdo esperado é:

```env
NEXT_PUBLIC_API_URL=http://localhost:3333
```

Em outro terminal:

```bash
cd app
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Rotas principais

| Perfil          | Rotas                                                                                                  |
| --------------- | ------------------------------------------------------------------------------------------------------ |
| Públicas        | `/`, `/login`, `/register`                                                                             |
| Motorista       | `/motorista/fretes`, `/motorista/trabalhos`                                                            |
| Despachante     | `/despachante/fretes`, `/despachante/frota`                                                            |
| Compatibilidade | `/freights` e `/jobs` mantêm aliases das telas do motorista; `/terminal` redireciona para `/despachante/fretes` e `/FleetStatus` para `/despachante/frota`. |

## Qualidade e validação

Execute os comandos antes de abrir uma pull request:

```bash
# frontend
cd app
npm test
npm run test:coverage
npm run lint
npm run build

# backend
cd ../api
npm test
npm run test:coverage
npm run build
```

O frontend possui testes unitários com Jest e Testing Library; seu comando `npm run test:coverage` exige no mínimo 80% global de linhas, instruções e funções. O backend possui testes de integração com Vitest e Supertest para saúde, sessão, logout, validação de requisições e autorização por perfil, com a mesma exigência de cobertura. O roteiro manual complementa a validação dos fluxos com banco de dados.

Para validar o MVP funcionalmente, siga [docs/GUIA_TESTES_MVP.md](docs/GUIA_TESTES_MVP.md). O guia inclui massa de teste, cenários por perfil, validações de autorização, responsividade e critérios de aprovação.

Consulte também [docs/DEFINICAO_MVP.md](docs/DEFINICAO_MVP.md) para o escopo e os critérios de aceite aprovados, e [docs/GUIA_DEPLOY.md](docs/GUIA_DEPLOY.md) para a publicação acadêmica do monorepo.

## Segurança e boas práticas

- Senhas são armazenadas com hash bcrypt.
- A sessão é enviada em cookie `HttpOnly`; nenhum token deve ser armazenado no `localStorage`, `sessionStorage` ou devolvido pelo JSON de login.
- Em produção, use HTTPS, `NODE_ENV=production`, `FRONTEND_URL` obrigatório e explícito, origens CORS restritas e um `JWT_SECRET` exclusivo e rotacionável.
- `NEXT_PUBLIC_*` é exposto ao navegador. Nunca coloque senhas, tokens ou URLs privadas nessas variáveis.
- Não versione `.env`, `node_modules`, `coverage`, `.next` ou `dist`.
- Revise dependências periodicamente com `npm audit --omit=dev`; atualizações maiores devem ser testadas em branch própria.

## Solução de problemas

| Sintoma                              | Verificação sugerida                                                                                              |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| API não inicia                       | Confirme `DATABASE_URL` e `JWT_SECRET` em `api/.env`, além do MySQL em execução.                                  |
| Falha nas migrations                 | Confirme que o banco existe, que o usuário tem permissões e execute `npm run prisma:generate` antes da migration. |
| Frontend informa API não configurada | Confirme `NEXT_PUBLIC_API_URL` em `app/.env.local` e reinicie `npm run dev`.                                      |
| Login não mantém sessão              | Verifique se frontend e API usam as origens configuradas e se cookies não estão bloqueados pelo navegador.        |
| Porta ocupada                        | Altere `PORT` da API e atualize `NEXT_PUBLIC_API_URL` para a mesma porta.                                         |
| Dependências inconsistentes          | Remova apenas o `node_modules` do projeto afetado, execute `npm install` e repita a validação.                    |

## Contribuição e fluxo Git

1. Atualize sua `main` local antes de iniciar uma tarefa.
2. Crie uma branch pelo tipo de trabalho: `feat/`, `fix/`, `docs/`, `test/` ou `chore/`.
3. Faça alterações pequenas e coesas; valide os comandos aplicáveis.
4. Use commits descritivos, por exemplo `feat(freights): permitir candidatura do motorista`.
5. Abra PR da sua branch para `homolog`.
6. Após revisão e homologação, integre `homolog` à `main`.

Reporte defeitos incluindo passos de reprodução, resultado atual, resultado esperado, ambiente e evidência. Não inclua senhas, cookies, tokens ou dados pessoais reais em issues, logs ou capturas de tela.

## Equipe

- Anderson (líder)
- Bernardo
- Ryan

## Licença

Uso acadêmico no contexto do projeto integrador CargaMatch. Para qualquer outro uso, consulte a equipe responsável.
