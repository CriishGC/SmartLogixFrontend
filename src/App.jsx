import { useState, useEffect } from "react"
import "./styles/App.css"
import LoginPage from "./pages/Login"
import RegisterPage from "./pages/Register" // <-- 1. Importa tu página de registro aquí
import DashboardLayout from "./layout/DashboardLayout"
import AppRouter from "./router/AppRouter"
import { useAuth } from "./hooks/useAuth"

function App() {
  const { isLogin, user, loginSuccess, logout } = useAuth()
  // Estado para forzar actualización de vista si cambia el hash manualmente
  const [currentHash, setCurrentHash] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => setCurrentHash(window.location.hash)
    window.addEventListener("hashchange", handleHashChange)
    return () => window.removeEventListener("hashchange", handleHashChange)
  }, [])

  function handleLoginSucces() {
    if (!window.location.hash || window.location.hash === "#/registro") {
      window.location.hash = "#/inventory"
    }
    loginSuccess()
  }

  // 2. Lógica para usuarios NO logueados (Rutas públicas)
  if (!isLogin) {
    if (currentHash === "#/registro") {
      return <RegisterPage />
    }
    return <LoginPage handleLoginSucces={handleLoginSucces} />
  }

  // Rutas privadas
  return (
    <DashboardLayout user={user} onLogout={logout}>
      <AppRouter />
    </DashboardLayout>
  )
}

export default App