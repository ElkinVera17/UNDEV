import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../../../components/ui/Button"
import { Input } from "../../../components/ui/Input"
import { AuthLayout } from "../components/AuthLayout"
import { PasswordInput } from "../components/PasswordInput"
import { useAuth } from "../AuthProvider"

export function RegisterPage() {
  const { signUp } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmation, setConfirmation] = useState("")
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError("")
    setMessage("")
    if (password !== confirmation) {
      setError("Las contrase?as no coinciden.")
      return
    }

    setLoading(true)
    try {
      const hasSession = await signUp(email.trim(), password)
      if (hasSession) navigate("/", { replace: true })
      else setMessage("Cuenta creada. Revisa tu correo para confirmar el registro y luego inicia sesi?n.")
    } catch {
      setError("No pudimos crear la cuenta. Verifica los datos e int?ntalo otra vez.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Crear cuenta"
      subtitle="Empieza a aprender explicando lo que entiendes"
      footer={<>?Ya tienes cuenta? <Link className="font-extrabold text-primary hover:underline" to="/login">Inicia sesi?n <span aria-hidden="true">?</span></Link></>}
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <Input label="Correo electr?nico" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@correo.com" />
        <PasswordInput label="Contrase?a" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Al menos 8 caracteres" hint="Usa una contrase?a de 8 caracteres o m?s." />
        <PasswordInput label="Confirma tu contrase?a" autoComplete="new-password" required minLength={8} value={confirmation} onChange={(event) => setConfirmation(event.target.value)} placeholder="Escr?bela otra vez" />
        {error && <p className="text-sm font-bold text-error" role="alert">{error}</p>}
        {message && <p className="text-sm font-bold text-success" role="status">{message}</p>}
        <Button type="submit" size="lg" loading={loading} className="w-full normal-case tracking-normal">
          Crear mi cuenta
        </Button>
      </form>
    </AuthLayout>
  )
}
