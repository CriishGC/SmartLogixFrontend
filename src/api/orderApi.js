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
export function updateOrderShipmentRequest(orderNumber, trackingCode, shipmentStatus, authorizationHeader) {
    return httpRequest(
        `/api/orders/${orderNumber}/shipment?trackingCode=${encodeURIComponent(trackingCode)}&shipmentStatus=${encodeURIComponent(shipmentStatus)}`,
        {
            method: "PATCH",
            headers: {
                Authorization: authorizationHeader
            }
        }
    )
}

