# CargaMatch

Plataforma digital que conecta empresas de transporte e caminhoneiros para otimizar a distribuição de fretes de containers. O sistema permite que empresas publiquem fretes detalhados e que motoristas visualizem oportunidades compatíveis com seu perfil, tornando o processo mais eficiente, organizado e transparente.

<br />

## Squad

- Anderson (líder)
- Bernardo
- Ryan
- Leonardo

<br />

## Executando o projeto

**1.** Instale a extensão [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) no **VSCode**.

**2.** Acesse o arquivo `app/index.html`, depois clique com o botão direto no arquivo e selecione **Open With Live Server** ou clique no botão de **play** na área superior a direita do editor.

**3.** Uma aba no navegador irá abrir com a página principal da aplicação.

<br />

## Gitflow

**1. Baixando e abrindo o projeto:**

- Acesse o repositório do projeto e clique no botão verde **Code**. Depois clique para copiar a url de clonagem.

- No seu terminal, vamos criar uma pasta **Projetos** e acessar, para isso:

    ```js
        cd Documentos // Ou Documentos
        mkdir Projetos // Se não existir a pasta em Documentos
    ```

- Agora execute o comando com a url copiada para baixar o projeto:

    ```shell
        git clone <link-do-repositório>
    ```

- Acesse o diretório do projeto:

    ```shell
        cd <nome-do-projeto>
    ```

**2. Iniciando uma nova tarefa:**

- Crie a branch da sua tarefa a partir da branch `main`, para isso certifique-se que o seu git está na branch principal do projeto. O prefixo do nome da branch da tarefa pode ser: `feat` **para novas funcionalidades ou solicitações**, `fix` **para correções** ou `docs` **para documentação**. A descrição é resumida da tarefa. Execute:

    ```shell
        git checkout -b feat/short-task-description
    ```

- Com a branch da sua tarefa acessada, você pode dar início ao desenvolvimento.

**3. Subindo alterações para sua branch:**

- Após finalizar as alterações, para subir suas alterações na branch que está atuando, execute:

    ```js
        git add . // Para adicionar todos arquivos alterados
        git commit -m "feat: any update to lauch new feature" // Mensagem das alterações, seguindo o padrão de prefixo
        git push origin feat/short-task-description // Subir alterações para a branch no github
    ```

**4. Abrindo PR para subir alterações para a versão de testes (homolog):**

- No Github, no menu superior selecione a opção **Pull requests**;

- Clique no botão **New pull request**;

- No menu de seleção de branches, a primeira é a que vai receber as alterações, selecione `homolog`;

- A segunda opção é a branch com as alterações que vc trabalhou, selecione a `feat/short-task-description`;

- Preencha a descrição da PR;

- Ao final da tela, clique em **Open pull request**;

- Quando a PR for aprovada pelo líder, poderá clicar em **Merge pull request** para que a versão de testes receba as alterações da sua tarefa.

**5. Lançando uma nova versão**

- O processo de abertura e atualização da branch `main` é o mesmo padrão que os passos do fluxo anterior. Mas, selecionando a branch `homolog` como branch com alterações.

- O líder revisa o código no geral, pode pedir auxilio do time. Após todos de acordo, pode subir as alterações para a versão principal.

> 🚨 **IMPORTANTE:** Somente o líder do time pode criar a Pull request subindo alterações de homolog para main.

> ⚠️ **OBSERVAÇÃO:** Após lançar uma versão na main, deve atualizar sua branch main local com o comando: `git pull origin main`.
