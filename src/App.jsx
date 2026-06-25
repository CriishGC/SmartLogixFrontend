import { useState } from "react"
import "./styles/App.css"
import LoginPage from "./pages/Login"
import RegisterPage from "./pages/Register"
import DashboardLayout from "./layout/DashboardLayout"
import AppRouter from "./router/AppRouter"
import { useAuth } from "./hooks/useAuth"

function App() {
  const { isLogin, user, loginSuccess, logout } = useAuth()
  const [currentView, setCurrentView] = useState("login")

  function handleLoginSucces() {
    loginSuccess()
  }

  if (!isLogin) {
    if (currentView === "register") {
      return <RegisterPage onGoToLogin={() => setCurrentView("login")} />
    }
    return <LoginPage handleLoginSucces={handleLoginSucces} onGoToRegister={() => setCurrentView("register")} />
  }

  return (
    <DashboardLayout user={user} onLogout={logout}>
      <AppRouter user={user} />
    </DashboardLayout>
  )
}

export default App