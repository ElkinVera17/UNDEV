# UNDEV — ORCHESTRATION.md (guía para quien orquesta las IAs)

Para el orquestador (persona, o la IA que él use). Las demás IAs **no necesitan leer este archivo**.
Tu trabajo: que 6 IAs trabajen en paralelo **sin pisarse**, que todo se integre en `main` y que la demo funcione.

---

## 1. Tu rol (y límites)

- Eres la **única persona** que: edita `docs/OWNERSHIP.md`, mergea a `main`, resuelve conflictos, aprueba librerías nuevas y toca archivos protegidos (Z0).
- Las IAs te mandan **SOLICITUDES DE CAMBIO**; tú decides, las ejecutas (o las delegas) y las anotas en OWNERSHIP §5.
- Prioridad absoluta: **un flujo completo funcionando de punta a punta** antes que muchas cosas a medias.

---

## 2. Antes de lanzar a las IAs (bloqueante, ~1 hora)

Nadie arranca hasta que esto esté en `main`:

1. Repo creado, proyecto Vite + React + TS + Tailwind v4 + librerías (react-router-dom, motion, @supabase/supabase-js, lucide-react, clsx, @google/model-viewer).
2. Carpetas según AGENTS.md y `docs/` con estos archivos.
3. `globals.css` con los tokens de `docs/DESIGN.md`.
4. `src/types/index.ts` con los tipos compartidos (Lesson, Step, EvaluationRequest, Evaluation, HelpRequest, Post, Progress).
5. `AppLayout`, `Sidebar`, `Header`, `routes/index.tsx` con todas las rutas vacías (placeholders): `/`, `/login`, `/register`, `/app`, `/app/learn`, `/app/learn/:lessonId`, `/app/english`, `/app/community`, `/app/profile`.
6. `lib/supabase.ts`, `.env.example`, proyecto de Supabase creado y credenciales compartidas por canal privado (NO por el repo).
7. `OWNERSHIP.md` con la tabla de zonas llena (persona + IA por zona).
8. Compila (`npm run dev` y `npm run build`).

Si esto no está, las IAs inventan estructuras distintas y la integración se rompe.

---

## 3. Prompt de arranque (pegar al abrir cada IA)

```
Estás trabajando en el proyecto UNDEV junto con otras IAs en paralelo.
Lee AGENTS.md, docs/OWNERSHIP.md y docs/DESIGN.md completos y sigue el PROTOCOLO DE INICIO (sección 0).
Tu zona asignada es: <Zx — nombre>. Tu rama: feat/<zx>-<tarea>.
Tu primera tarea: <descripción concreta, 1-3 frases>.
Entregable esperado: <qué debe existir al terminar>.
Contratos que consumes: <lista>. Contratos que produces: <lista>.
No toques archivos fuera de tu zona ni protegidos. Si necesitas algo ajeno, haz una SOLICITUD DE CAMBIO.
```

---

## 4. Plantilla de tarea (úsala para cada encargo)

```
ZONA: Zx
TAREA: <verbo + objeto, ej. "Construir LessonPlayer que renderiza steps">
ENTRADAS: <tipos/contratos/archivos que ya existen>
SALIDA: <archivos que debe crear, rutas exactas>
CRITERIO DE ACEPTADO: <cómo compruebo que está listo, en 2-4 puntos>
NO INCLUIR: <lo que queda fuera>
DEPENDE DE: <zonas, y qué mock usar mientras tanto>
```

Ejemplo (Z2):
```
ZONA: Z2
TAREA: Construir LessonPlayer que renderiza cada step según su type
ENTRADAS: tipo Lesson/Step, lección variables.json (mock), componentes ui/
SALIDA: features/learning/components/LessonPlayer.tsx, steps/{Explanation,Animation,Video,Model3D,Quiz,Explain}Step.tsx, pages/LessonPage.tsx
CRITERIO: avanza paso a paso con barra de progreso; quiz marca correcto/incorrecto; el paso "explain" llama evaluateExplanation y muestra Evaluation
NO INCLUIR: guardar progreso en BD (lo hace la tarea siguiente)
DEPENDE DE: Z4 (usar mock de evaluateExplanation), Z3 (JSON de ejemplo)
```

---

## 5. Orden de trabajo por fases (ajustar a la hora real)

**Día D = día de la presentación. H0 = momento de arranque.**

