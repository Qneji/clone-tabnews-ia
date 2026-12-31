# AGENTS.md

Guia para agentes de IA que trabalharem neste repositório.

## Visão geral

- **Projeto:** `clone-tabnews-ia` — clone do [TabNews](https://www.tabnews.com.br/) (plataforma de posts/conteúdo no estilo Hacker News) construído como projeto de estudo do curso.dev.
- **Objetivo:** implementar o clone utilizando agentes de IA no processo de desenvolvimento (conforme o `README.md`).
- **Idioma:** português (pt-BR) — o app usa `<html lang="pt-BR">` e a comunicação do projeto é em português.

## Stack

- **Next.js** com App Router (código da aplicação em `app/`)
- **React** com **JavaScript** (componentes em JSX)
- Sem framework de estilos — CSS global puro em `app/globals.css`
- **PostgreSQL 19.0** local via Docker, acessado com o cliente `pg` a partir de `infra/database.js`

## Comandos

```bash
npm run dev     # Inicia o servidor de desenvolvimento
npm run build   # Build de produção
npm run start   # Inicia o servidor de produção
npm test        # Faz o build, sobe o servidor, roda os testes de integração e desliga o servidor
npm run lint    # Roda o ESLint (eslint .)
npm run format  # Formata os arquivos com Prettier
```

## ESLint e Prettier

- ESLint 9 (flat config) em `eslint.config.mjs`, usando `eslint-config-next/core-web-vitals` + `eslint-config-prettier/flat` (evita conflito entre regras de lint e formatação).
- O `next lint` foi removido no Next.js 16; o lint é executado via CLI do ESLint (`npx eslint .` ou `npm run lint`).
- `@vitest/eslint-plugin` configurado em `eslint.config.mjs` para os arquivos `tests/**/*.mjs`, com as regras de `vitest.configs.recommended`.
- Prettier configurado em `.prettierrc.json` (aspas duplas, ponto e vírgula, vírgula final, largura 80) e `.prettierignore`.

## Git hooks (Husky + lint-staged)

- Husky 9 configurado via `prepare: "husky"`; o hook `.husky/pre-commit` executa `npx lint-staged`.
- `.lintstagedrc.json` roda `eslint` e `prettier --check` nos arquivos JS/JSX/MJS/CJS e `prettier --check --ignore-unknown` nos demais arquivos staged (modo verificação, sem auto-corrigir).
- Hooks são instalados automaticamente no `npm install` (script `prepare`).

## Rotas da API

- `GET /api/v1/status` retorna `updated_at` (data e hora atual em ISO 8601) e `dependencies.database` com `version`, `max_connections` e `opened_connections` do PostgreSQL real.

## Testes (Vitest)

- `npm test` executa `next build && vitest run`.
- `tests/global-setup.mjs` sobe o servidor de produção (`next start` na porta 3000), aguarda responder e o desliga no teardown (inclusive em caso de falha).
- `tests/global-setup.mjs` e `tests/setup-env.mjs` carregam `.env.development` com `dotenv` (sem sobrescrever variáveis já definidas no ambiente, como no CI).
- Os testes ficam em `tests/integration/` e fazem requisições HTTP para `http://localhost:3000`.
- **Regra obrigatória:** toda rota precisa de um teste E2E em `tests/integration/` que acesse o servidor real via HTTP e o banco de dados real, sem mocks.

## Banco de dados local (Postgres via Docker)

- `compose.yaml` sobe o **PostgreSQL 19.0** (`postgres:19.0`) em um container Docker na porta `5432` (acessível apenas em `127.0.0.1`), com volume persistente `postgres_data` montado em `/var/lib/postgresql` (caminho usado a partir do Postgres 18).
- As credenciais ficam em `.env.development` (arquivo local que não deve ser versionado; mantenha-o ignorado pelo Git), carregado pelo serviço via `env_file`: `POSTGRES_HOST`, `POSTGRES_PORT`, `POSTGRES_USER`, `POSTGRES_PASSWORD` e `POSTGRES_DB`.
- Suba o banco com `docker compose --env-file .env.development up -d` (requer Docker instalado e em execução).

## CI (GitHub Actions)

- Workflow `.github/workflows/checks.yml` roda em pull requests com três jobs/checks separados: `ESLint` (`npm run lint -- --max-warnings=0`), `Prettier` (`npm run format:check`) e `Vitest` (`npm test`). Cada job instala dependências com `npm ci` (Node.js `lts/*`).
- O job `Vitest` sobe um service container `postgres:19.0` na porta `5432` com as credenciais `POSTGRES_*` definidas em `env`, para os testes E2E acessarem o banco real.

## Convenções para agentes

- Siga a estrutura e o estilo do código existente (App Router em `app/`, componentes em JSX).
- Mantenha textos de interface, metadata e documentação em português.
- Ao introduzir dependências ou padrões relevantes para futuros agentes, atualize este arquivo.

## Navegador e performance (Chrome DevTools MCP)

- O ambiente tem o **Google Chrome** instalado e o MCP **chrome-devtools** configurado no OpenCode em escopo de usuário (`~/.config/opencode/opencode.json`), usando `cmd /c npx -y chrome-devtools-mcp@latest` no Windows.
- Use as ferramentas do namespace `chrome-devtools` para abrir páginas, capturar screenshots, inspecionar console/rede e gravar traces de performance (LCP, CLS, TTFB) como um visitante veria.
- Para medir performance de forma representativa, rode o build de produção (`npm run build` e `npm run start`) e faça o trace com cache frio; se necessário, emule rede/CPU mais lentas para aproximar condições reais de acesso.

## Skills do projeto

As skills instaladas no projeto ficam em `.agents/skills/` e são registradas em `skills-lock.json`.

- **`vercel-react-best-practices`** — guia de performance para React/Next.js da Vercel Engineering, com 70 regras em 8 categorias (eliminação de waterfalls, bundle, renderização no servidor, data fetching, re-renders, renderização, JavaScript e padrões avançados). Fonte: `vercel-labs/agent-skills`. Consulte `.agents/skills/vercel-react-best-practices/SKILL.md` e as regras em `rules/` ao escrever, revisar ou refatorar componentes, páginas, data fetching ou bundle da aplicação.
