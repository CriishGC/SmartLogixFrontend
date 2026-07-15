import { httpRequest } from "./httpClient"

// El API mantiene aislada la ruta del recurso de envios.

export function getShipmentRequest(authorizationHeader) {
    return httpRequest("/api/shipments", {
        headers: {
            Authorization: authorizationHeader
        }
    })
}

export function getShipmentByTrackingRequest(trackingCode, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}`, {
        headers: {
            Authorization: authorizationHeader
        }
    })
}

export function getShipmentRouteRequest(trackingCode, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}/route`, {
        headers: {
            Authorization: authorizationHeader
        }
    })
}

export function createShipmentRequest(shipment, authorizationHeader) {
    return httpRequest("/api/shipments", {
        method: "POST",
        headers: {
            Authorization: authorizationHeader,
            "Content-Type": "application/json"
        },
        body: JSON.stringify(shipment)
    })
}

export function updateShipmentRequest(trackingCode, shipment, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}`, {
        method: "PUT",
        headers: {
            Authorization: authorizationHeader,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            orderNumber: shipment.orderNumber,
            customerUsername: shipment.customerUsername,
            destinationAddress: shipment.destinationAddress,
            totalUnits: Number(shipment.totalUnits)
        })
    })
}

export function deleteShipmentRequest(trackingCode, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}`, {
        method: "DELETE",
        headers: {
            Authorization: authorizationHeader
        }
    })
}

export function updateShipmentStatusRequest(trackingCode, status, authorizationHeader) {
    return httpRequest(`/api/shipments/${trackingCode}/status?value=${status}`, {
        method: "PATCH",
        headers: {
            Authorization: authorizationHeader
        }
    })
}
