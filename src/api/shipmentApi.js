import { httpRequest } from "./httpClient"

// El API mantiene aislada la ruta del recurso de envios.

export function getShipmentRequest(authorizationHeader) {
    return httpRequest("/api/shipments", {
        headers: { Authorization: authorizationHeader }
    })
}

export function getShipmentByTrackingRequest(trackingCode, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}`, {
        headers: { Authorization: authorizationHeader }
    })
}

export function createShipmentRequest(shipment, authorizationHeader) {
    return httpRequest("/api/shipments", {
        method: "POST",
        headers: { Authorization: authorizationHeader },
        body: JSON.stringify(shipment)
    })
}

<<<<<<< HEAD
export function updateShipmentRequest(trackingCode, shipment, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}`, {
        method: "PUT",
        headers: { Authorization: authorizationHeader },
        body: JSON.stringify(shipment)
    })
}

export function deleteShipmentRequest(trackingCode, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}`, {
        method: "DELETE",
        headers: { Authorization: authorizationHeader }
    })
}

=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
export function updateShipmentStatusRequest(trackingCode, status, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}/status?value=${status}`, {
        method: "PATCH",
        headers: { Authorization: authorizationHeader }
    })
}
