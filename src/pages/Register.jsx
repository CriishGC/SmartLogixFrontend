import { useState } from "react"
import { register } from "../service/authService"
import Alert from "../components/Alert"

function RegisterPage({ onBackToLogin }) {
    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage] = useState("")
    const [msgType, setMsgType] = useState("error") // Puede ser "error" o "success"
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()
        setMessage("")
        setLoading(true)
        try {
            const response = await register({ username, email, password })
            setMsgType("success")
            setMessage(response.message || "Usuario registrado exitosamente. Volviendo al login...")
            
            // Limpiar campos
            setUsername("")
            setEmail("")
            setPassword("")
            
            // Volver automáticamente a la pantalla de Login después de 3 segundos
            setTimeout(() => {
                onBackToLogin()
            }, 3000)
            
        } catch (error) {
            setMsgType("error")
            setMessage(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="login-screen">
            <div className="login-card">
                <h1>SmartLogix</h1>
                <p className="login-subtitle">Crear nueva cuenta</p>

                <form onSubmit={handleSubmit}>
                    <label>
                        Usuario
                        <input 
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Ej: jperez" 
                            autoComplete="username" 
                        />
                    </label>
                    <label>
                        Correo Electrónico
                        <input 
                            type="email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="jperez@correo.com" 
                            autoComplete="email" 
                        />
                    </label>
                    <label>
                        Contraseña
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Mínimo 6 caracteres" 
                            autoComplete="new-password" 
                        />
                    </label>

                    <button type="submit" disabled={loading}>
                        {loading ? "Registrando..." : "Registrarse"}
                    </button>

                    {message && <Alert type={msgType} message={message} />}
                </form>

                <div className="login-hint" style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                    <span>¿Ya tienes una cuenta? </span>
                    <a 
                        href="#" 
                        onClick={(e) => { e.preventDefault(); onBackToLogin(); }} 
                        style={{ color: '#2563eb', textDecoration: 'underline', cursor: 'pointer', fontWeight: '500' }}
                    >
                        Inicia sesión aquí
                    </a>
                </div>
            </div>
        </main>
    )
}

export default RegisterPage