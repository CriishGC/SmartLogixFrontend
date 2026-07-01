// ===== Capa Components: etiqueta de estado reutilizable con color por tono =====
function Badge({ children, tone = "neutral" }) {
    return <span className={`badge badge-${tone}`}>{children}</span>;
}

export default Badge;
