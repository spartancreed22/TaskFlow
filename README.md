# TaskFlow

Una aplicación de gestión de tareas construida con **Next.js 14**, **React**, **TypeScript** y **TailwindCSS**, que consume la API pública de [DummyJSON](https://dummyjson.com/docs/todos).

## Demo

> _Agregar URL de Vercel aquí tras el deploy_

---

## Guía de instalación


**Requisitos previos:** Node.js 18+ y pnpm instalado.

```bash
# 1. Clonar el repositorio

git clone https://github.com/<tu-usuario>/pt-taskflow-<tu-nombre>.git
cd pt-taskflow-<tu-nombre>

# 2. Instalar dependencias

pnpm install

# 3. Configurar variables de entorno

cp .env.example .env.local

# 4. Correr el servidor de desarrollo

pnpm dev


```

Abrir [http://localhost:3000](http://localhost:3000) en el navegador.

---

## Scripts disponibles

| Comando | Descripción |
|---|---|
| `pnpm dev` | Servidor de desarrollo |
| `pnpm build` | Build de producción |
| `pnpm start` | Servidor de producción |
| `pnpm lint` | Revisar errores de ESLint |
| `pnpm format` | Formatear código con Prettier |

---

## Variables de entorno

| Variable | Descripción | Default |
|---|---|---|
| `NEXT_PUBLIC_API_BASE_URL` | URL base de la API de DummyJSON | `https://dummyjson.com` |

---

## Arquitectura y decisiones técnicas

### Estructura de carpetas

```
src/
├── app/                    # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── components/
│   ├── ui/                 # Componentes genéricos y reutilizables
│   │   ├── Button.tsx
│   │   ├── Badge.tsx
│   │   ├── EmptyState.tsx
│   │   ├── Skeleton.tsx
│   │   ├── ConfirmDialog.tsx
│   │   └── ToastContainer.tsx
│   └── todo/               # Componentes específicos de la feature
│       ├── TodoList.tsx     # Componente orquestador principal
│       ├── TodoItem.tsx
│       ├── TodoForm.tsx
│       ├── FilterBar.tsx
│       ├── Pagination.tsx
│       └── ErrorState.tsx
├── hooks/                  # Custom hooks — toda la lógica de negocio
│   ├── useTodos.ts          # Hook principal con reducer
│   ├── useToast.ts
│   └── useConfirmDialog.ts
├── lib/
│   ├── api.ts              # Cliente HTTP centralizado
│   └── utils.ts
└── types/
    └── todo.ts             # Tipos TypeScript de dominio y API
```

### Decisión de estado: `useReducer` (sin librerías externas)

Se optó por `useReducer` dentro de un custom hook en lugar de `useState` múltiple o Zustand por las siguientes razones:

1. **Scope limitado**: el estado es exclusivo de una sola feature (todos). No hay estado global compartido entre múltiples páginas que justifique una store externa.
2. **Transiciones predecibles**: `useReducer` agrupa todas las transiciones de estado en un solo lugar (`todosReducer`), eliminando bugs de closures desactualizadas que aparecen con múltiples `useState`.
3. **Sin dependencias extra**: mantiene el bundle pequeño y el proyecto fácil de auditar.
4. **Escalabilidad futura**: si el proyecto crece, migrar el reducer a Zustand es trivial ya que la lógica ya está aislada en el hook.

### Estrategia de actualización: Optimistic Update para toggle

Al marcar/desmarcar una tarea como completada, se aplica **optimistic update**:

- El estado local se actualiza inmediatamente (antes de la respuesta de la API).
- Si la API falla, se revierte el cambio.

**Justificación**: el toggle es una operación de bajo riesgo y altamente reversible. El beneficio de UX (respuesta instantánea) supera ampliamente el costo del rollback en caso de error (que en la práctica es rarísimo con una API estable). La experiencia percibida es significativamente más fluida.

### Manejo de tareas locales

Dado que DummyJSON **no persiste** las operaciones de escritura (POST, PATCH, DELETE), se implementa la siguiente estrategia:

- Las tareas creadas en la sesión se almacenan en `localTodos` (array separado en el reducer).
- Se les asigna un **ID negativo** basado en timestamp (`-Date.now()`) para evitar colisiones con IDs reales de la API.
- Al renderizar, se combinan `localTodos` + `todos` de la API para la vista completa.
- Al paginar, `localTodos` persiste en el estado (no se pierde al cambiar de página).
- El filtro local actúa sobre la lista combinada.

### Separación de responsabilidades

| Capa | Responsabilidad |
|---|---|
| `src/lib/api.ts` | Comunicación HTTP pura — sin estado, sin efectos secundarios |
| `src/hooks/useTodos.ts` | Estado y lógica de negocio de la feature |
| `src/components/todo/TodoList.tsx` | Orquestación — conecta hooks con componentes |
| `src/components/todo/*` | Presentación — sin lógica de fetching |
| `src/components/ui/*` | Componentes genéricos reutilizables |

---

## Checklist de funcionalidades

- Listado con paginación (10 por página, anterior/siguiente)
- Estado de loading (skeleton animado)
- Manejo de errores con opción de reintentar
- Crear tarea (POST + estado local)
- Toggle completada/pendiente (PATCH + optimistic update)
- Eliminar tarea (DELETE + confirmación modal)
- Filtro local (Todas / Completadas / Pendientes)
- Custom hooks para fetching
- TypeScript estricto sin `any`
- Componentes reutilizables (`TodoItem`, `EmptyState`, `Skeleton`, etc.)
- ESLint + Prettier configurados
- Variables de entorno para base URL
- Feedback visual (toasts de éxito/error)

---

## Stack tecnológico

- **Next.js 14** — App Router
- **React 18** — Hooks, Suspense-ready
- **TypeScript** — Strict mode
- **TailwindCSS** — Utility-first styling
- **class-variance-authority** — Variantes de componentes tipadas
- **lucide-react** — Íconos

---


