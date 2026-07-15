import { useState } from "react";

import {
    getShipment,
    getShipmentRoute,
    createShipment,
    updateShipment,
    deleteShipment,
    updateShipmentStatus,
    SHIPMENT_STATUSES
} from "../service/shipmentService";

import {
    getOrders,
    updateOrderShipment
} from "../service/orderService";

import { useFetch } from "../hooks/useFetch";
import { formatDate } from "../utils/formatters";
import { shipmentStatus } from "../utils/statusLabels";
import Alert from "../components/Alert";
import DataTable from "../components/DataTable";
import Badge from "../components/Badge";
import FormField from "../components/FormField";
import ShipmentMap from "../components/ShipmentMap";
import { getSaveUser } from "../service/authService";

const EMPTY_FORM = {
    orderNumber: "",
    customerUsername: "",
    destinationAddress: "",
    totalUnits: 1
};

function ShipmentsPage() {
    const user = getSaveUser();
    const isNormalUser = ["USER", "ROLE_USER", "CLIENTE", "ROLE_CLIENTE"]
        .includes(user?.role || "");
    const { data: shipments, loading, error, reload } = useFetch(getShipment);
    const { data: orders } = useFetch(getOrders);

    const [form, setForm] = useState(EMPTY_FORM);
    const [editingTrackingCode, setEditingTrackingCode] = useState(null);
    const [statusByCode, setStatusByCode] = useState({});
    const [message, setMessage] = useState("");
    const [actionError, setActionError] = useState("");
    const [selectedRoute, setSelectedRoute] = useState(null);
    const [loadingRoute, setLoadingRoute] = useState(false);

    const isEditing = Boolean(editingTrackingCode);

    function handleFieldChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

    function resetForm() {
        setForm(EMPTY_FORM);
        setEditingTrackingCode(null);
    }

    function startEdit(shipment) {
        setMessage("");
        setActionError("");
        setEditingTrackingCode(shipment.trackingCode);

        setForm({
            orderNumber: shipment.orderNumber || "",
            customerUsername: shipment.customerUsername || "",
            destinationAddress: shipment.destinationAddress || "",
            totalUnits: shipment.totalUnits || 1
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setActionError("");

        try {
            if (isEditing) {
                const updated = await updateShipment(editingTrackingCode, form);
                setMessage(`Envio ${updated.trackingCode} actualizado correctamente`);
            } else {
                const created = await createShipment(form);

                await updateOrderShipment(
                    created.orderNumber,
                    created.trackingCode,
                    created.status
                );

                const s = shipmentStatus(created.status);
                setMessage(`Envio creado. Tracking: ${created.trackingCode} | Estado: ${s.label}`);
            }

            resetForm();
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleDelete(trackingCode) {
        setMessage("");
        setActionError("");

        try {
            await deleteShipment(trackingCode);
            setMessage(`Envio ${trackingCode} eliminado correctamente`);

            if (editingTrackingCode === trackingCode) {
                resetForm();
            }

            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleStatusChange(trackingCode, orderNumber) {
        setMessage("");
        setActionError("");

        const newStatus = statusByCode[trackingCode];

        if (!newStatus) {
            setActionError("Selecciona un estado para actualizar");
            return;
        }

        try {
            await updateShipmentStatus(trackingCode, newStatus);

            if (orderNumber) {
                await updateOrderShipment(orderNumber, trackingCode, newStatus);
            }

            setMessage(`Envio ${trackingCode} actualizado a ${shipmentStatus(newStatus).label}`);
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleViewRoute(trackingCode) {
        setActionError("");
        setLoadingRoute(true);

        try {
            const route = await getShipmentRoute(trackingCode);
            if (route.mapStatus !== "AVAILABLE") {
                throw new Error(
                    route.mapError || "La ruta todavia no esta disponible."
                );
            }
            setSelectedRoute(route);
        } catch (err) {
            setSelectedRoute(null);
            setActionError(err.message);
        } finally {
            setLoadingRoute(false);
        }
    }

    const columns = [
        { key: "trackingCode", label: "Tracking" },
        { key: "orderNumber", label: "Pedido (orden)" },
        ...(!isNormalUser ? [{ key: "customerUsername", label: "Usuario" }] : []),
        { key: "destinationAddress", label: "Destino", render: (s) => s.destinationAddress || "-" },
        { key: "totalUnits", label: "Unidades", render: (s) => s.totalUnits || "-" },
        { key: "carrier", label: "Transportista" },
        { key: "routeCode", label: "Ruta" },
        {
            key: "distanceKm",
            label: "Distancia",
            render: (s) => s.distanceKm != null ? `${s.distanceKm} km` : "-"
        },
        {
            key: "estimatedDurationMinutes",
            label: "Duracion",
            render: (s) => s.estimatedDurationMinutes != null
                ? `${s.estimatedDurationMinutes} min`
                : "-"
        },
        {
            key: "estimatedDeliveryDate",
            label: "Entrega est.",
            render: (s) => formatDate(s.estimatedDeliveryDate)
        },
        {
            key: "status",
            label: "Estado",
            render: (s) => {
                const st = shipmentStatus(s.status);
                return <Badge tone={st.tone}>{st.label}</Badge>;
            }
        },
        {
            key: "actions",
            label: "Acciones",
            render: (s) => (
                <div className="row-actions">
                    <button
                        className="btn-map"
                        onClick={() => handleViewRoute(s.trackingCode)}
                        disabled={loadingRoute}
                    >
                        Ver mapa
                    </button>

                    {!isNormalUser && (
                        <>
                            <select
                                value={statusByCode[s.trackingCode] || ""}
                                onChange={(e) =>
                                    setStatusByCode((prev) => ({
                                        ...prev,
                                        [s.trackingCode]: e.target.value
                                    }))
                                }
                            >
                                <option value="">-- estado --</option>
                                {SHIPMENT_STATUSES.map((status) => (
                                    <option key={status} value={status}>
                                        {shipmentStatus(status).label}
                                    </option>
                                ))}
                            </select>

                            <button onClick={() => handleStatusChange(s.trackingCode, s.orderNumber)}>
                                Aplicar
                            </button>

                            <button className="btn-secondary" onClick={() => startEdit(s)}>
                                Editar
                            </button>

                            <button className="btn-danger" onClick={() => handleDelete(s.trackingCode)}>
                                Eliminar
                            </button>
                        </>
                    )}
                </div>
            )
        }
    ];

    return (
        <main className="page">
            <header className="page-header">
                <h1>{isNormalUser ? "Mis envios" : "Envios"}</h1>
                <p>{isNormalUser
                    ? "Seguimiento privado de tus pedidos"
                    : "Gestion de envios del microservicio shipment-service"}</p>
            </header>

            <p className="info-note">
                {isNormalUser
                    ? "Solo puedes ver el seguimiento y mapa de los pedidos asociados a tu usuario."
                    : "Aqui puedes crear envios, editar sus datos y actualizar su estado."}
            </p>

            <Alert type="ok" message={message} />
            <Alert type="error" message={actionError || error} />

            {loadingRoute && (
                <p className="info-note">Cargando ruta de OpenStreetMap...</p>
            )}

            {selectedRoute && (
                <ShipmentMap
                    route={selectedRoute}
                    onClose={() => setSelectedRoute(null)}
                />
            )}

            {!isNormalUser && <section className="card">
                <h2>{isEditing ? `Editar envio ${editingTrackingCode}` : "Crear envio manual"}</h2>

                <form className="form-grid" onSubmit={handleSubmit}>
                    <label>
                        Pedido (orden)
                        <select
                            value={form.orderNumber}
                            onChange={(e) => {
                                const selectedOrder = orders.find(
                                    (o) => o.orderNumber === e.target.value
                                );
                            
                                console.log("PEDIDO SELECCIONADO:", selectedOrder);
                            
                                setForm((prev) => ({
                                    ...prev,
                                    orderNumber: e.target.value,
                                    customerUsername: selectedOrder?.customerUsername || "",
                                
                                    // Prueba varios nombres posibles
                                    destinationAddress:
                                        selectedOrder?.shippingAddress ||
                                        selectedOrder?.destinationAddress ||
                                        selectedOrder?.address ||
                                        selectedOrder?.customerAddress ||
                                        "",
                                
                                    totalUnits:
                                        selectedOrder?.lines?.reduce(
                                            (sum, line) => sum + Number(line.quantity || 0),
                                            0
                                        ) || 1
                                }));
                            }}
                        >
                            <option value="">-- Selecciona pedido --</option>
                        
                            {orders.map((o) => (
                                <option
                                    key={o.orderNumber}
                                    value={o.orderNumber}
                                >
                                    {o.orderNumber} ({orderLabel(o)})
                                </option>
                            ))}
                        </select>
                    </label>

                    <FormField
                        label="Direccion o coordenadas de destino"
                        value={form.destinationAddress}
                        onChange={(v) => handleFieldChange("destinationAddress", v)}
                        placeholder="Av. Providencia 1234, Santiago o -33.45, -70.66"
                    />

                    <FormField
                        label="Unidades totales"
                        type="number"
                        min="1"
                        value={form.totalUnits}
                        onChange={(v) => handleFieldChange("totalUnits", v)}
                    />

                    <div className="form-actions">
                        <button type="submit">
                            {isEditing ? "Actualizar envio" : "Crear envio"}
                        </button>

                        {isEditing && (
                            <button type="button" className="btn-secondary" onClick={resetForm}>
                                Cancelar
                            </button>
                        )}
                    </div>
                </form>
            </section>}

            <section className="card">
                <div className="card-head">
                    <h2>{isNormalUser ? "Seguimiento de mis pedidos" : "Envios registrados"}</h2>
                    <button className="btn-secondary" onClick={reload}>Refrescar</button>
                </div>

                <DataTable
                    columns={columns}
                    data={shipments}
                    rowKey="trackingCode"
                    loading={loading}
                    emptyMessage="No hay envios registrados."
                />
            </section>
        </main>
    );
}

function orderLabel(order) {
    return order.status || "";
}

export default ShipmentsPage;
