import {
    getOrdersRequest,
    getOrderByNumberRequest,
    createOrderRequest,
    updateOrderRequest,
    deleteOrderRequest,
    updateOrderShipmentRequest
} from "../api/orderApi"

import { getRequiredAuthorizationHeader } from "./authService"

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

export async function createOrder({
    customerUsername,
    customerName,
    customerEmail,
    shippingAddress,
    lines,
    benefitId
}) {
    const payload = buildOrderPayload({
        customerUsername,
        customerName,
        customerEmail,
        shippingAddress,
        lines,
        benefitId
    })

    const authorizationHeader = getRequiredAuthorizationHeader()

    return createOrderRequest(payload, authorizationHeader)
}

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

export async function updateOrderShipment(orderNumber, trackingCode, shipmentStatus) {
    const authorizationHeader = getRequiredAuthorizationHeader()

    return updateOrderShipmentRequest(
        orderNumber.trim(),
        trackingCode.trim(),
        shipmentStatus.trim(),
        authorizationHeader
    )
}

function buildOrderPayload({
    customerUsername,
    customerName,
    customerEmail,
    shippingAddress,
    lines,
    benefitId
}) {
    const cleanCustomerUsername = customerUsername?.trim().toLowerCase()
    const cleanName = customerName?.trim()
    const cleanEmail = customerEmail?.trim()
    const cleanAddress = shippingAddress?.trim()

    if (!cleanCustomerUsername) {
        throw new Error("Usuario dueño es obligatorio")
    }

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

    const payload = {
        customerUsername: cleanCustomerUsername,
        customerName: cleanName,
        customerEmail: cleanEmail,
        shippingAddress: cleanAddress,
        lines: validLines
    }

    if (benefitId) {
        payload.benefitId = Number(benefitId)
    }

    return payload
}