| Fase | Qué | Zonas | Salida |
|---|---|---|---|
| **F0** (H0 → +1h) | Esqueleto en `main` (sección 2) | Z0 | Repo base compilando |
| **F1** (+1h → +4h) | Cimientos en paralelo | Z8, Z7, Z1, Z3, Z4 | Componentes ui, tablas+RLS+seed, login, 1 lección JSON + 2 animaciones, `evaluate-answer` con Gemini y fallback |
| **F2** (+4h → +9h) | Funcionalidad central | Z2, Z5, Z6 | Lección completa con IA, progreso guardado; historia de inglés; buscador + solicitud de ayuda + feed |
| **F3** (+9h → mañana) | Integración | Z7 + todas | n8n enviando correo real, 3D y video integrados, pulido visual |
| **Día D 12:00** | **CONGELAR features** | — | Solo bugs a partir de aquí |
| **Día D 13:00** | Deploy en Vercel, prueba en el link real, ensayo de demo | Z0 | Demo estable + video de respaldo grabado |
| **Día D 15:00** | Presentación | — | |

Prioridad si falta tiempo (de lo último que se sacrifica a lo primero):
1. Lección de programación completa + evaluación IA (**núcleo, no se sacrifica**)
2. Login funcional + usuario demo
3. Solicitud de ayuda + n8n + correo
4. Historia de inglés
5. Feed de comunidad (likes/comentarios)
6. 3D y video (si falla, usar el video de respaldo)

---

## 6. Ritmo de integración

**Modo main + dev:** todos empujan a `dev` (sin PRs). Tú solo promueves `dev` → `main` en los checkpoints:
```
git checkout dev && git pull origin dev && npm run build   # debe pasar y la app debe abrir
git checkout main && git pull origin main
git merge --no-ff dev -m "chore: release checkpoint"
git push origin main && git checkout dev
```
Si `dev` se rompe por un commit: `git revert <hash>` y avisa a quien lo hizo. Vercel: producción = `main`, y `dev` queda como preview para que todos vean la app integrada.
Si los conflictos se vuelven frecuentes en la primera hora, cambia a ramas por persona y merges cada 30 min.

- **Cada 90 min: checkpoint de 10 min.** Cada IA/persona dice: qué terminó, qué bloquea, qué solicita. Tú actualizas OWNERSHIP (estado, solicitudes).
- **Merges frecuentes**, no al final. Orden de merge recomendado: Z8 → Z7 → Z1 → Z4 → Z3 → Z2 → Z5 → Z6. Tras cada merge: `npm run build` y abrir la app.
- Si un PR no compila o rompe `main`: **se revierte (`git revert`)**, no se parchea a ciegas.
- Resuelve los conflictos tú. Regla: **nunca borrar el código de otro para que compile**; conservar ambos y ajustar.

---

## 7. Checklist de revisión de un PR (2 minutos)

- [ ] ¿Solo toca archivos de su zona? (`git diff --stat`)
- [ ] ¿Compila (`npm run build`)?
- [ ] ¿Usa componentes y tokens (sin hex ni colores de Tailwind por defecto)?
- [ ] ¿Hay secrets, `.env` o `console.log` en el diff?
- [ ] ¿Respeta los contratos (firmas)?
- [ ] ¿Cubre cargando / vacío / error?
- [ ] ¿Las SOLICITUDES DE CAMBIO pendientes están anotadas?
- [ ] ¿Se ve bien a 1366×768?

---

## 8. Conflictos y fallos típicos

| Problema | Acción |
|---|---|
| Dos IAs tocaron el mismo archivo | Revierte lo de la que no era dueña; reasigna el cambio por SOLICITUD |
| Una IA pide un tipo/tabla/ruta nueva | Hazlo tú (Z0/Z7) y avisa por el canal del equipo |
| Una IA inventó otro componente de UI | Que use el de `ui/`; si falta, lo crea Z8 |
| Gemini lenta o con límite | El fallback de Z4 debe cubrirlo; verifica que se activa |
| n8n no responde | Usar el video de respaldo; confirmar que el webhook y el secreto coinciden |
| Una key se filtró | Rotarla ya (Supabase / Google AI Studio) y avisar al equipo |
| Una IA ignora las reglas | Reinicia su sesión con el prompt de arranque (sección 3) |

---

## 9. Demo (guion de 4–5 minutos)

1. Login con el usuario demo.
2. Inicio: ruta de aprendizaje, progreso, búho.
3. Lección "Variables": explicación → animación → **3D** → quiz → "explícame con tus palabras" → **feedback de la IA**.
4. English: historia interactiva y palabra clicable.
5. Comunidad: buscar "Singleton" → sin resultados → **solicitar ayuda** → mostrar el **correo** que llega al creador (n8n) → notificación de respuesta.
6. Cierre: "Aprender tecnología deja de ser memorizar y pasa a ser comprender, demostrar y compartir."

Antes de presentar: video de respaldo grabado, usuario demo probado en el link de Vercel, datos de prueba cargados, API keys con cuota, internet alterno (datos del celular).