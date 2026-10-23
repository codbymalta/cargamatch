# Guia de deploy acadêmico

Este roteiro publica o monorepo para demonstração acadêmica. A combinação sugerida é **Vercel** para o frontend Next.js e **Railway** para a API Express e o MySQL. Ela mantém cada serviço no diretório correto sem exigir Docker neste MVP.

> O plano gratuito e as cotas dos provedores podem mudar. Confira os limites atuais antes de publicar e nunca cadastre segredos reais no repositório, em capturas de tela ou em documentação.

## 1. Pré-requisitos

- A `main` deve estar atualizada e o GitHub Actions deve estar verde.
- O repositório precisa estar conectado às contas dos provedores.
- Defina uma URL final para o frontend, por exemplo `https://cargamatch.vercel.app`.
- Gere um segredo JWT exclusivo, com pelo menos 32 bytes aleatórios:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## 2. Banco MySQL no Railway

1. Crie um projeto no Railway.
2. Adicione um serviço MySQL.
3. Copie a URL de conexão fornecida pelo Railway para uso exclusivo como `DATABASE_URL` da API.
4. Não execute o seed nessa base: ele limpa tabelas e é destinado apenas a ambientes descartáveis.

## 3. API no Railway

1. No mesmo projeto, crie um serviço a partir do repositório GitHub.
2. Configure **Root Directory** como `api`.
3. Use Node 22 ou superior.
4. Configure os comandos:

```text
Build: npm ci && npm run prisma:generate && npm run build
Start: npm start
```

5. Antes do primeiro start da versão publicada, execute uma vez no ambiente da API:

```bash
npm run prisma:migrate:deploy
```

Se o provedor oferecer uma etapa de pré-deploy, use esse comando nela. Ele aplica apenas migrations versionadas; nunca use `prisma migrate dev` ou `npm run seed` em produção.

6. Cadastre as variáveis abaixo no painel da API:

```env
NODE_ENV=production
DATABASE_URL=<URL_PRIVADA_DO_MYSQL>
JWT_SECRET=<SEGREDO_ALEATORIO_GERADO>
FRONTEND_URL=https://<DOMINIO_DO_FRONTEND>
TRUST_PROXY=1
SESSION_COOKIE_SAME_SITE=none
```

`PORT` normalmente é fornecida pelo Railway e não deve ser fixada. A API já a utiliza. Anote a URL pública da API, por exemplo `https://cargamatch-api.up.railway.app`.

## 4. Frontend no Vercel

1. Importe o mesmo repositório no Vercel.
2. Configure **Root Directory** como `app`.
3. Mantenha os comandos padrão do Next.js ou use:

```text
Build: npm run build
Start: npm start
```

4. Defina a variável de ambiente de produção antes do deploy:

```env
NEXT_PUBLIC_API_URL=https://<DOMINIO_DA_API>
```

`NEXT_PUBLIC_API_URL` é incorporada no build do Next.js. Toda alteração exige novo deploy do frontend.

5. Faça o deploy e volte à API para confirmar que `FRONTEND_URL` corresponde **exatamente** ao domínio efetivamente publicado pelo Vercel, sem barra final.

## 5. Cookies, CORS e HTTPS

Vercel e Railway usam domínios diferentes. Portanto, a configuração de produção proposta usa `SESSION_COOKIE_SAME_SITE=none`, que exige HTTPS, e o navegador envia a sessão somente quando o frontend faz requisições com credenciais. Ambos os provedores fornecem HTTPS nas URLs públicas.

- Não use `*` em `FRONTEND_URL` nem em CORS.
- Não exponha `JWT_SECRET` ou `DATABASE_URL` com prefixo `NEXT_PUBLIC_`.
- Mantenha `TRUST_PROXY=1` atrás do proxy do provedor para que o rate limit identifique o IP corretamente.
- Caso frontend e API sejam hospedados no mesmo site futuramente, `SESSION_COOKIE_SAME_SITE=lax` pode ser usado novamente.

## 6. Validação pós-publicação

Execute no ambiente publicado, em janela anônima e em navegador comum:

- [ ] `GET https://<api>/health` responde `200` e `status: OK`.
- [ ] Cadastro de motorista e de despachante funciona; duplicidades são recusadas.
- [ ] Login não devolve token no corpo da resposta e não grava token no `localStorage` ou `sessionStorage`.
- [ ] Após atualizar a página, a sessão continua válida; logout encerra a sessão.
- [ ] Despachante publica frete com data futura e valor com duas casas.
- [ ] Motorista consulta fretes, candidata-se, confirma e recusa uma atribuição nos cenários válidos.
- [ ] Despachante vê somente candidatos de fretes próprios e os quatro campos aprovados: nome, cidade, caminhão e capacidade.
- [ ] Outra origem não autorizada é rejeitada; rotas protegidas sem sessão retornam erro adequado.
- [ ] Fluxo é utilizável em viewport de 360 px e em desktop.

Registre a URL, data, navegador e resultado no roteiro de homologação. Não registre cookie, token, senha ou URL privada de banco como evidência.

## 7. Atualização e rollback

1. Valide alterações em branch e passe pela `homolog` antes de integrar à `main`.
2. Confirme os checks do CI antes de publicar.
3. Faça backup do banco antes de migrations destrutivas ou mudanças futuras de schema.
4. Se uma publicação falhar, restaure o deployment anterior pelo painel do provedor e investigue os logs sem copiar segredos para issues.

## 8. Limites conhecidos para apresentação

Esta arquitetura é suficiente para demonstração acadêmica. Para produção comercial seriam necessários, entre outros, monitoramento, backup automatizado testado, rotação/revogação de sessão, logs estruturados, múltiplas instâncias com rate limit compartilhado e uma estratégia formal de recuperação de desastre.
