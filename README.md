# JL Inovações Tecnológicas · site oficial

Vitrine dos projetos da JL Inovações Tecnológicas: home, estudos de caso e política de privacidade, em português, inglês e espanhol.

**Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, React Router, Motion, i18next, Lucide React.
**Qualidade:** Vitest + Testing Library, Playwright, ESLint, Prettier.
**Publicação:** GitHub Pages via GitHub Actions.

## Rodando localmente

Pré-requisito: Node.js 22 ou mais novo.

```bash
npm install
npm run dev          # http://localhost:5173
```

| Comando             | O que faz                                                      |
| ------------------- | -------------------------------------------------------------- |
| `npm run dev`       | servidor de desenvolvimento                                    |
| `npm run build`     | verifica tipos, gera `dist/` e pré-renderiza as páginas        |
| `npm run preview`   | serve o `dist/` gerado                                         |
| `npm run typecheck` | `tsc --noEmit`                                                 |
| `npm run lint`      | ESLint sem tolerância a avisos                                 |
| `npm run format`    | Prettier                                                       |
| `npm test`          | testes unitários e de componentes (Vitest)                     |
| `npm run test:e2e`  | testes ponta a ponta no build (Playwright; rode o build antes) |
| `npm run check`     | tudo acima, na ordem do CI                                     |

Na primeira execução dos testes ponta a ponta: `npx playwright install chromium`.

## Arquitetura

```
src/
  config/
    site.ts                marca, responsável, CPF/CNPJ, cidade, URL e canais de contato
    legal.ts               documentos legais publicados e seus endereços
  data/projects/           catálogo: um arquivo por projeto + index.ts (ordem e consultas)
  i18n/
    locales.ts             idiomas suportados
    resources.ts           traduções e opções comuns ao app e ao pós-build
    index.ts               detecção e troca de idioma no navegador
    locales/<idioma>/      common, home, projects, legal (pt-BR, en, es)
  components/layout/       cabeçalho, rodapé, seletores de idioma e de tema
  components/ui/           botões, ícones de canal, selos, links externos, animação de entrada, grade
  components/projects/     card que vira (faixa na frente, tela no verso), capa, filtros, galeria, vídeo
  sections/home/           Hero, Projetos, Serviços, Sobre, Contato
  pages/                   Home, CaseStudy (/projetos/:slug), Legal (/privacidade, /termos, /cookies), NotFound
  hooks/                   idioma atual, tema, meta tags
  lib/                     contato, SEO (meta tags compartilhadas com o pós-build), tema, curva de animação
scripts/prerender.ts       HTML por rota com meta tags, 404.html, sitemap.xml e robots.txt
tests/unit/                dados, traduções, contato, SEO, componentes
tests/e2e/                 idioma, tema, filtros, cards, estudo de caso, documentos legais, links e SEO
```

Decisões principais:

- **Orientado a dados.** Seções, filtros, contadores e o sitemap são derivados de `src/data/projects`. Uma categoria só aparece no filtro quando existe projeto nela.
- **Textos fora do código.** Todo texto da interface fica em `src/i18n/locales`. Os testes garantem que os três idiomas têm as mesmas chaves e nenhum texto vazio. O idioma é detectado pelo navegador, guardado no `localStorage` e trocado sem recarregar a página.
- **SEO em site estático.** Depois do `vite build`, `scripts/prerender.ts` grava `projetos/<slug>.html` e `privacidade.html` com título, descrição, Open Graph e Twitter Cards próprios, porque WhatsApp e LinkedIn não executam JavaScript. Como o GitHub Pages serve `/projetos/rebanho` a partir de `projetos/rebanho.html`, recarregar uma página interna não dá 404. Rotas desconhecidas caem no `404.html`, que carrega o app e mostra a página de não encontrado.
- **Privacidade.** Não há cookies, analytics nem requisições a terceiros: fontes e imagens são servidas pelo próprio site. O `localStorage` guarda apenas `theme` e `lang`. Um teste ponta a ponta percorre todas as páginas e confirma que nenhum cookie é gravado e nenhuma requisição sai do domínio.
- **Uma fonte para as meta tags.** `lib/seo.ts` monta título, Open Graph e Twitter Cards; o navegador (`useDocumentMeta`) e o pós-build (`prerender.ts`) usam a mesma função, e o pós-build resolve os textos com o mesmo i18next do app.
- **Contato.** Os botões usam o melhor canal configurado em `site.ts`: WhatsApp com mensagem preenchida, depois e-mail, depois GitHub. Canais vazios não aparecem.
- **Linguagem simples.** Os textos visíveis são escritos para o público leigo. Tecnologias, estrutura e repositório ficam recolhidos em "Detalhes técnicos" no fim de cada projeto.
- **Desempenho.** Páginas internas e recursos de animação carregam sob demanda, e as dependências ficam em chunks separados para cache. As animações respeitam `prefers-reduced-motion`.

## Configuração da marca

Edite `src/config/site.ts`. Cada campo ocupa uma linha:

```ts
email: 'contato@seudominio.com.br',
whatsapp: '5569999999999',   // só dígitos, com DDI e DDD
linkedin: 'https://www.linkedin.com/in/seu-perfil',
available: true,             // selo "Disponível para novos projetos"
document: '00.000.000/0001-00', // CPF ou CNPJ exibido nos documentos legais
city: 'Ji-Paraná/RO',
legalUpdatedAt: '2026-12-04', // data da última revisão dos documentos legais
```

