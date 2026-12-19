import { PaperPlaneRight } from "@phosphor-icons/react"
import { Button } from "../../../components/ui/Button"
import { Textarea } from "../../../components/ui/Textarea"
import { MAX_ANSWER_LENGTH, MIN_ANSWER_LENGTH } from "../api"

export type ExplainFormProps = {
  answer: string
  onAnswerChange: (value: string) => void
  onSubmit: () => void
  isSubmitting: boolean
}

export function ExplainForm({ answer, onAnswerChange, onSubmit, isSubmitting }: ExplainFormProps) {
  const canSubmit = answer.trim().length >= MIN_ANSWER_LENGTH && !isSubmitting

  function handleSubmit() {
    if (canSubmit) onSubmit()
  }

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        handleSubmit()
      }}
      className="flex flex-col gap-4"
    >
      <Textarea
        label="Tu explicación"
        value={answer}
        maxLength={MAX_ANSWER_LENGTH}
        disabled={isSubmitting}
        placeholder="Una variable es como..."
        hint={`Mínimo ${MIN_ANSWER_LENGTH} caracteres. Explica como si le hablaras a alguien que empieza.`}
        onChange={(event) => onAnswerChange(event.target.value)}
        onKeyDown={(event) => {
          if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
            event.preventDefault()
            handleSubmit()
          }
        }}
      />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-semibold text-muted">
          {answer.length} / {MAX_ANSWER_LENGTH}
          <span className="hidden sm:inline"> · Ctrl+Enter para enviar</span>
        </span>
        <Button
          type="submit"
          loading={isSubmitting}
          disabled={!canSubmit}
          leftIcon={<PaperPlaneRight size={18} weight="bold" />}
        >
          Enviar explicación
        </Button>
      </div>
    </form>
  )
}
