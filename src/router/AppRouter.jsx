// ===== Capa Router: resuelve la ruta actual y renderiza su pagina =====
import { useRouter } from "../hooks/useRouter"
import { ROUTES, DEFAULT_ROUTE } from "./routes"

function AppRouter() {
    const current = useRouter(DEFAULT_ROUTE)
    const route =
        ROUTES.find((r) => r.key === current) ||
        ROUTES.find((r) => r.key === DEFAULT_ROUTE)

    const PageElement = route.element
    return <PageElement />
}

export default AppRouter
