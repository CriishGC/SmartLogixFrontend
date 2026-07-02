import {
    getInventoryRequest,
    getInventoryBySkuRequest,
    createInventoryRequest,
    updateInventoryRequest,
    deleteInventoryRequest,
    checkAvailabilityRequest,
    reserveStockRequest,
    releaseStockRequest,
    dispatchStockRequest
} from "../api/inventoryApi";

import { getRequiredAuthorizationHeader } from "./authService";
import {
    isNotBlank,
    isNonNegative,
    isPositive
} from "../utils/validators";

export async function getInventory() {
    const authorizationHeader = getRequiredAuthorizationHeader();

    return getInventoryRequest(authorizationHeader);
}

export async function getInventoryBySku(sku) {
    if (!isNotBlank(sku)) {
        throw new Error("El SKU es obligatorio");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return getInventoryBySkuRequest(sku.trim(), authorizationHeader);
}

export async function createInventory({
    sku,
    productName,
    warehouseCode,
    initialQuantity,
    reorderLevel,
    price
}) {
    if (!isNotBlank(sku) || !isNotBlank(productName) || !isNotBlank(warehouseCode)) {
        throw new Error("SKU, producto y bodega son obligatorios");
    }

    if (!isNonNegative(initialQuantity) || !isNonNegative(reorderLevel)) {
        throw new Error("Las cantidades no pueden ser negativas");
    }

    if (!isPositive(price)) {
        throw new Error("El precio debe ser mayor a cero");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return createInventoryRequest(
        {
            sku: sku.trim(),
            productName: productName.trim(),
            warehouseCode: warehouseCode.trim(),
            initialQuantity: Number(initialQuantity),
            reorderLevel: Number(reorderLevel),
            price: Number(price)
        },
        authorizationHeader
    );
}

export async function updateInventory(
    sku,
    {
        productName,
        warehouseCode,
        initialQuantity,
        reorderLevel,
        price
    }
) {
    if (!isNotBlank(sku) || !isNotBlank(productName) || !isNotBlank(warehouseCode)) {
        throw new Error("SKU, producto y bodega son obligatorios");
    }

    if (!isNonNegative(initialQuantity) || !isNonNegative(reorderLevel)) {
        throw new Error("Las cantidades no pueden ser negativas");
    }

    if (!isPositive(price)) {
        throw new Error("El precio debe ser mayor a cero");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return updateInventoryRequest(
        sku.trim(),
        {
            sku: sku.trim(),
            productName: productName.trim(),
            warehouseCode: warehouseCode.trim(),
            initialQuantity: Number(initialQuantity),
            reorderLevel: Number(reorderLevel),
            price: Number(price)
        },
        authorizationHeader
    );
}

export async function deleteInventory(sku) {
    if (!isNotBlank(sku)) {
        throw new Error("El SKU es obligatorio");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return deleteInventoryRequest(sku.trim(), authorizationHeader);
}

export async function checkAvailability(sku, quantity) {
    if (!isNotBlank(sku)) {
        throw new Error("El SKU es obligatorio");
    }

    if (Number(quantity) < 1) {
        throw new Error("La cantidad a consultar debe ser al menos 1");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return checkAvailabilityRequest(
        sku.trim(),
        Number(quantity),
        authorizationHeader
    );
}

export async function reserveStock(sku, quantity) {
    if (!isNotBlank(sku)) {
        throw new Error("El SKU es obligatorio");
    }

    if (Number(quantity) < 1) {
        throw new Error("La cantidad a reservar debe ser al menos 1");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return reserveStockRequest(
        sku.trim(),
        Number(quantity),
        authorizationHeader
    );
}

export async function releaseStock(sku, quantity) {
    if (!isNotBlank(sku)) {
        throw new Error("El SKU es obligatorio");
    }

    if (Number(quantity) < 1) {
        throw new Error("La cantidad a liberar debe ser al menos 1");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return releaseStockRequest(
        sku.trim(),
        Number(quantity),
        authorizationHeader
    );
}

export async function dispatchStock(sku, quantity) {
    if (!isNotBlank(sku)) {
        throw new Error("El SKU es obligatorio");
    }

    if (Number(quantity) < 1) {
        throw new Error("La cantidad a despachar debe ser al menos 1");
    }

    const authorizationHeader = getRequiredAuthorizationHeader();

    return dispatchStockRequest(
        sku.trim(),
        Number(quantity),
        authorizationHeader
    );
}