import { useState } from "react"
import { register } from "../service/authService"
import Alert from "../components/Alert"

function RegisterPage({ onGoToLogin }) {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState({ text: "", type: "" })
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage({ text: "", type: "" })
        setLoading(true)
        try {
            await register({ username, email, password })
            setMessage({ text: "Registro exitoso. Puedes iniciar sesion.", type: "ok" })
            setTimeout(() => {
                onGoToLogin()
            }, 2000)
        } catch (error) {
            setMessage({ text: error.message, type: "error" })
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-screen">
            <div className="login-card">
                <h1>SmartLogix</h1>
                <p className="login-subtitle">Registro de Nuevo Usuario</p>

                <form onSubmit={handleSubmit}>
                    <label>
                        Usuario
                        <input value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="nuevo_usuario" autoComplete="username" />
                    </label>
                    <label>
                        Correo Electronico
                        <input type="email" value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="correo@ejemplo.com" autoComplete="email" />
                    </label>
                    <label>
                        Contrasena
                        <input type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="contrasena123" autoComplete="new-password" />
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading ? "Registrando..." : "Registrar"}
                    </button>

                    <button type="button" className="btn-secondary" onClick={onGoToLogin} style={{ marginTop: "10px" }}>
                        Volver al Login
                    </button>

                    {message.text && <Alert type={message.type} message={message.text} />}
                </form>
            </div>
        </main>
    )
}

export default RegisterPage