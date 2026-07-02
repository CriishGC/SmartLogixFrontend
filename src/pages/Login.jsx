import { useState } from "react"
import { login, saveLoginSession } from "../service/authService"
import Alert from "../components/Alert"
import RegisterPage from "./Register"

function LoginPage({ handleLoginSucces }) {
    const [credential, setCredential] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")
    const [loading, setLoading] = useState(false)
    const [showRegister, setShowRegister] = useState(false) // Estado para alternar pantallas

    // Si el usuario quiere registrarse, renderizamos el componente RegisterPage
    if (showRegister) {
        return <RegisterPage onBackToLogin={() => setShowRegister(false)} />
    }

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
                        Usuario o Correo
                        <input value={credential}
                            onChange={(e) => setCredential(e.target.value)}
                            placeholder="admin o admin@correo.com" autoComplete="username" />
                    </label>
                    <label>
                        Contraseña
                        <input type="password" value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="admin123" autoComplete="current-password" />
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading ? "Ingresando..." : "Iniciar sesion"}
                    </button>

                    <Alert type="error" message={message} />
                </form>

                <div className="login-hint" style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    <div style={{ textAlign: 'center' }}>
                        <span>¿No tienes cuenta? </span>
                        <a 
                            href="#" 
                            onClick={(e) => { e.preventDefault(); setShowRegister(true); }} 
                            style={{ color: '#2563eb', textDecoration: 'underline', cursor: 'pointer', fontWeight: 'bold' }}
                        >
                            Regístrate aquí
                        </a>
                    </div>
                    
                    <div style={{ paddingTop: '10px', borderTop: '1px solid #e5e7eb' }}>
                        <strong>Usuarios de prueba:</strong>
                        <span style={{ display: 'block', marginTop: '4px' }}>admin / admin123</span>
                        <span style={{ display: 'block' }}>usuario / user123</span>
                        <span style={{ display: 'block' }}>bodeguero / bodega123</span>
                    </div>
                </div>
            </div>
        </main>
    )
}

export default LoginPage