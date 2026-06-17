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

    const current = useRouter(isNormalUser ? "points" : DEFAULT_ROUTE)

    let route =
        ROUTES.find((r) => r.key === current) ||
        ROUTES.find((r) => r.key === DEFAULT_ROUTE)

    if (
        isNormalUser &&
        route.key !== "order" &&
        route.key !== "points"
    ) {
        window.location.hash = "#/order"
    
        route = ROUTES.find(
            (r) => r.key === "order"
        )
    }
    
    const PageElement = route.element
    return <PageElement />
}

export default AppRouter