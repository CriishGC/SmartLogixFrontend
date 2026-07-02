import {
    requestInterceptor,
    responseInterceptor,
    errorInterceptor,
    formatResponse
} from "../middleware/httpMiddleware"

const API_URL_BASE = "http://localhost:8080"

// Centraliza la comunicacion HTTP y delega logging/tiempos/errores al middleware.
export async function httpRequest(path, options = {}) {
    const { startTime } = requestInterceptor(path, options)

    try {
        const response = await fetch(`${API_URL_BASE}${path}`, {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        })

        responseInterceptor(path, response, startTime)

        const text = await response.text()
        const data = text ? JSON.parse(text) : null

        if (!response.ok) {
            throw new Error(data?.message || "Error en la solicitud al backend")
        }

        return formatResponse(data)
    } catch (error) {
        errorInterceptor(path, error)
        throw error
    }
}

export { API_URL_BASE }
