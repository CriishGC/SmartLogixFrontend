import { useState } from "react"

import { login, saveLoginSession } from "../service/authService"
import Alert from "../components/Alert"

function LoginPage({ handleLoginSucces }) {
    const [credential, setCredential] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage("")
        setLoading(true)
        try {
            const response = await login({ credential, password })
            saveLoginSession(response)
            handleLoginSucces()
        } catch (error) {
            setMessage(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-screen">
            <div className="login-card">
                <h1>SmartLogix</h1>
                <p className="login-subtitle">Plataforma de Gestion Logistica</p>

                <form onSubmit={handleSubmit}>
                    <label>
                        Usuario
                        <input value={credential}
                            onChange={(e) => setCredential(e.target.value)}
                            placeholder="admin" autoComplete="username" />
                    </label>
                    <label>
                        Contrasena
                        <input type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="admin123" autoComplete="current-password" />
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading ? "Ingresando..." : "Iniciar sesion"}
                    </button>

                    {/*Enlace para ir al registro */}
                    <div style={{ marginTop: '15px', textAlign: 'center', fontSize: '0.9rem' }}>
                        <span>Registrate aqui </span>
                        <a href="#/registro" style={{ color: '#0056b3', textDecoration: 'none', fontWeight: 'bold' }}>
                            Regístrate aquí
                        </a>
                    </div>

                    <Alert type="error" message={message} />
                </form>

                <div className="login-hint">
                    <strong>Usuarios de prueba:</strong>
                    <span>admin / admin123</span>
                    <span>usuario / user123</span>
                    <span>bodeguero / bodega123</span>
                </div>
            </div>
        </main>
    )
}

export default LoginPage