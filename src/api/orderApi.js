import { httpRequest } from "./httpClient"

// El API mantiene aislada la ruta del recurso de ordenes.

export function getOrdersRequest(authorizationHeader) {
    return httpRequest("/api/orders", {
        headers: { Authorization: authorizationHeader }
    })
}

export function getOrderByNumberRequest(orderNumber, authorizationHeader) {
    return httpRequest(`/api/orders/${orderNumber}`, {
        headers: { Authorization: authorizationHeader }
    })
}

export function createOrderRequest(order, authorizationHeader) {
    return httpRequest("/api/orders", {
        method: "POST",
        headers: { Authorization: authorizationHeader },
        body: JSON.stringify(order)
    })
}
<<<<<<< HEAD

export function updateOrderRequest(orderNumber, order, authorizationHeader) {
    return httpRequest(`/api/orders/${orderNumber}`, {
        method: "PUT",
        headers: { Authorization: authorizationHeader },
        body: JSON.stringify(order)
    })
}

export function deleteOrderRequest(orderNumber, authorizationHeader) {
    return httpRequest(`/api/orders/${orderNumber}`, {
        method: "DELETE",
        headers: { Authorization: authorizationHeader }
    })
}
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
