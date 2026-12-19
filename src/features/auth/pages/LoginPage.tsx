import { useState, type FormEvent } from "react"
import { Link, useNavigate } from "react-router-dom"
import { Button } from "../../../components/ui/Button"
import { Input } from "../../../components/ui/Input"
import { AuthLayout } from "../components/AuthLayout"
import { PasswordInput } from "../components/PasswordInput"
import { useAuth } from "../AuthProvider"

export function LoginPage() {
  const { signIn } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setLoading(true)
    setError("")
    try {
      await signIn(email.trim(), password)
      navigate("/", { replace: true })
    } catch {
      setError("No pudimos iniciar sesi?n. Revisa tu correo y contrase?a e int?ntalo otra vez.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout
      title="Iniciar sesi?n"
      subtitle="Contin?a tu camino en UNDEV"
      footer={<>?A?n no tienes cuenta? <Link className="font-extrabold text-primary hover:underline" to="/register">Reg?strate <span aria-hidden="true">?</span></Link></>}
    >
      <form className="flex flex-col gap-5" onSubmit={handleSubmit}>
        <Input label="Correo electr?nico" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} placeholder="tu@correo.com" />
        <PasswordInput label="Contrase?a" autoComplete="current-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tu contrase?a" />
        {error && <p className="text-sm font-bold text-error" role="alert">{error}</p>}
        <Button type="submit" size="lg" loading={loading} className="w-full normal-case tracking-normal">
          Entrar a mi cuenta
        </Button>
      </form>
    </AuthLayout>
  )
}
