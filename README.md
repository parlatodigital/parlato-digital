# Parlato Digital

Site oficial da Parlato Digital, empresa de criação e desenvolvimento de sites.

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS · ESLint

## Como rodar

Requisitos: Node.js 20.9 ou superior.

```bash
npm install
npm run dev        # desenvolvimento em http://localhost:3000
```

## Scripts

| Comando             | O que faz                                      |
| ------------------- | ---------------------------------------------- |
| `npm run dev`       | Servidor de desenvolvimento                    |
| `npm run typecheck` | Verificação de tipos do TypeScript             |
| `npm run lint`      | Análise de código com ESLint                   |
| `npm run build`     | Build de produção                              |
| `npm run start`     | Executa o build de produção localmente         |

## Estrutura

```
src/
├── app/                  # Rotas (App Router)
│   ├── layout.tsx        # Layout raiz: cabeçalho, rodapé e metadados
│   ├── globals.css       # Identidade visual (cores e tipografia)
│   ├── page.tsx          # Início            (/)
│   ├── servicos/         # Serviços          (/servicos)
│   ├── planos/           # Planos e preços   (/planos)
│   ├── portfolio/        # Portfólio         (/portfolio)
│   └── contato/          # Contato           (/contato)
├── components/
│   ├── layout/           # Header, Footer, Logo, NavLinks, MobileMenu
│   └── ui/               # Container, Section, PageHeader, ButtonLink, PlaceholderNotice
├── config/
│   └── site.ts           # Dados da empresa, contatos e navegação
└── lib/                  # Funções utilitárias
```

## Onde editar

- **E-mail e WhatsApp:** preencha os campos em `src/config/site.ts`. Enquanto estiverem vazios, não aparecem no site.
- **Menu e rodapé:** a navegação vem de `siteConfig.nav` no mesmo arquivo.
- **Cores e fonte:** `src/app/globals.css` (bloco `@theme`).

## Identidade visual

Preto (`ink`), branco (`paper`) e laranja (`brand`). A fonte é a Instrument Sans, instalada via `@fontsource-variable/instrument-sans` e servida pelo próprio site (sem requisições ao Google Fonts).

## Estado do projeto

Etapa 1 concluída: estrutura, rotas, componentes compartilhados e identidade visual básica. O conteúdo das páginas internas está marcado como "em preparação". Ainda não há integração com Supabase nem publicação.
