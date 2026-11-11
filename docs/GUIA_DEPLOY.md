# Guia de deploy acadêmico — CargaMatch

Este guia descreve a infraestrutura usada na demonstração do MVP:

```text
Cloudflare Pages (frontend estático) -> Render (API Express) -> Aiven (MySQL)
```

> Nunca versione `.env`, URI de banco, certificado CA, senhas, tokens ou valor
> de `JWT_SECRET`. Se algum segredo aparecer em um commit, conversa, captura ou
> log compartilhado, faça a rotação no provedor correspondente.

## 1. Pré-requisitos

- `main` atualizada e GitHub Actions verde;
- contas com acesso ao repositório, Aiven, Render e Cloudflare;
- um serviço MySQL ativo no Aiven;
- um segredo JWT único, gerado por exemplo com:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 2. Banco MySQL no Aiven

1. Crie ou abra o serviço MySQL e espere o estado `Running`.
2. Em **Connection information**, copie a Service URI para uso exclusivo como
   `DATABASE_URL` da API.
3. Baixe o CA certificate (`ca.pem`). Ele é necessário porque a API valida TLS
   em produção.
4. Converta o arquivo para Base64 sem expor o conteúdo:

```powershell
$certificatePath = "$env:USERPROFILE\Downloads\ca.pem"
[Convert]::ToBase64String([IO.File]::ReadAllBytes($certificatePath)) | Set-Clipboard
```

O conteúdo da área de transferência será o valor de `DATABASE_SSL_CA_BASE64` no
Render. Não use `seed` nessa base: ele é destinado a ambientes descartáveis.

## 3. API no Render

Crie **New > Web Service**, conecte o repositório e use:

| Campo | Valor |
| --- | --- |
| Branch | `main` |
| Root Directory | `api` |
| Runtime | Node |
| Build Command | `npm ci && npm run prisma:generate && npm run build` |
| Start Command | `npm start` |
| Health Check Path | `/health` |

Cadastre as variáveis no serviço da API:

```env
NODE_ENV=production
DATABASE_URL=<SERVICE_URI_PRIVADA_DO_AIVEN>
DATABASE_SSL_CA_BASE64=<BASE64_DO_CA.pem>
DATABASE_CONNECTION_LIMIT=3
JWT_SECRET=<SEGREDO_ALEATORIO>
FRONTEND_URL=https://<projeto>.pages.dev
TRUST_PROXY=1
SESSION_COOKIE_SAME_SITE=none
```

O Render fornece `PORT`; a API a utiliza automaticamente. Não fixe `3333` em
produção. Após salvar variáveis, faça redeploy e valide:

```powershell
Invoke-RestMethod https://<servico>.onrender.com/health
```

O resultado esperado é `status: "OK"`. Esse endpoint consulta o banco; um
`503` indica indisponibilidade da API ou da sua conexão com MySQL.

## 4. Migrations de produção

Antes de usar a aplicação, aplique as migrations versionadas uma vez, em uma
máquina confiável:

```powershell
Set-Location api
$env:DATABASE_URL = '<SERVICE_URI_PRIVADA_DO_AIVEN>'
npm.cmd run prisma:migrate:deploy
Remove-Item Env:DATABASE_URL
```

Use `prisma migrate deploy`, nunca `prisma migrate dev` em produção. Caso uma
migration falhe, pare e investigue antes de usar `migrate resolve`.

## 5. Frontend no Cloudflare Pages

Em **Workers & Pages > Create > Pages > Connect to Git**, selecione o
repositório e configure:

| Campo | Valor |
| --- | --- |
| Production branch | `main` |
| Framework preset | `Next.js (Static HTML Export)` |
| Root directory | `app` |
| Build command | `npm run build` |
| Build output directory | `out` |

Crie a variável de produção:

```env
NEXT_PUBLIC_API_URL=https://<servico>.onrender.com
```

Esse valor é público e entra no bundle do navegador. Nunca coloque URI de banco
ou segredo com o prefixo `NEXT_PUBLIC_`. Ao alterá-lo, publique novamente o
frontend. Depois, atualize `FRONTEND_URL` no Render com a URL exata do Pages,
sem barra no final.

## 6. Cookies, CORS e validação

O frontend e a API usam domínios diferentes. Por isso, em produção:

- `FRONTEND_URL` deve ser uma única origem explícita, nunca `*`;
- requisições do frontend usam credenciais de cookie;
- a sessão usa cookie `HttpOnly`, `Secure` e `SameSite=None`;
- `TRUST_PROXY=1` preserva o comportamento de rate limit atrás do proxy.

Valide em janela anônima:

- [ ] `/health` retorna `200` e `status: OK`;
- [ ] cadastro e login funcionam para motorista e despachante;
- [ ] atualizar a página preserva a sessão; logout a encerra;
- [ ] publicação, candidatura, seleção, confirmação/recusa e finalização seguem
      os estados previstos no MVP;
- [ ] dados sensíveis, senha e token não aparecem em respostas, armazenamento do
      navegador ou logs compartilhados;
- [ ] fluxo funciona em 360 px e desktop.

## 7. Atualização e rollback

1. Desenvolva em branch, valide em `homolog` e integre em `main`.
2. Espere os checks do CI antes do deploy automático.
3. Faça backup antes de migrations destrutivas.
4. Em falha de publicação, use o painel do provedor para restaurar o deployment
   anterior e investigue logs sem expor segredos.
