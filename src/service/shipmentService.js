import {
    getShipmentRequest,
    getShipmentByTrackingRequest,
    getShipmentRouteRequest,
    createShipmentRequest,
    updateShipmentRequest,
    deleteShipmentRequest,
    updateShipmentStatusRequest
} from "../api/shipmentApi"
import { getRequiredAuthorizationHeader } from "./authService"

export const SHIPMENT_STATUSES = ["PLANNED", "PICKED_UP", "IN_TRANSIT", "DELIVERED"]

export async function getShipment() {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getShipmentRequest(authorizationHeader)
}

export async function getShipmentByTracking(trackingCode) {
    const cleanCode = trackingCode?.trim()
    if (!cleanCode) {
        throw new Error("El codigo de tracking es obligatorio")
    }
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getShipmentByTrackingRequest(cleanCode, authorizationHeader)
}

export async function getShipmentRoute(trackingCode) {
    const cleanCode = trackingCode?.trim()
    if (!cleanCode) {
        throw new Error("El codigo de tracking es obligatorio")
    }

    const authorizationHeader = getRequiredAuthorizationHeader()
    return getShipmentRouteRequest(cleanCode, authorizationHeader)
}

export async function createShipment({ orderNumber, customerUsername, destinationAddress, totalUnits }) {
    const cleanOrder = orderNumber?.trim()
    const cleanCustomerUsername = customerUsername?.trim().toLowerCase()
    const cleanAddress = destinationAddress?.trim()

    if (!cleanOrder || !cleanCustomerUsername || !cleanAddress) {
        throw new Error("Orden, usuario propietario y direccion son obligatorios")
    }

    const units = Number(totalUnits) >= 1 ? Number(totalUnits) : 1

    const authorizationHeader = getRequiredAuthorizationHeader()
    return createShipmentRequest({
        orderNumber: cleanOrder,
        customerUsername: cleanCustomerUsername,
        destinationAddress: cleanAddress,
        totalUnits: units
    }, authorizationHeader)
}

export async function updateShipment(trackingCode, { orderNumber, customerUsername, destinationAddress, totalUnits }) {
    const cleanCode = trackingCode?.trim()
    const cleanOrder = orderNumber?.trim()
    const cleanCustomerUsername = customerUsername?.trim().toLowerCase()
    const cleanAddress = destinationAddress?.trim()

    if (!cleanCode || !cleanOrder || !cleanCustomerUsername || !cleanAddress) {
        throw new Error("Tracking, orden, usuario propietario y direccion son obligatorios")
    }

    const units = Number(totalUnits) >= 1 ? Number(totalUnits) : 1
    const authorizationHeader = getRequiredAuthorizationHeader()

    return updateShipmentRequest(cleanCode, {
        orderNumber: cleanOrder,
        customerUsername: cleanCustomerUsername,
        destinationAddress: cleanAddress,
        totalUnits: units
    }, authorizationHeader)
}

export async function deleteShipment(trackingCode) {
    const cleanCode = trackingCode?.trim()

    if (!cleanCode) {
        throw new Error("El codigo de tracking es obligatorio")
    }

    const authorizationHeader = getRequiredAuthorizationHeader()
    return deleteShipmentRequest(cleanCode, authorizationHeader)
}

export async function updateShipmentStatus(trackingCode, status) {
    if (!SHIPMENT_STATUSES.includes(status)) {
        throw new Error("Estado de envio no valido")
    }

    const cleanCode = trackingCode?.trim()

    if (!cleanCode) {
        throw new Error("El codigo de tracking es obligatorio")
    }

    const authorizationHeader = getRequiredAuthorizationHeader()
    return updateShipmentStatusRequest(cleanCode, status, authorizationHeader)
}
