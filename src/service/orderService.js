import {
    getOrdersRequest,
    getOrderByNumberRequest,
    createOrderRequest
} from "../api/orderApi"
import { getRequiredAuthorizationHeader } from "./authService"

// El service valida sesion y reglas de negocio antes de pedir datos al backend.

export async function getOrders() {
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getOrdersRequest(authorizationHeader)
}

export async function getOrderByNumber(orderNumber) {
    const cleanNumber = orderNumber?.trim()
    if (!cleanNumber) {
        throw new Error("El numero de orden es obligatorio")
    }
    const authorizationHeader = getRequiredAuthorizationHeader()
    return getOrderByNumberRequest(cleanNumber, authorizationHeader)
}

export async function createOrder({ customerName, customerEmail, shippingAddress, lines }) {
    const cleanName = customerName?.trim()
    const cleanEmail = customerEmail?.trim()
    const cleanAddress = shippingAddress?.trim()

    if (!cleanName || !cleanEmail || !cleanAddress) {
        throw new Error("Nombre, email y direccion del cliente son obligatorios")
    }

    const validLines = (lines || [])
        .filter((line) => line.sku?.trim() && Number(line.quantity) > 0)
        .map((line) => ({
            sku: line.sku.trim(),
            quantity: Number(line.quantity),
            unitPrice: Number(line.unitPrice)
        }))

    if (validLines.length === 0) {
        throw new Error("Debe agregar al menos una linea con SKU y cantidad")
    }

    const authorizationHeader = getRequiredAuthorizationHeader()
    return createOrderRequest({
        customerName: cleanName,
        customerEmail: cleanEmail,
        shippingAddress: cleanAddress,
        lines: validLines
    }, authorizationHeader)
}
