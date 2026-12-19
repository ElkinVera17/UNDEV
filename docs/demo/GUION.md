# Guion de la demo · UNDEV

Material para armar la presentación con Gemini. Cada diapositiva indica qué captura usar
(las capturas viven en `docs/demo/capturas/`).

## Diapositiva 1 · Portada
- **UNDEV** · Aprende. Comprende. Explícalo.
- Equipo: Angel Rodriguez · JH · Elkin Vera
- ESPE · Santo Domingo · Hackathon
- Captura: `01-login.png` (fondo o costado)

## Diapositiva 2 · El problema
- Aprender a programar se reduce a memorizar sintaxis y responder tests.
- Los cursos pasivos (video + pregunta-respuesta) no demuestran comprensión.
- Idea guía: *si no puedes explicarlo con tus palabras, no lo entendiste.*

## Diapositiva 3 · La propuesta
- UNDEV convierte la lección en una experiencia:
  **explicación visual → decisión interactiva → reto → "explícame" → IA que retroalimenta.**
- Aprendemos viendo e interactuando, no solo respondiendo.
- No enseñamos un lenguaje: enseñamos fundamentos.
- Captura: `02-home.png`

## Diapositiva 4 · Ruta de aprendizaje
- Ruta estilo juego con progreso real.
- Captura: `03-aprender-ruta.png`
- Puntos a decir: 3 lecciones, nodo actual con pulso, progreso guardado.

## Diapositiva 5 · Lección: explicación + animación 2D
- Explicación sin código + animación interactiva (variable como caja, bucle como cinta).
- Captura: `04-leccion-animacion.png`

## Diapositiva 6 · Interactúa: decisión if/else (2D + 3D)
- El usuario elige un camino y ve la consecuencia; la tarjeta voltea en 3D.
- Captura: `05-decision-3d.png`

## Diapositiva 7 · "Explícamelo" con IA
- El usuario explica con sus palabras; Gemini evalúa comprensión y retroalimenta.
- Si el puntaje es bajo, la app le pide explicarlo otra vez.
- Captura: `06-evaluacion-ia.png`

## Diapositiva 8 · Cómo está hecho
- React 19 · TypeScript · Vite · Tailwind 4 · Motion
- Supabase: auth, tablas con RLS, Edge Function `evaluate-answer`
- Gemini (3.5 Flash Lite) con evaluación local de respaldo si falla
- n8n para el correo al creador en solicitudes de ayuda
- Arquitectura por features, trabajo en ramas por persona

## Diapositiva 9 · Lo que sigue
- Inglés interactivo (palabras clicables)
- Comunidad: feed, likes y solicitud de ayuda con n8n
- Progreso y racha guardados en Supabase

## Diapositiva 10 · Cierre
> "Aprender tecnología deja de ser memorizar y pasa a ser comprender, demostrar y compartir."

---

## Guion hablado (4–5 minutos)

1. **Problema (30 s):** "Todos hemos visto cursos donde apruebas el test y a la semana no sabes explicar nada."
2. **Idea (30 s):** "En UNDEV la prueba no es un test: es que lo expliques. Si puedes explicarlo, lo entendiste."
3. **Demo en vivo o capturas (2–3 min):** ruta → lección variables → animación → decisión if/else → explícame con IA.
4. **Tecnología (30 s):** una frase por pieza (React, Supabase, Gemini, n8n).
5. **Cierre (15 s):** la frase final.