Slogan, bio e demais textos ficam em `src/i18n/locales/<idioma>/common.json` e `home.json`.

## Documentos legais

| Página                  | Endereço       | Conteúdo                                                                                                                                                    |
| ----------------------- | -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Política de Privacidade | `/privacidade` | controlador, dados tratados, bases legais (LGPD art. 7º), compartilhamento, transferência internacional, retenção, segurança, direitos do titular (art. 18) |
| Termos de Uso           | `/termos`      | natureza informativa do site, uso permitido, propriedade intelectual, links de terceiros, responsabilidade, foro                                            |
| Política de Cookies     | `/cookies`     | ausência de cookies, tabela do que fica no `localStorage`, como apagar                                                                                      |

Os textos ficam em `src/i18n/locales/<idioma>/legal.json`; a versão em português é a oficial. A tela é única (`pages/Legal.tsx`) e lê seções com parágrafos, listas, tabelas e links. Para publicar um novo documento, inclua-o em `src/config/legal.ts` e nos três `legal.json`: rota, rodapé, pré-renderização e sitemap são gerados a partir dessa lista.

Ao mudar o tratamento de dados (formulário, analytics, vídeo incorporado, chat), atualize os documentos e `legalUpdatedAt` em `site.ts`. Conteúdo incorporado de terceiros, como vídeos do YouTube, grava cookies: use o domínio `youtube-nocookie.com` e descreva-o na Política de Cookies.

## Adicionar um projeto (menos de 2 minutos)

1. Copie um arquivo existente, por exemplo `src/data/projects/recopa.ts`, para `src/data/projects/<slug>.ts`.
2. Ajuste os campos:
   - `slug`: endereço da página (`/projetos/<slug>`), em minúsculas e com hífens.
   - `category`: `ai-automation` | `saas` | `desktop` | `mobile` | `web`.
   - `status`: `production` (Em Produção) | `mvp` | `development` (Em Desenvolvimento).
   - `year`, `accent` (cor da capa gerada quando não há imagem) e `stack`.
   - `links.demo` e `links.repo`: deixe `repo` de fora se o código for privado.
   - `media.cover` e `media.gallery`: imagens em `public/images/projects/<slug>/`, com `variant: 'desktop' | 'mobile'` e texto alternativo nos três idiomas. `media.video` aceita uma URL de incorporação ou um `.mp4` em `public/`.
   - `content['pt-BR' | 'en' | 'es']`: título (nome do cliente), `banner` (faixa da frente do card, em linguagem simples, ex.: "Site para Advocacia"), resumo, impacto, visão geral, problema, público e destaques, tudo escrito para quem não é da área. `architecture` e `decisions` aparecem recolhidos em "Detalhes técnicos".
3. Registre o projeto em `src/data/projects/index.ts`:

   ```ts
   import meuProjeto from './meu-projeto';
   export const projects: Project[] = [meuProjeto, rebanho, recopa, fernandesSa];
   ```

4. Rode `npm test`. Os testes acusam tradução faltando, status inválido, slug repetido ou imagem inexistente.

A página do estudo de caso, o card, o filtro, os contadores da home, o `sitemap.xml` e as meta tags de compartilhamento são gerados automaticamente.

## Publicação

O workflow `.github/workflows/deploy.yml` roda tipos, lint, formatação, testes, build e testes ponta a ponta. Se tudo passar, a cada push na `main` ele publica o `dist/` em dois lugares:

| Destino                  | Endereço                          | Como                                                                                 |
| ------------------------ | --------------------------------- | ------------------------------------------------------------------------------------ |
| Hostinger (site oficial) | `https://jlinovatec.com.br`       | o build vai para a branch `hostinger`; a integração Git do hPanel a puxa sozinha     |
| GitHub Pages (espelho)   | `https://jonnathaleite.github.io` | ação oficial do Pages; as páginas apontam o endereço canônico para o domínio oficial |

### Configuração na Hostinger (uma vez)

1. **Arquivos → Gerenciador de Arquivos:** apague o conteúdo de `public_html` (a integração Git exige a pasta vazia).
2. **Avançado → Git:** repositório `https://github.com/JonnathaLeite/JonnathaLeite.github.io.git`, branch `hostinger`, diretório vazio (instala em `public_html`). Clique em **Criar** e depois em **Implantar**.
3. Ainda em **Git**, ative a **Implantação automática** e copie a URL do webhook.
4. No GitHub, **Settings → Webhooks → Add webhook**: cole a URL em _Payload URL_ e salve com o evento _Just the push event_.
5. **Segurança → SSL:** confirme o certificado ativo e ligue **Forçar HTTPS**.

`public/.htaccess` configura o servidor da Hostinger: endereços sem `.html`, página 404, `www` para o domínio principal, bloqueio da pasta `.git`, cache e cabeçalhos de segurança (CSP restrita a `'self'`, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`). Por causa da CSP, o HTML não tem scripts embutidos (`public/theme-init.js` aplica o tema antes da pintura) e o build não embute arquivos em `data:` URI. Um teste unitário garante essas regras.

Para outro domínio ou subcaminho, ajuste `url` e `basePath` em `src/config/site.ts`.
