// ===== Capa Layout: barra lateral de navegacion =====
import { useRouter } from "../hooks/useRouter"
import { ROUTES, DEFAULT_ROUTE } from "../router/routes"

function Sidebar({ user, onLogout }) {
    const current = useRouter(DEFAULT_ROUTE)

    const role = user?.role || ""
    const isNormalUser =
        role === "USER" ||
        role === "ROLE_USER" ||
        role === "CLIENTE" ||
        role === "ROLE_CLIENTE"

    const visibleRoutes = isNormalUser
        ? ROUTES.filter(
            (route) =>
                route.key === "store" ||
                route.key === "order" ||
                route.key === "shipment" ||
                route.key === "points"
        )
        : ROUTES.filter(
            (route) => 
                route.key !== "store" && 
                route.key !== "points"
        )

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <h2>SmartLogix</h2>
                <span>Dashboard</span>
            </div>

            <nav className="sidebar-nav">
                {visibleRoutes.map((route) => (
                    <a
                        key={route.key}
                        href={route.hash}
                        className={current === route.key ? "nav-link active" : "nav-link"}
                    >
                        {route.label}
                    </a>
                ))}
            </nav>

            <div className="sidebar-footer">
                {user && (
                    <div className="user-box">
                        <strong>{user.username}</strong>
                        <span>{user.role}</span>
                    </div>
                )}
                <button className="btn-secondary" onClick={onLogout}>
                    Cerrar sesion
                </button>
            </div>
        </aside>
    )
}

export default Sidebar
