// ===== Capa Utils: traduce los estados del backend a etiquetas amigables =====
// No cambia el backend; solo mejora como se MUESTRAN los estados.

// Estados de pedido (OrderStatus del backend).
const ORDER_LABELS = {
    PENDING: { label: "Pendiente", tone: "neutral" },
    APPROVED: { label: "Aprobado", tone: "ok" },
    SHIPMENT_REQUESTED: { label: "Procesado", tone: "ok" },
    REJECTED: { label: "Rechazado", tone: "warn" },
    FAILED: { label: "Sin envio", tone: "error" }
};

// Estados de envio (ShipmentStatus del backend).
const SHIPMENT_LABELS = {
    PLANNED: { label: "Planificado", tone: "neutral" },
    PICKED_UP: { label: "Retirado", tone: "info" },
    IN_TRANSIT: { label: "En transito", tone: "info" },
    DELIVERED: { label: "Entregado", tone: "ok" }
};

export function orderStatus(value) {
    return ORDER_LABELS[value] || { label: value || "-", tone: "neutral" };
}

export function shipmentStatus(value) {
    return SHIPMENT_LABELS[value] || { label: value || "-", tone: "neutral" };
}
