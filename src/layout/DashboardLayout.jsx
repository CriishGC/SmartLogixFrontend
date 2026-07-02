// ===== Capa Layout: estructura general (sidebar + contenido) =====
import Sidebar from "./Sidebar"

function DashboardLayout({ user, onLogout, children }) {
    return (
        <div className="layout">
            <Sidebar user={user} onLogout={onLogout} />
            <section className="content">
                {children}
            </section>
        </div>
    )
}

export default DashboardLayout
