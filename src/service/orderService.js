import {
    getOrdersRequest,
    getOrderByNumberRequest,
    createOrderRequest,
    updateOrderRequest,
    deleteOrderRequest,
    updateOrderShipmentRequest
} from "../api/orderApi";

import { getRequiredAuthorizationHeader } from "./authService";

export async function getOrders() {
    const authorizationHeader = getRequiredAuthorizationHeader();

    return getOrdersRequest(authorizationHeader);
}

export async function getOrderByNumber(orderNumber) {
    const cleanNumber = orderNumber?.trim();

    if (!cleanNumber) {
        throw new Error("El numero de orden es obligatorio");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return getOrderByNumberRequest(cleanNumber, authorizationHeader);
}

export async function createOrder(orderData) {
    const payload = buildOrderPayload(orderData);
    const authorizationHeader = getRequiredAuthorizationHeader();

    return createOrderRequest(payload, authorizationHeader);
}

export async function updateOrder(orderNumber, orderData) {
    const cleanNumber = orderNumber?.trim();

    if (!cleanNumber) {
        throw new Error("El numero de orden es obligatorio");
    }

    const payload = buildOrderPayload(orderData);
    const authorizationHeader = getRequiredAuthorizationHeader();

    return updateOrderRequest(cleanNumber, payload, authorizationHeader);
}

export async function deleteOrder(orderNumber) {
    const cleanNumber = orderNumber?.trim();

    if (!cleanNumber) {
        throw new Error("El numero de orden es obligatorio");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return deleteOrderRequest(cleanNumber, authorizationHeader);
}

export async function updateOrderShipment(orderNumber, trackingCode, shipmentStatus) {
    const authorizationHeader = getRequiredAuthorizationHeader();

    return updateOrderShipmentRequest(
        orderNumber.trim(),
        trackingCode.trim(),
        shipmentStatus.trim(),
        authorizationHeader
    );
}

function buildOrderPayload({
    customerUsername,
    customerName,
    customerEmail,
    shippingAddress,
    shippingCost,
    lines
}) {
    const cleanCustomerUsername = customerUsername?.trim().toLowerCase();
    const cleanName = customerName?.trim();
    const cleanEmail = customerEmail?.trim();
    const cleanAddress = shippingAddress?.trim();
    const parsedShippingCost = Number(shippingCost ?? 0);

    if (!cleanCustomerUsername) {
        throw new Error("Usuario dueño es obligatorio");
    }

    if (!cleanName || !cleanEmail || !cleanAddress) {
        throw new Error("Nombre, email y direccion del cliente son obligatorios");
    }

    if (!Number.isFinite(parsedShippingCost) || parsedShippingCost < 0) {
        throw new Error("El costo de envio debe ser un numero mayor o igual a cero");
    }

    const selectedLines = (lines || []).filter((line) => line.sku?.trim());

    if (selectedLines.length === 0) {
        throw new Error("Debe agregar al menos una linea con SKU y cantidad");
    }

    const validLines = selectedLines.map((line) => {
        const quantity = Number(line.quantity);
        const unitPrice = Number(line.unitPrice);

        if (!Number.isInteger(quantity) || quantity < 1) {
            throw new Error(
                `La cantidad del producto ${line.sku} debe ser mayor a cero`
            );
        }

        if (!Number.isFinite(unitPrice) || unitPrice <= 0) {
            throw new Error(
                `El producto ${line.sku} no tiene un precio válido. Revísalo en Inventario.`
            );
        }

        return {
            sku: line.sku.trim(),
            quantity,
            unitPrice
        };
    });

    return {
        customerUsername: cleanCustomerUsername,
        customerName: cleanName,
        customerEmail: cleanEmail,
        shippingAddress: cleanAddress,
        shippingCost: parsedShippingCost,
        lines: validLines
    };
}