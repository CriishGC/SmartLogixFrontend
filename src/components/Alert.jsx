// ===== Capa Components: mensaje reutilizable de exito/error =====
function Alert({ type = "ok", message }) {
    if (!message) return null
    return <p className={`alert alert-${type}`}>{message}</p>
}

export default Alert
