UNDEV — Sistema de diseño (leer antes de crear cualquier UI)

Estilo: oscuro, sobrio, tecnológico. Fondo casi negro azulado, superficies apenas más claras, bordes finos, un único acento verde menta. Poco morado (solo detalles mínimos). Dueño de los tokens: Z0. Dueño de los componentes de ui/: Z8. Nadie más los modifica.

Los hex de abajo son la propuesta inicial basada en el mockup. Si el equipo define otros, se cambian solo en globals.css (Z0) y en esta tabla; el resto del código no cambia porque usa tokens.

1. Dónde va esto

src/styles/globals.css (Tailwind v4). Pegar tal cual:

css
@import "tailwindcss";

@theme {
  /* Fondos y superficies */
  --color-bg: #070d14;
  --color-surface: #0d1722;
  --color-surface-2: #122030;
  --color-border: #1b2b3a;

  /* Acento principal */
  --color-accent: #2de38f;
  --color-accent-hover: #26c97e;
  --color-accent-soft: rgb(45 227 143 / 0.12);
  --color-on-accent: #04130c;

  /* Texto */
  --color-text: #e6f0f5;
  --color-muted: #7c93a3;

  /* Estados */
  --color-success: #2de38f;
  --color-warning: #f5b94a;
  --color-danger: #f0626b;
  --color-info: #5ab6f5;

  /* Detalle secundario (uso mínimo) */
  --color-violet: #8b7cf6;

  /* Tipografía, radios, sombras */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --radius-card: 1rem;
  --radius-control: 0.75rem;
  --shadow-glow: 0 0 24px rgb(45 227 143 / 0.25);
}

html, body, #root { height: 100%; }
body {
  background: var(--color-bg);
  color: var(--color-text);
  font-family: var(--font-sans);
}

Esto habilita clases: bg-bg, bg-surface, bg-surface-2, border-border, text-text, text-muted, bg-accent, text-on-accent, bg-accent-soft, text-danger, rounded-card, rounded-control, shadow-glow, etc.

2. A qué se asigna cada color
Token	Uso	NO usar para
bg	Fondo de página	cards
surface	Cards, sidebar, header, inputs	fondo de página
surface-2	Hover de cards, elementos anidados, chips inactivos	texto
border	Bordes de cards/inputs, divisores	énfasis
accent	Botón primario, ítem activo del sidebar, progreso, enlaces, nodo activo de la ruta	fondos grandes
accent-soft	Fondo de badges y ítem activo, resaltados suaves	texto
on-accent	Texto/icono SOBRE accent (siempre oscuro, para contraste)	cualquier otra cosa
text	Texto principal y títulos	texto secundario
muted	Descripciones, placeholders, metadatos, iconos inactivos	títulos
success	Respuesta correcta, lección completada	decoración
warning	Racha, avisos, dificultad media	errores
danger	Errores, respuesta incorrecta, acciones destructivas	decoración
info	Mensajes informativos, tips	acciones principales
violet	Un icono o badge puntual (ej. "Reto IA"). Nunca fondos ni botones	botones, fondos

Regla de oro: un solo acento por pantalla. Si dudas, surface + border + texto muted.

3. Tipografía, espacio y forma
Fuente: Inter (cargar en index.html). Títulos font-semibold/font-bold; cuerpo font-normal.
Tamaños: título de página text-2xl/text-3xl; título de card text-lg font-semibold; cuerpo text-sm/text-base; metadatos text-xs text-muted.
Espaciado: escala de 4 px de Tailwind. Padding de card p-5 o p-6; separación entre cards gap-4/gap-6.
Radios: cards rounded-card; botones/inputs rounded-control; avatares y chips rounded-full.
Bordes: siempre border border-border. Sombras solo shadow-glow en el elemento activo/principal (CTA, nodo actual de la ruta).
Iconos: lucide-react, tamaño 18–20 px, color text-muted o text-accent si está activo.
Contenedor de contenido: max-w-6xl mx-auto, responsive. Debe verse bien en 1366×768 (proyector) y en laptop.
4. Catálogo de componentes (reutilizar SIEMPRE)

Todos en src/components/ui/ salvo indicación. Si falta uno, SOLICITUD DE CAMBIO a Z8.

Componente	Props clave	Uso
Button	variant: primary | secondary | ghost | danger, size, loading, leftIcon	Toda acción. primary = bg-accent text-on-accent
Card	padded?, interactive?	Contenedor base de toda sección
Input / Textarea	label, error, hint	Todo formulario
Badge	tone: accent | success | warning | danger | neutral	Etiquetas, estados
ProgressBar	value (0-100)	Progreso lineal
ProgressRing	value, label	Progreso circular (home)
Modal	open, onClose, title	Diálogos
Tabs	items, value, onChange	Cambio de vistas dentro de una página
Skeleton	className	Estado de carga
Avatar	name, src?, size	Usuarios
shared/EmptyState	title, description, action?, usa Mascot	Sin datos
shared/Mascot	mood: happy | thinking | celebrate, size	El búho
shared/PageHeader	title, subtitle, actions?	Encabezado de cada página
shared/ConfirmDialog	open, onConfirm, onCancel, message	Confirmaciones

Nodo de la ruta de aprendizaje (estados): completado (verde con check), actual (verde con glow), bloqueado (surface-2 + candado, texto muted).

5. Estados obligatorios en toda pantalla
Cargando: Skeleton, nunca pantalla en blanco.
Vacío: EmptyState con el búho y una acción.
Error: mensaje en text-danger + botón "Reintentar". Nunca mostrar errores técnicos al usuario.
Éxito: feedback breve (Badge o toast simple en success).
6. Mascota: el búho
Es el búho del mockup UNDEV: capucha, ojos grandes, tablet con </>. Ningún otro animal.
Archivos en public/images/mascot/ (happy.png, thinking.png, celebrate.png). Se usa solo mediante <Mascot />.
Dónde aparece: bienvenida en Inicio, al completar una lección (celebrate), mientras la IA evalúa (thinking), estados vacíos.
Dónde NO: no en cada pantalla, no gigante tapando contenido, no en el sidebar.
7. Layout general
AppLayout: sidebar fijo a la izquierda (Inicio, Aprender, English, Comunidad, Perfil), header con buscador y avatar, contenido a la derecha.
Páginas públicas: /, /login, /register. Protegidas: todo bajo /app/*.
Sidebar: ítem activo con bg-accent-soft text-accent; inactivos text-muted hover:bg-surface-2.
No agregar ítems al sidebar sin aprobación de Z0.
8. Prohibido

Hex o rgb() en componentes · colores por defecto de Tailwind (bg-purple-500, text-gray-400, bg-slate-900…) · fondos morados · gradientes llamativos · estilos inline de color · segundas versiones de Button/Card/Input · mascotas distintas al búho · emojis como iconos de interfaz (usar lucide).