# UNDEV — OWNERSHIP.md (tablero de zonas)

**Solo el orquestador edita este archivo.** Las IAs lo leen en su protocolo de inicio (AGENTS.md §0) para no chocar.

---

## 1. Zonas y asignación

Completar la columna **Persona** y **IA/Herramienta** antes de arrancar. Una zona = una IA a la vez.

| Zona | Qué es | Rutas que posee | Persona | IA / herramienta | Rama activa | Estado |
|---|---|---|---|---|---|---|
| Z0 | Núcleo: shell, rutas, tipos, tokens, config | ver "Protegidos" | (orquestador) | | `main` / `chore/z0-*` | |
| Z1 | Auth (login, registro, AuthProvider, ProtectedRoute) | `src/features/auth/**` | | | | |
| Z2 | Motor de lecciones: LessonPlayer, ruta, quiz, explicar, progreso | `src/features/learning/{components,pages,hooks,services}/**` | | | | |
| Z3 | Contenido: JSON de lecciones, animaciones 2D, videos, 3D | `src/features/learning/{data,animations}/**`, `public/media/**` | | | | |
| Z4 | IA: Edge Function `evaluate-answer`, prompt Gemini, `src/lib/ai.ts` | `supabase/functions/evaluate-answer/**`, `src/lib/ai.ts` | | | | |
| Z5 | English: historia interactiva, palabra clicable | `src/features/english/**` | | | | |
| Z6 | Comunidad: buscador, solicitud de ayuda, feed | `src/features/community/**` | | | | |
| Z7 | BD + n8n: migraciones, RLS, seed, `community-request`, workflows | `supabase/migrations/**`, `supabase/functions/community-request/**`, `n8n/**` | | | | |
| Z8 | Design system: `ui/`, Mascot, EmptyState, assets del búho | `src/components/ui/**`, `src/components/shared/{Mascot,EmptyState,ConfirmDialog}.tsx`, `public/images/**` | | | | |

**Estados:** `libre` · `en curso` · `bloqueada` · `en PR` · `mergeada`.

**Ramas:** `main` (estable) · `dev` (integración) · `angel`, `jh`, `elkin` (una por persona, desde `dev`).

### Sugerencia de reparto con 6 IAs
- IA-1: **Z2** (motor de lecciones: la pieza más grande)
- IA-2: **Z3** (contenido + animaciones + 3D)
- IA-3: **Z4 + Z7** (IA, base de datos, n8n: el backend completo)
- IA-4: **Z5** (English)
- IA-5: **Z6** (comunidad)
- IA-6: **Z1 + Z8** (auth + design system)
- **Z0**: orquestador (humano; si usa IA, es una séptima sesión)

---

## 2. Archivos protegidos (solo Z0)

`src/App.tsx`, `src/main.tsx`, `src/routes/**`, `src/types/index.ts`, `src/styles/globals.css`, `src/lib/supabase.ts`, `src/components/shared/{AppLayout,Sidebar,Header,PageHeader}.tsx`, `package.json`, `package-lock.json`, `tsconfig*.json`, `vite.config.ts`, `.gitignore`, `AGENTS.md`, `CLAUDE.md`, `docs/**`, `.env.example`.

---

## 3. Dependencias entre zonas (orden de arranque)

```
Z0 (esqueleto, tipos, tokens, rutas)  ← TODO depende de esto. Primero y subido a main.
 ├─ Z8 (Button, Card, Input, Mascot...) ← lo necesitan todas las UIs
 ├─ Z7 (tablas + RLS + seed)           ← Z1, Z2, Z6 dependen
 │    └─ Z4 (evaluate-answer)          ← Z2 lo consume vía lib/ai.ts
 ├─ Z1 (auth)                          ← ProtectedRoute para todas
 ├─ Z3 (JSON + animaciones)            ← Z2 las consume
 ├─ Z2 (motor de lecciones)            ← usa Z3, Z4, Z8
 ├─ Z5 (english)                       ← reutiliza patrones de Z2
 └─ Z6 (comunidad)                     ← usa Z7, Z8; dispara n8n (Z7)
```

Mientras llega una dependencia, la zona consumidora usa un **mock marcado** (`// MOCK:`) con la misma firma del contrato.

---

## 4. Contratos (no cambiar la firma sin aprobación de Z0)

| Contrato | Dueño | Consumidores | Firma |
|---|---|---|---|
| `useAuth()` | Z1 | todas | `{ user, loading, signIn, signUp, signOut }` |
| `evaluateExplanation` | Z4 | Z2 | `(req: EvaluationRequest) => Promise<Evaluation>`; siempre devuelve un `Evaluation` válido (fallback) |
| `useProgress()` | Z2 | Home, Perfil | lecciones completadas, racha, estrellas, dificultad (tabla `progress`) |
| Formato de lección | Z3 → Z2 | | JSON que cumple el tipo `Lesson` |
| Registro de animaciones | Z3 → Z2 | | `animations/index.ts`: `Record<animationId, React.FC>` |
| `<Mascot />` | Z8 | todas | `mood: happy \| thinking \| celebrate`, `size?` |
| Servicios de comunidad | Z6 | | `searchTopics`, `createHelpRequest`, `listPosts`, `createPost`, `toggleLike`, `addComment` |
| Webhook n8n | Z7 | Z6 (vía Edge Function) | `POST { requestId, topic, description, requesterName }` + header `x-undev-secret` |
| Tablas | Z7 | Z1, Z2, Z6 | `profiles`, `progress`, `help_requests`, `posts`, `comments`, `likes`, `creators_topics` |

---

## 5. Registro de SOLICITUDES DE CAMBIO

El orquestador anota aquí cada solicitud recibida de una IA y su resolución.

| # | De | Para | Qué se pidió | Estado (pendiente / hecha / rechazada) | Nota |
|---|---|---|---|---|---|
| 1 | | | | | |

---

## 6. Bitácora de merges

| Hora | Rama | Zona | Quién mergeó | Notas |
|---|---|---|---|---|
| | | | | |