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

    const requestedRoute =
        ROUTES.find((r) => r.key === current) ||
        ROUTES.find((r) => r.key === DEFAULT_ROUTE)

    const route =
        isNormalUser &&
        requestedRoute.key !== "order" &&
        requestedRoute.key !== "shipment" &&
        requestedRoute.key !== "points" &&
        requestedRoute.key !== "store"
            ? ROUTES.find((r) => r.key === "store")
            : requestedRoute
    
    const PageElement = route.element
    return <PageElement />
}

export default AppRouter
