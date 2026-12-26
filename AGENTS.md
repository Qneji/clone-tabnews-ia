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

## Comandos

```bash
npm run dev     # Inicia o servidor de desenvolvimento
npm run build   # Build de produção
npm run start   # Inicia o servidor de produção
```

## Convenções para agentes

- Siga a estrutura e o estilo do código existente (App Router em `app/`, componentes em JSX).
- Mantenha textos de interface, metadata e documentação em português.
- Ao introduzir dependências ou padrões relevantes para futuros agentes, atualize este arquivo.

## Navegador e performance (Chrome DevTools MCP)

- O ambiente tem o **Google Chrome** instalado e o MCP **chrome-devtools** configurado no OpenCode em escopo de usuário (`~/.config/opencode/opencode.json`), usando `cmd /c npx -y chrome-devtools-mcp@latest` no Windows.
- Use as ferramentas do namespace `chrome-devtools` para abrir páginas, capturar screenshots, inspecionar console/rede e gravar traces de performance (LCP, CLS, TTFB) como um visitante veria.
- Para medir performance de forma representativa, rode o build de produção (`npm run build` e `npm run start`) e faça o trace com cache frio; se necessário, emule rede/CPU mais lentas para aproximar condições reais de acesso.
