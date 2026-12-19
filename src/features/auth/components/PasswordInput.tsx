import { useState } from "react"
import { Input } from "../../../components/ui/Input"
import type { InputProps } from "../../../components/ui/Input"

type PasswordInputProps = Omit<InputProps, "type" | "rightIcon">

export function PasswordInput(props: PasswordInputProps) {
  const [visible, setVisible] = useState(false)

  return (
    <Input
      {...props}
      type={visible ? "text" : "password"}
      rightIcon={(
        <button
          type="button"
          aria-label={visible ? "Ocultar contrase?a" : "Mostrar contrase?a"}
          aria-pressed={visible}
          onClick={() => setVisible((current) => !current)}
          className="rounded-sm text-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <svg
            aria-hidden="true"
            className="size-[18px]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {visible ? (
              <>
                <path d="M3 3l18 18" />
                <path d="M10.6 6.2A10.8 10.8 0 0 1 12 6c6.1 0 9.5 6 9.5 6a16 16 0 0 1-3.2 3.8M6.2 6.7C3.7 8.4 2.5 12 2.5 12s3.4 6 9.5 6c1 0 1.9-.2 2.8-.5" />
                <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
              </>
            ) : (
              <>
                <path d="M2.5 12s3.4-6 9.5-6 9.5 6 9.5 6-3.4 6-9.5 6-9.5-6-9.5-6Z" />
                <circle cx="12" cy="12" r="3" />
              </>
            )}
          </svg>
        </button>
      )}
    />
  )
}
