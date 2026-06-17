import { useState } from "react"
import { register } from "../service/authService"
import Alert from "../components/Alert"

function RegisterPage() {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")
    const [isSuccess, setIsSuccess] = useState(false)
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage("")
        setIsSuccess(false)
        setLoading(true)
        try {
            await register({ username, email, password })
            setIsSuccess(true)
            setMessage("¡Registro exitoso!.")
            // Limpiar formulario
            setUsername("")
            setEmail("")
            setPassword("")
        } catch (error) {
            setMessage(error.message || "Error al registrar usuario")
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-screen">
            <div className="login-card">
                <h1>Registro</h1>
                <p className="login-subtitle">Crea tu cuenta en SmartLogix</p>

                <form onSubmit={handleSubmit}>
                    <label>
                        Usuario
                        <input value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Ej. nuevo_usuario" autoComplete="username" />
                    </label>
                    
                    <label>
                        Email
                        <input type="email" value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="correo@ejemplo.com" autoComplete="email" />
                    </label>

                    <label>
                        Contraseña
                        <input type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Mínimo 6 caracteres" autoComplete="new-password" />
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading ? "Registrando..." : "Crear cuenta"}
                    </button>

                    {message && <Alert type={isSuccess ? "success" : "error"} message={message} />}
                </form>

                <div style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9rem' }}>
                    <span>¿Ya tienes cuenta? </span>
                    <a href="#/" style={{ color: '#0056b3', textDecoration: 'none', fontWeight: 'bold' }}>
                        Iniciar sesión
                    </a>
                </div>
            </div>
        </main>
    )
}

export default RegisterPage