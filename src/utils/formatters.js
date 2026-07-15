// ===== Capa Utils: funciones puras de formateo reutilizables =====

export function formatCurrency(value) {
    if (value === null || value === undefined || isNaN(Number(value))) return "-"
    return new Intl.NumberFormat("es-CL", {
        style: "currency",
        currency: "CLP",
        maximumFractionDigits: 0
    }).format(Number(value))
}

export function formatDateTime(value) {
    if (!value) return "-"
    const date = new Date(value)
    if (isNaN(date.getTime())) return value
    return date.toLocaleString("es-CL")
}

export function formatDate(value) {
    if (!value) return "-"
    const date = new Date(value)
    if (isNaN(date.getTime())) return value
    return date.toLocaleDateString("es-CL")
}
