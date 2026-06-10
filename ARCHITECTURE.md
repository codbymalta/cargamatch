# Arquitetura do Projeto

## Visão Geral

Utiliza como base o monorepo, centralizando o back-end, front-end e recursos compartilhados entre ambas camadas em um único repositório.

No front-end, utilizamos uma estrutura tradicional de aplicações web, chamada de **Type-Based Structure**.

- **`api`** -> (back-end)
- **`app`** -> (front-end)
    - **`assets`** -> Imagens, fontes, ícones, vídeos;
    - **`pages`** -> Páginas HTML secundárias;
    - **`scripts`** -> Arquivos JavaScript;
    - **`styles`** -> Arquivos CSS;
    - **`index.html`** -> Ponto de entrada da aplicação;
- **`shared`** -> (compartilhado)

<br />

## Tecnologias

- HTML5
- CSS3
- JavaScript ES6+
