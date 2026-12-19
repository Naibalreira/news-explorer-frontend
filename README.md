# NewsExplorer — Projeto Final TripleTen (front-end)

Aplicativo em React para buscar notícias de qualquer tema na [News API](https://newsapi.org) e guardar as favoritas numa área pessoal.

**Site publicado:** https://naibalreira.github.io/news-explorer-frontend/

## Funcionalidades

- Busca de notícias dos últimos 7 dias por palavra-chave (até 100 resultados).
- Cartões em grade (3 por linha no computador) com o botão **Mostrar mais**, que exibe mais 3 por vez.
- Indicador de carregamento enquanto a busca acontece, mensagem de "Nada encontrado" e mensagem de erro quando o servidor não responde.
- A última busca (palavra-chave e resultados) fica guardada no navegador e volta ao recarregar a página.
- Cadastro, login e logout em janelas modais, com validação dos campos. As janelas fecham no X, no clique fora delas e na tecla Esc.
- Usuário logado pode salvar artigos (ícone de marcador fica azul) e ver todos em **Artigos salvos** (`/saved-news`), com contagem e lista de palavras-chave. Na página de salvos o artigo pode ser removido.
- Layout responsivo de 320px até 1440px+, com menu sanduíche no celular.

> **Observação sobre esta fase:** como o back-end é feito na etapa seguinte do projeto, o cadastro, o login e os artigos salvos são simulados no armazenamento local do navegador (`src/utils/mainApi.js`). As funções devolvem promessas no mesmo formato de uma API real, então depois é só trocar por chamadas `fetch` ao servidor.

## Tecnologias

- React 19 + Vite
- React Router (rotas `/` e `/saved-news`, rota protegida)
- Context API (`CurrentUserContext`) e hook personalizado `useFormWithValidation`
- CSS puro com metodologia BEM, Flexbox, Grid e media queries
- Fontes locais com `@font-face` (Roboto, Roboto Slab, Inter, Source Sans 3) e normalize.css
- `fetch` para as requisições à News API (sem bibliotecas extras)

## Estrutura

```
src/
  components/   um diretório por componente (JSX + CSS)
  contexts/     CurrentUserContext
  hooks/        useFormWithValidation
  images/       imagens e ícones SVG
  utils/        constants.js, newsApi.js, mainApi.js, storage.js, formatDate.js
  vendor/       fontes e fonts.css
```

## Como rodar no computador

```bash
npm install
npm run dev      # abre em http://localhost:3000
npm run build    # gera a pasta dist
npm run lint
```

Em desenvolvimento as buscas vão direto para `https://newsapi.org/v2`. No site publicado elas passam pelo proxy do TripleTen (`https://news-api-proxy.up.railway.app/news/v2`), porque a News API gratuita só aceita chamadas do navegador vindas do `localhost`.

## Publicação

O site é publicado de graça no GitHub Pages, a partir da branch `gh-pages` (conteúdo da pasta `dist`). O arquivo `404.html` é uma cópia do `index.html` para que o endereço `/saved-news` também funcione ao recarregar a página.

## Autora

Naiara Sousa Soares — [GitHub](https://github.com/Naibalreira)
