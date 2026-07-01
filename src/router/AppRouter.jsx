// ===== Capa Router: resuelve la ruta actual y renderiza su pagina =====
import { useRouter } from "../hooks/useRouter"
import { ROUTES, DEFAULT_ROUTE } from "./routes"

function AppRouter({ user }) {
    const role = user?.role || ""

    const isNormalUser =
        role === "USER" ||
        role === "ROLE_USER" ||
        role === "CLIENTE" ||
        role === "ROLE_CLIENTE"

    const current = useRouter(isNormalUser ? "store" : DEFAULT_ROUTE)

    let route =
        ROUTES.find((r) => r.key === current) ||
        ROUTES.find((r) => r.key === DEFAULT_ROUTE)

    if (
        isNormalUser &&
        route.key !== "order" &&
        route.key !== "points" &&
        route.key !== "store"
    ) {
        window.location.hash = "#/store"
    
        route = ROUTES.find(
            (r) => r.key === "store"
        )
    }
    
    const PageElement = route.element
    return <PageElement />
}

export default AppRouter