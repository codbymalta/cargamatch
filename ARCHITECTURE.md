# Arquitetura do CargaMatch

## Visão geral

O CargaMatch é um monorepo com uma aplicação web e uma API REST. O frontend comunica-se com o backend por HTTP e o backend persiste dados no MySQL via Prisma.

```text
Navegador (Next.js) ── HTTP com cookies ──> API (Express) ── Prisma ──> MySQL
```

## Diretórios

- `app/`: interface Next.js, páginas, componentes, serviços HTTP e testes Jest.
- `api/`: rotas Express, controladores, serviços, validações, middlewares e schema Prisma.
- `docs/`: guias de desenvolvimento e homologação.
- `shared/`: reservado a tipos ou contratos que venham a ser compartilhados entre as aplicações.

## Frontend

O frontend usa Next.js com App Router e TypeScript. As funcionalidades são organizadas por domínio em `src/features`, enquanto componentes reutilizáveis ficam em `src/components`.

Rotas principais:

- públicas: `/`, `/login` e `/register`;
- motorista: `/motorista/fretes` e `/motorista/trabalhos`;
- despachante: `/despachante/fretes` e `/despachante/frota`.

As telas protegidas consultam a sessão ativa antes de carregar dados do perfil.

## Backend

A API Express disponibiliza os recursos `auth`, `drivers`, `dispatchers`, `freights` e `interests`. As regras de domínio ficam em serviços; controladores tratam HTTP; Zod valida entradas; middlewares aplicam autenticação, perfil, rate limit e respostas de erro.

O Prisma modela `Driver`, `Dispatcher`, `Freight` e `Interest`. Um frete pertence a um despachante e pode ser associado a um motorista. A candidatura é única por par frete/motorista.

## Segurança

- Senhas são armazenadas com hash bcrypt.
- A sessão é mantida em cookie `HttpOnly`, com `SameSite=Lax` e `Secure` em produção.
- A API não devolve token no JSON de login.
- Helmet aplica cabeçalhos de segurança; CORS aceita a origem configurada em `FRONTEND_URL` e permite credenciais.
- Endpoints sensíveis possuem limitação de requisições e rotas protegidas verificam autenticação e papel.

## Ambientes

As variáveis privadas ficam em `api/.env`. No frontend, somente a URL pública da API deve existir em `app/.env.local` como `NEXT_PUBLIC_API_URL`. Nenhum segredo deve ser exposto por variáveis `NEXT_PUBLIC_*`.
