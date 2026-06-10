import {
    getOrdersRequest,
    getOrderByNumberRequest,
<<<<<<< HEAD
    createOrderRequest,
    updateOrderRequest,
    deleteOrderRequest
=======
    createOrderRequest
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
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
<<<<<<< HEAD


export async function updateOrder(orderNumber, orderData) {
    const cleanNumber = orderNumber?.trim()
    if (!cleanNumber) {
        throw new Error("El numero de orden es obligatorio")
    }
    const payload = buildOrderPayload(orderData)
    const authorizationHeader = getRequiredAuthorizationHeader()
    return updateOrderRequest(cleanNumber, payload, authorizationHeader)
}

export async function deleteOrder(orderNumber) {
    const cleanNumber = orderNumber?.trim()
    if (!cleanNumber) {
        throw new Error("El numero de orden es obligatorio")
    }
    const authorizationHeader = getRequiredAuthorizationHeader()
    return deleteOrderRequest(cleanNumber, authorizationHeader)
}

function buildOrderPayload({ customerName, customerEmail, shippingAddress, lines }) {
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

    return {
        customerName: cleanName,
        customerEmail: cleanEmail,
        shippingAddress: cleanAddress,
        lines: validLines
    }
}
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
