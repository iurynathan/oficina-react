# 📊 Kanban Board - Sistema de Gestão de Projetos

Aplicação completa desenvolvida seguindo a **Oficina React** - do zero até features avançadas!

![React](https://img.shields.io/badge/React-19.1.1-61dafb?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.3-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?logo=tailwindcss)
![Vite](https://img.shields.io/badge/Vite-7.1-646cff?logo=vite)

## ✨ Features

### 🎯 Core Features
- ✅ **CRUD Completo** de projetos (Criar, Ler, Atualizar, Deletar)
- 📋 **Kanban Board** com 3 colunas (To Do, Em Progresso, Concluído)
- 🔍 **Busca com Debounce** (300ms) - performance otimizada
- 🎨 **Filtros Avançados** por prioridade e ordenação
- 🌓 **Dark Mode** com persistência
- 💾 **localStorage** para persistência de dados
- 📊 **Estatísticas em Tempo Real**
- 📱 **UI Responsiva** (Mobile-first)

### ⚡ Otimizações de Performance
- `React.memo` em todos os componentes
- `useCallback` para funções
- `useMemo` para valores derivados
- Context API separada (ThemeContext + ProjectsContext)

### 🎨 UI/UX
- Design moderno com Tailwind CSS
- Animações suaves (fade-in, slide-up)
- Badges de prioridade coloridos
- Indicadores visuais por status
- Confirmação ao deletar

## 🏗️ Arquitetura

### Estrutura de Pastas
```
src/
├── components/           # Componentes React
│   ├── Board/           # Grid do Kanban
│   ├── BoardColumn/     # Coluna individual
│   ├── Filters/         # Filtros e busca
│   ├── Header/          # Header com stats
│   ├── ProjectCard/     # Card de projeto
│   └── ProjectForm/     # Formulário
├── contexts/            # Context API
│   ├── ProjectsContext.tsx
│   └── ThemeContext.tsx
├── hooks/               # Custom Hooks
│   ├── useDebounce.ts
│   ├── useFilteredProjects.ts
│   └── useLocalStorage.ts
├── types/               # TypeScript types
│   └── index.ts
├── App.tsx              # Orquestrador principal
├── main.tsx             # Entry point + Providers
└── index.css            # Tailwind + estilos globais
```

### Fluxo de Dados
```
main.tsx (Providers)
    ↓
App.tsx (Orquestrador)
    ↓
├─ Header (Estatísticas)
├─ ProjectForm (Criar)
├─ Filters (Busca + Filtros)
└─ Board (Kanban)
    └─ BoardColumn (x3)
        └─ ProjectCard (x N)
```

## 🚀 Como Executar

### Pré-requisitos
- Node.js 18+ e npm

### Instalação
```bash
# 1. Clone o repositório
cd kanban-board

# 2. Instale as dependências
npm install

# 3. Execute em desenvolvimento
npm run dev

# 4. Acesse no navegador
http://localhost:5173
```

### Build para Produção
```bash
npm run build
npm run preview
```

## 🎓 Conceitos React Aprendidos

### Sessão 1: Fundamentos
- ✅ Componentes e JSX
- ✅ Props e One-Way Data Flow
- ✅ TypeScript com React
- ✅ Vite como build tool

### Sessão 2: Estado e Hooks
- ✅ `useState` e imutabilidade
- ✅ `useEffect` e side effects
- ✅ Formulários controlados
- ✅ localStorage
- ✅ Valores derivados

### Sessão 3: Prop Drilling + Tailwind
- ✅ Problema do Prop Drilling
- ✅ Modularização de componentes
- ✅ Tailwind CSS (utility-first)
- ✅ Responsividade (mobile-first)
- ✅ Dark mode com Tailwind

### Sessão 4: Context API
- ✅ `createContext` e `Provider`
- ✅ `useContext`
- ✅ Custom Hooks (`useProjects`, `useTheme`)
- ✅ Múltiplos Contexts (separação de concerns)
- ✅ Otimizações: `React.memo`, `useCallback`, `useMemo`

### Sessão 5: Features Avançadas
- ✅ Custom Hooks reutilizáveis
- ✅ `useDebounce` pattern
- ✅ `useLocalStorage` abstração
- ✅ `useFilteredProjects` com lógica complexa
- ✅ Performance tuning

## 🔑 Conceitos-Chave

### Context API
```typescript
// Criação
const ProjectsContext = createContext<Data | undefined>(undefined);

// Provider
<ProjectsContext.Provider value={data}>
  {children}
</ProjectsContext.Provider>

// Consumer (via custom hook)
const { projects, addProject } = useProjects();
```

### Custom Hooks
```typescript
// useDebounce - Atrasa atualização
const debouncedSearch = useDebounce(search, 300);

// useLocalStorage - Persistência automática
const [projects, setProjects] = useLocalStorage('key', []);

// useFilteredProjects - Lógica de filtro
const filtered = useFilteredProjects(projects, filters);
```

### Otimizações
```typescript
// Componente memo
export const Component = memo(function Component({ prop }) {
  // Só re-renderiza se 'prop' mudar
});

// Função memo
const handleClick = useCallback(() => {
  // Mesma referência entre renders
}, [deps]);

// Valor memo
const result = useMemo(() => {
  return expensiveCalculation();
}, [deps]);
```

## 📦 Stack Tecnológica

- **React 19** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool ultra-rápido
- **Tailwind CSS** - Utility-first CSS
- **Context API** - Estado global
- **Custom Hooks** - Lógica reutilizável

## 🎯 Próximos Passos

### Funcionalidades
- [ ] Drag and Drop (react-beautiful-dnd)
- [ ] Edição inline de projetos
- [ ] Tags/categorias
- [ ] Modal de confirmação customizado
- [ ] Export/Import de projetos (JSON)

### Backend
- [ ] API REST
- [ ] React Query (TanStack Query)
- [ ] Autenticação (JWT)
- [ ] Multi-usuário

### Qualidade
- [ ] Testes (Jest + React Testing Library)
- [ ] E2E (Playwright)
- [ ] Storybook
- [ ] CI/CD

### Deploy
- [ ] Vercel/Netlify
- [ ] Docker
- [ ] PWA (Service Worker)

## 📚 Bibliotecas Recomendadas

### Estado Global
- **Zustand** - Simples e moderno (alternativa ao Context)
- **Jotai** - Atômico
- **Redux Toolkit** - Robusto

### Formulários
- **React Hook Form + Zod** - Validação performática

### UI/Animação
- **Framer Motion** - Animações
- **Radix UI** - Componentes headless
- **Shadcn/ui** - Componentes prontos (Radix + Tailwind)

### Data Fetching
- **TanStack Query** - Essencial para APIs

## 👨‍💻 Autor

Desenvolvido durante a **Oficina React** - Sistema completo do zero!

## 📄 Licença

MIT License - Sinta-se livre para usar e modificar!

---

⭐ **Dica**: Explore o código! Cada componente tem comentários explicando os conceitos React aplicados.

🚀 **Happy Coding!**
