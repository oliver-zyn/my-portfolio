# Portfólio | Oliver Mayer

Meu portfólio pessoal, no ar em https://oliverzyn.com: quem sou, os projetos que construí, os textos do blog e um formulário de contato.

![Demo](docs/demo.png)

## Funcionalidades

- Abertura em camadas: a foto num card, o nome na vertical e uma frase curta sobre o trabalho, com a chamada para contato.
- Lista de projetos com prévia: no desktop, passar o mouse ou focar um nome mostra o print, a descrição e a stack ao lado; no celular, tocar no nome abre os detalhes embaixo dele.
- Cada projeto tem uma cor própria, tirada do print, e links para o site (quando está no ar) e para o código.
- Seção Sobre com a stack em dois grupos: .NET e C#, e ecossistema JavaScript.
- Posts do blog carregados da API pública do dev.to, com o mais recente em destaque.
- Formulário de contato pelo Formspree.
- Imagens servidas pelo próprio site, SEO no `index.html` (Open Graph e dados estruturados) e sitemap.
- Funciona com teclado e respeita a preferência de movimento reduzido.

## Stack

- React 18, TypeScript e Vite
- styled-components
- framer-motion
- Phosphor Icons
- Fontes Big Shoulders Display e Archivo (Google Fonts)

## Como rodar

Pré-requisito: Node.js 18 ou mais novo.

```bash
npm install
cp .env.example .env   # preencha as duas variáveis abaixo
npm run dev            # http://localhost:5173
```

Variáveis de ambiente:

- `VITE_DEV_TO_URL`: URL da API do dev.to com os posts do blog, por exemplo `https://dev.to/api/articles?username=oliverzyn`.
- `VITE_FORM_SPREE_URL`: endpoint do Formspree que recebe o formulário de contato.

Outros comandos: `npm run build` (build de produção em `dist/`), `npm run preview` (serve o build) e `npm run lint`.

Para mudar a lista de projetos, edite `src/utils/projectsData.ts` e coloque o print em `public/projects/`.

## Status

No ar e em manutenção.
