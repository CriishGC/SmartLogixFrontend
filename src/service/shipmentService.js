import {
    getShipmentRequest,
    getShipmentByTrackingRequest,
    createShipmentRequest,
<<<<<<< HEAD
    updateShipmentRequest,
    deleteShipmentRequest,
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    updateShipmentStatusRequest
} from "../api/shipmentApi"
import { getRequiredAuthorizationHeader } from "./authService"

// Estados validos definidos en el backend (ShipmentStatus).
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

// El backend exige totalUnits >= 1, asi que si no se especifica usamos 1 por defecto.
export async function createShipment({ orderNumber, destinationAddress, totalUnits }) {
    const cleanOrder = orderNumber?.trim()
    const cleanAddress = destinationAddress?.trim()

    if (!cleanOrder || !cleanAddress) {
        throw new Error("Numero de orden y direccion de destino son obligatorios")
    }

    const units = Number(totalUnits) >= 1 ? Number(totalUnits) : 1

    const authorizationHeader = getRequiredAuthorizationHeader()
    return createShipmentRequest({
        orderNumber: cleanOrder,
        destinationAddress: cleanAddress,
        totalUnits: units
    }, authorizationHeader)
}

<<<<<<< HEAD
export async function updateShipment(trackingCode, { orderNumber, destinationAddress, totalUnits }) {
    const cleanCode = trackingCode?.trim()
    const cleanOrder = orderNumber?.trim()
    const cleanAddress = destinationAddress?.trim()

    if (!cleanCode || !cleanOrder || !cleanAddress) {
        throw new Error("Tracking, numero de orden y direccion de destino son obligatorios")
    }

    const units = Number(totalUnits) >= 1 ? Number(totalUnits) : 1
    const authorizationHeader = getRequiredAuthorizationHeader()
    return updateShipmentRequest(cleanCode, {
        orderNumber: cleanOrder,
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

=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
export async function updateShipmentStatus(trackingCode, status) {
    if (!SHIPMENT_STATUSES.includes(status)) {
        throw new Error("Estado de envio no valido")
    }
    const authorizationHeader = getRequiredAuthorizationHeader()
    return updateShipmentStatusRequest(trackingCode, status, authorizationHeader)
}
