import "./styles/App.css"
import LoginPage from "./pages/Login"
import DashboardLayout from "./layout/DashboardLayout"
import AppRouter from "./router/AppRouter"
import { useAuth } from "./hooks/useAuth"

function App() {
  const { isLogin, user, loginSuccess, logout } = useAuth()

  function handleLoginSucces() {
    if (!window.location.hash) {
      window.location.hash = "#/inventory"
    }
    loginSuccess()
  }

  if (!isLogin) {
    return <LoginPage handleLoginSucces={handleLoginSucces} />
  }

  return (
    <DashboardLayout user={user} onLogout={logout}>
      <AppRouter />
    </DashboardLayout>
  )
}

export default App
