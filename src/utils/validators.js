// ===== Capa Utils: validadores puros reutilizables =====

export function isNotBlank(value) {
    return Boolean(value && String(value).trim())
}

export function isPositive(value) {
    return Number(value) > 0
}

export function isNonNegative(value) {
    return Number(value) >= 0
}
