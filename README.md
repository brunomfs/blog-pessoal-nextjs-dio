# Blog pessoal com Next.js e Supabase

Desafio da Formação React Developer da DIO. A página inicial lista os posts do Supabase. Ao clicar em um card, o blog abre a rota `/posts/[id]` e consulta o post pelo ID para exibir título, descrição e conteúdo. Um ID inexistente retorna a página 404.

## Demonstração

### Lista de posts

![Página inicial do blog com dois posts](docs/lista-de-posts.png)

### Página de detalhes

![Página com título, descrição e conteúdo do post selecionado](docs/detalhes-do-post.png)

## Como rodar localmente

1. No Supabase, crie uma tabela `public.posts` com `id` do tipo UUID e valor padrão `gen_random_uuid()`, `created_at` do tipo `timestamptz` com padrão `now()`, e os campos de texto `title`, `description` e `body`.
2. Insira um post de exemplo. Para um blog público, configure o acesso de leitura da tabela para o papel `anon` e uma política de RLS que permita ler somente os registros que você deseja publicar.
3. Na raiz do clone, copie `.env.example` para `.env.local` e preencha a URL e a chave pública do seu projeto Supabase. Use a URL do projeto sem `/rest/v1`.
4. Instale as dependências e inicie o servidor.

```powershell
npm ci
npm run dev
```

Abra o [blog em localhost](http://localhost:3000) e clique em um post para conferir a página de detalhes.

## Tecnologias

Next.js (Pages Router), React, Tailwind CSS, Axios e Supabase.

## Referências

- [Repositório-base do desafio](https://github.com/digitalinnovationone/trilha-react-desafio-5)
- [Tema original do blog](https://github.com/netlify-templates/nextjs-blog-theme)
- [Políticas de acesso no Supabase](https://supabase.com/docs/guides/database/postgres/row-level-security)
