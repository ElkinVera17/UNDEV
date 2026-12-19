import { useState } from "react"
import { ArrowRight, CheckCircle, WarningCircle } from "@phosphor-icons/react"
import {
  Avatar,
  Badge,
  Button,
  Dialog,
  Input,
  Progress,
  Skeleton,
  Tabs,
  Textarea,
  Toaster,
  Tooltip,
  toast,
} from "../components/ui"
import {
  CircularProgress,
  EmptyState,
  ErrorState,
  FeedbackBlock,
  Footer,
  Header,
  HelpRequestCard,
  LessonCard,
  LoadingState,
  Mascot,
  MobileTabBar,
  PageHeader,
  PathNode,
  ProgressBar,
  ResourceCard,
  Sidebar,
  StatCard,
  StreakChip,
  ThemeToggle,
  XpChip,
} from "../components/shared"
import { MASCOT_NAME } from "../lib/constants"

function Section({ id, title, description, children }: { id: string; title: string; description?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="flex flex-col gap-4 scroll-mt-20">
      <div>
        <h2 className="text-2xl font-black text-foreground">{title}</h2>
        {description && <p className="mt-1 text-sm text-muted">{description}</p>}
      </div>
      <div className="rounded-card border-2 border-border bg-surface p-5">{children}</div>
    </section>
  )
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b-2 border-border py-4 last:border-b-0 md:flex-row md:items-center md:justify-between">
      <span className="text-xs font-extrabold uppercase tracking-wide text-muted">{label}</span>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  )
}

