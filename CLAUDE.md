@AGENTS.md

# Content Dashboard — Documentação do Projeto

**Projeto:** Dashboard de gestão de conteúdo
**Cliente interno:** Núcleo CCM
**Data de criação:** 20/03/2026
**Status:** Estrutura inicial — placeholders ativos

---

## Stack

| Camada | Tecnologia |
|---|---|
| Framework | Next.js (App Router) |
| Linguagem | TypeScript |
| Estilização | Tailwind CSS v4 |
| Componentes UI | shadcn/ui |
| Ícones | lucide-react |
| Deploy | — (a definir) |

---

## Estrutura de Pastas

```
content-dashboard/
├── app/
│   ├── layout.tsx            → Layout raiz: sidebar + tema escuro global
│   ├── page.tsx              → Redireciona / → /instagram
│   ├── instagram/page.tsx    → Gestor de Instagram
│   ├── analytics/page.tsx    → Analytics
│   ├── calendario/page.tsx   → Calendário de Conteúdo
│   ├── concorrentes/page.tsx → Rastreador de Concorrentes
│   └── noticias/page.tsx     → Consolidador de Notícias
├── components/
│   ├── sidebar.tsx           → Navegação lateral compartilhada
│   ├── page-placeholder.tsx  → Componente reutilizável de placeholder
│   └── ui/                   → Componentes shadcn/ui (button, badge, etc.)
├── lib/
│   └── utils.ts              → Utilitários (cn helper do shadcn)
└── public/                   → Assets estáticos
```

---

## Padrões de Componentes

### Sidebar (`components/sidebar.tsx`)
- Client Component (`"use client"`) — usa `usePathname` para active state
- Largura fixa: `w-60`
- Itens de navegação definidos em array `navItems` — fácil de estender
- Active state: `bg-sidebar-primary` (variável CSS do shadcn)
- Usa `Tooltip` do shadcn para acessibilidade

### PagePlaceholder (`components/page-placeholder.tsx`)
- Server Component (sem `"use client"`)
- Props: `title`, `description`, `icon` (LucideIcon), `features[]`, `badge?`
- Grid de features 1→2→3 colunas (responsivo)
- Canvas placeholder com borda dashed para indicar área de desenvolvimento

### Páginas
- Cada rota é um Server Component
- Exportam `metadata` para SEO
- Usam `PagePlaceholder` enquanto funcionalidade não está implementada

---

## Decisões Importantes

### Tema escuro global
- Classe `dark` aplicada diretamente no `<html>` em `layout.tsx`
- Não há toggle de tema — dark mode é padrão permanente desta aplicação
- Variáveis CSS do shadcn no modo `.dark` são usadas em toda a UI

### Roteamento
- Rotas em português (`/instagram`, `/analytics`, `/calendario`, `/concorrentes`, `/noticias`)
- Raiz `/` redireciona para `/instagram` via `redirect()` do Next.js

### shadcn/ui
- Inicializado com `--defaults` (sem customização de cor no setup)
- Componentes adicionados: `button`, `badge`, `separator`, `tooltip`
- Novos componentes: `npx shadcn@latest add [componente]`

### Tailwind CSS v4
- Usa `@import "tailwindcss"` (novo formato v4, sem `tailwind.config.js`)
- Variáveis de cor via CSS custom properties (`--color-*`)

---

## Como Executar

```bash
npm run dev     # inicia em http://localhost:3000
npm run build   # build de produção
npm run lint    # lint com ESLint
```

---

## Próximos Passos (sugestão)

1. Implementar funcionalidade real do Gestor de Instagram (MVP)
2. Conectar API do Instagram Graph
3. Adicionar autenticação (NextAuth ou similar)
4. Implementar Analytics com dados reais
5. Construir calendário interativo (drag-and-drop)
