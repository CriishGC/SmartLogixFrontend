import { httpRequest } from "./httpClient"

// El API solo conoce los endpoints del inventario y como enviar los datos.
// No aplica reglas de negocio (eso vive en el service).

export function getInventoryRequest(authorizationHeader) {
    return httpRequest("/api/inventory/items", {
        headers: { Authorization: authorizationHeader }
    })
}

export function getInventoryBySkuRequest(sku, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}`, {
        headers: { Authorization: authorizationHeader }
    })
}

export function createInventoryRequest(item, authorizationHeader) {
    return httpRequest("/api/inventory/items", {
        method: "POST",
        headers: { Authorization: authorizationHeader },
        body: JSON.stringify(item)
    })
}

<<<<<<< HEAD
export function updateInventoryRequest(sku, item, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}`, {
        method: "PUT",
        headers: { Authorization: authorizationHeader },
        body: JSON.stringify(item)
    })
}

export function deleteInventoryRequest(sku, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}`, {
        method: "DELETE",
        headers: { Authorization: authorizationHeader }
    })
}

=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
export function checkAvailabilityRequest(sku, quantity, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}/availability?quantity=${quantity}`, {
        headers: { Authorization: authorizationHeader }
    })
}

export function reserveStockRequest(sku, quantity, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}/reserve?quantity=${quantity}`, {
        method: "PATCH",
        headers: { Authorization: authorizationHeader }
    })
}

export function releaseStockRequest(sku, quantity, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}/release?quantity=${quantity}`, {
        method: "PATCH",
        headers: { Authorization: authorizationHeader }
    })
}

export function dispatchStockRequest(sku, quantity, authorizationHeader) {
    return httpRequest(`/api/inventory/items/${sku}/dispatch?quantity=${quantity}`, {
        method: "PATCH",
        headers: { Authorization: authorizationHeader }
    })
}