export function UiKitPage() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [tab, setTab] = useState("programacion")
  const [message, setMessage] = useState("")

  return (
    <div className="flex flex-col gap-10 pb-16">
      <PageHeader
        eyebrow="FUENTE VISUAL DE VERDAD"
        title="Kit de interfaz UNDEV"
        description="Tokens, componentes y estados reutilizables. Usa estos componentes en lugar de escribir estilos propios."
        actions={<ThemeToggle />}
      />

      <nav aria-label="Secciones del kit" className="flex flex-wrap gap-2 rounded-card border-2 border-border bg-surface p-3">
        {[
          ["tokens", "Tokens"], ["botones", "Botones"], ["formularios", "Formularios"],
          ["feedback", "Feedback"], ["shared", "Componentes shared"], ["toasts", "Toasts"],
        ].map(([id, label]) => (
          <a key={id} href={`#${id}`} className="rounded-input border-2 border-border px-3 py-2 text-xs font-extrabold uppercase text-muted hover:border-primary hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">{label}</a>
        ))}
      </nav>

      <Section id="tokens" title="Tokens de diseño" description="Tema oscuro por defecto; añade la clase .light a <html> para el tema claro.">
        <div className="flex flex-col gap-6">
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-wide text-muted">Colores</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
              {[
                ["background", "bg-background"], ["surface", "bg-surface"], ["elevated", "bg-elevated"],
                ["primary", "bg-primary"], ["secondary", "bg-secondary"], ["accent", "bg-accent"],
                ["success", "bg-success"], ["warning", "bg-warning"], ["error", "bg-error"], ["info", "bg-info"],
                ["módulo inglés", "bg-module-english"], ["módulo comunidad", "bg-module-community"],
              ].map(([label, cls]) => (
                <div key={label} className="flex flex-col gap-2">
                  <div className={`h-12 rounded-input border-2 border-border ${cls}`} aria-hidden="true" />
                  <span className="text-xs font-bold text-foreground">{label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-6">
            {[
              ["Nunito 900 — Títulos", "font-sans text-2xl font-black"],
              ["Nunito 800 — Botones", "font-sans text-lg font-extrabold"],
              ["Nunito 400 — Texto", "font-sans text-base"],
              ["JetBrains Mono — Código", "font-mono text-base"],
            ].map(([label, cls]) => <p key={label} className={cls}>{label}</p>)}
          </div>
          <div className="flex flex-wrap gap-3">
            <Badge tone="primary">Primary</Badge>
            <Badge tone="secondary">Secondary</Badge>
            <Badge tone="accent">Accent</Badge>
            <Badge tone="success">Success</Badge>
            <Badge tone="warning">Warning</Badge>
            <Badge tone="error">Error</Badge>
            <Badge tone="info">Info</Badge>
            <Badge tone="muted">Muted</Badge>
          </div>
          <div className="flex flex-wrap gap-6">
            <div className="h-12 w-40 rounded-input border-2 border-border bg-elevated" aria-label="Radio input 12" />
            <div className="h-12 w-40 rounded-button border-2 border-border bg-elevated" aria-label="Radio botón 16" />
            <div className="h-12 w-40 rounded-card border-2 border-border bg-elevated" aria-label="Radio card 20" />
            <div className="h-12 w-40 rounded-card border-2 border-primary bg-primary/10 shadow-glow" aria-label="Sombra glow violeta" />
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <StreakChip days={12} />
            <XpChip xp={2480} />
            <Avatar name="Ana Mendoza" />
          </div>
          <div>
            <p className="mb-3 text-xs font-extrabold uppercase tracking-wide text-muted">
              Mascota ({MASCOT_NAME}) — una sola imagen, animación por expresión
            </p>
            <div className="flex flex-wrap items-end gap-6">
              <Mascot expression="happy" size="sm" />
              <Mascot expression="thinking" size="sm" />
              <Mascot expression="celebrating" size="sm" />
              <Mascot expression="confused" size="sm" />
            </div>
          </div>
        </div>
      </Section>

      <Section id="botones" title="Botones" description="48px de alto, mayúsculas, peso 800 y borde inferior 3D.">
        <Row label="Variantes">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="danger">Danger</Button>
        </Row>
        <Row label="Tamaños">
          <Button size="sm">Pequeño</Button>
          <Button size="md">Mediano</Button>
          <Button size="lg">Grande</Button>
        </Row>
        <Row label="Estados">
          <Button loading>Cargando</Button>
          <Button disabled>Deshabilitado</Button>
          <Button leftIcon={<CheckCircle size={18} weight="bold" />}>Con ícono</Button>
          <Button rightIcon={<ArrowRight size={18} weight="bold" />}>Siguiente</Button>
        </Row>
      </Section>

      <Section id="formularios" title="Formularios y sobrecapas" description="Inputs, textarea con envío, pestañas y diálogo accesible.">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-4">
            <Input label="Correo electrónico" placeholder="ana@undev.ec" type="email" hint="Solo usa tu correo institucional." />
            <Input label="Contraseña" placeholder="Mínimo 8 caracteres" type="password" error="La contraseña es demasiado corta." />
            <Input label="Buscar concepto" placeholder="Ej. closures" leftIcon={<span className="text-sm">⌕</span>} />
            <Textarea
              label="Haz tu pregunta"
              placeholder="Cuéntanos qué intentaste y dónde te atascaste..."
              onSend={() => toast.success("Pregunta enviada", "La comunidad ya puede verla.")}
              sendDisabled={!message}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-4">
            <Tabs
              tabs={[
                { id: "programacion", label: "Programación", content: <p className="text-sm text-muted">Rutas de JavaScript, Python y lógica.</p> },
                { id: "ingles", label: "Inglés", content: <p className="text-sm text-muted">Vocabulario técnico y conversación.</p> },
                { id: "comunidad", label: "Comunidad", content: <p className="text-sm text-muted">Preguntas y explicaciones de estudiantes.</p> },
              ]}
              value={tab}
              onChange={setTab}
            />
            <div className="flex flex-wrap items-center gap-3">
              <Tooltip content="Más información sobre tu progreso"><Button variant="outline">Pasa el cursor aquí</Button></Tooltip>
              <Button variant="outline" onClick={() => setDialogOpen(true)}>Abrir diálogo</Button>
            </div>
            <div className="flex flex-col gap-2"><Skeleton variant="text" /><Skeleton variant="text" className="w-2/3" /><Skeleton variant="rect" className="h-20" /></div>
            <Progress value={72} label="Lecciones completadas" showValue />
          </div>
        </div>
        <Dialog
          open={dialogOpen}
          onClose={() => setDialogOpen(false)}
          title="Confirmar entrega"
          description="Tu explicación será visible para la comunidad."
          footer={<><Button variant="ghost" onClick={() => setDialogOpen(false)}>Cancelar</Button><Button onClick={() => { setDialogOpen(false); toast.success("Explicación publicada") }}>Confirmar</Button></>}
        >
          <p className="text-sm text-muted">¿Estás seguro de que quieres publicar esta explicación ahora?</p>
        </Dialog>
      </Section>

      <Section id="feedback" title="Estados de carga, error y feedback" description="Componentes para cada resultado sin estilos nuevos.">
        <div className="flex flex-col gap-5">
          <LoadingState label="Cargando lecciones..." cards={2} />
          <ErrorState onRetry={() => toast.info("Reintentando...")} />
          <div className="grid gap-4 md:grid-cols-3">
            <FeedbackBlock kind="understood" title="Lo entendiste">Tu explicación usa ejemplos claros.</FeedbackBlock>
            <FeedbackBlock kind="confused" title="Necesitas repasar">Vuelve a ver la lección sobre alcance.</FeedbackBlock>
            <FeedbackBlock kind="improve" title="A mejorar">Añade un ejemplo con arrays.</FeedbackBlock>
          </div>
          <EmptyState
            title="Todavía no hay recursos guardados"
            description="Guarda tus videos y guías favoritas para encontrarlos rápido."
            actionLabel="Explorar recursos"
            onAction={() => toast.info("Abriendo recursos")}
          />
        </div>
      </Section>

      <Section id="shared" title="Componentes compartidos" description="Tarjetas, nodos de ruta, cabeceras y navegación con datos de ejemplo.">
        <div className="flex flex-col gap-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <LessonCard module="programming" title="Arrays y objetos" description="Guarda y transforma colecciones de datos." duration="10 min" progress={60} icon={<span aria-hidden="true">⌘</span>} />
            <ResourceCard id="r1" title="Guía de fetch en JavaScript" description="Peticiones HTTP desde cero con ejemplos reales." module="programming" type="guia" duration="8 min" />
            <HelpRequestCard id="h2" title="¿Cómo uso useMemo sin sobreoptimizar?" author="Lucía Torres" status="pending" createdAt="Hace 20 min" module="programming" replies={0} showTimeline />
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <PathNode title="Variables y tipos" status="completed" index={1} />
            <PathNode title="Funciones" description="Parámetros, retorno y alcance." status="current" index={2} onClick={() => toast.info("Abriendo lección")} />
            <PathNode title="Proyecto final" description="Construye tu primera app." status="project" onClick={() => toast.info("Abriendo proyecto")} />
            <PathNode title="Patrones avanzados" status="locked" index={4} />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <StatCard variant="progress" label="Ruta de inglés" value={45} helper="9 de 20 lecciones" />
            <StatCard variant="streak" label="Racha actual" value={12} helper="¡Sigue así!" />
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <CircularProgress value={68} label="Progreso de ruta" />
            <ProgressBar value={82} label="Precisión en ejercicios" showValue tone="success" className="max-w-64" />
            <PageHeader title="Encabezado de ejemplo" description="Úsalo en cada pantalla." module="community" />
          </div>
          <div className="overflow-hidden rounded-card border-2 border-border">
            <div className="border-b-2 border-border"><Header streakDays={12} xp={2480} userName="Ana Mendoza" /></div>
            <div className="flex"><div className="hidden md:block"><Sidebar /></div><div className="hidden p-6 md:block"><MobileTabBar className="static border-0" /></div></div>
            <Footer />
          </div>
        </div>
      </Section>

      <Section id="toasts" title="Toasts" description="Mensajes semánticos con ícono Phosphor, borde de 4px y 4 segundos de duración.">
        <Row label="Disparadores">
          <Button variant="primary" onClick={() => toast.success("Lección completada", "Ganaste 50 XP.")}>Success</Button>
          <Button variant="secondary" onClick={() => toast.error("No se pudo guardar", "Revisa tu conexión.")}>Error</Button>
          <Button variant="outline" onClick={() => toast.info("Nueva lección disponible", "Ya puedes continuar tu ruta.")}>Info</Button>
          <Button variant="danger" onClick={() => toast.warning("Racha en riesgo", "Completa una lección hoy.")}>Warning</Button>
        </Row>
        <div className="mt-3 flex items-center gap-2 text-xs text-muted"><WarningCircle size={14} aria-hidden="true" /> El <Toaster /> se monta una sola vez en AppLayout.</div>
      </Section>
    </div>
  )
}
