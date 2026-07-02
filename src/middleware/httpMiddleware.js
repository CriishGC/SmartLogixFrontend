// ===== Capa Middleware =====
// Intercepta las peticiones y respuestas HTTP del frontend.
// Responsabilidades (segun el diagrama de arquitectura):
//  - Registrar accesos no autorizados (401 / 403).
//  - Medir y registrar los tiempos de respuesta.
//  - Registrar los codigos de respuesta y los errores de las solicitudes.
//  - Interceptar las respuestas del backend para formatear la data.

// Interceptor de peticion: se ejecuta ANTES de enviar la solicitud.
export function requestInterceptor(path, options) {
    const method = options.method || "GET"
    const startTime = performance.now()
    console.debug(`[HTTP] -> ${method} ${path}`)
    return { startTime }
}

// Interceptor de respuesta: se ejecuta DESPUES de recibir la respuesta.
export function responseInterceptor(path, response, startTime) {
    const elapsedMs = Math.round(performance.now() - startTime)
    console.debug(`[HTTP] <- ${response.status} ${path} (${elapsedMs} ms)`)

    if (response.status === 401 || response.status === 403) {
        console.warn(`[HTTP] Acceso no autorizado en ${path}`)
    }
    return { elapsedMs }
}

// Interceptor de errores: centraliza el registro de fallos.
export function errorInterceptor(path, error) {
    console.error(`[HTTP] Error en ${path}: ${error.message}`)
}

// Formatea/normaliza la respuesta cruda del backend antes de devolverla.
export function formatResponse(data) {
    return data
}
