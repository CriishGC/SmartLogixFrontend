import { useState } from "react";

import {
    getShipment,
    createShipment,
<<<<<<< HEAD
    updateShipment,
    deleteShipment,
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    updateShipmentStatus,
    SHIPMENT_STATUSES
} from "../service/shipmentService";
import { getOrders } from "../service/orderService";
import { useFetch } from "../hooks/useFetch";
import { formatDate } from "../utils/formatters";
import { shipmentStatus } from "../utils/statusLabels";
import Alert from "../components/Alert";
import DataTable from "../components/DataTable";
import Badge from "../components/Badge";
import FormField from "../components/FormField";

const EMPTY_FORM = {
    orderNumber: "",
<<<<<<< HEAD
    destinationAddress: "",
    totalUnits: 1
=======
    destinationAddress: ""
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
};

function ShipmentsPage() {
    const { data: shipments, loading, error, reload } = useFetch(getShipment);
    const { data: orders } = useFetch(getOrders);

    const [form, setForm] = useState(EMPTY_FORM);
<<<<<<< HEAD
    const [editingTrackingCode, setEditingTrackingCode] = useState(null);
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    const [statusByCode, setStatusByCode] = useState({});
    const [message, setMessage] = useState("");
    const [actionError, setActionError] = useState("");

<<<<<<< HEAD
    const isEditing = Boolean(editingTrackingCode);

=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    function handleFieldChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

<<<<<<< HEAD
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

=======
    async function handleCreate(event) {
        event.preventDefault();
        setMessage("");
        setActionError("");
        try {
            // totalUnits no se pide: el service envia 1 por defecto (el backend lo exige).
            const created = await createShipment(form);
            const s = shipmentStatus(created.status);
            setMessage(`Envio creado. Tracking: ${created.trackingCode} | Estado: ${s.label}`);
            setForm(EMPTY_FORM);
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleStatusChange(trackingCode) {
        setMessage("");
        setActionError("");
<<<<<<< HEAD

        const newStatus = statusByCode[trackingCode];

=======
        const newStatus = statusByCode[trackingCode];
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
        if (!newStatus) {
            setActionError("Selecciona un estado para actualizar");
            return;
        }
<<<<<<< HEAD

=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
        try {
            await updateShipmentStatus(trackingCode, newStatus);
            setMessage(`Envio ${trackingCode} actualizado a ${shipmentStatus(newStatus).label}`);
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    const columns = [
        { key: "trackingCode", label: "Tracking" },
        { key: "orderNumber", label: "Pedido (orden)" },
<<<<<<< HEAD
        { key: "destinationAddress", label: "Destino", render: (s) => s.destinationAddress || "-" },
        { key: "totalUnits", label: "Unidades", render: (s) => s.totalUnits || "-" },
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
        { key: "carrier", label: "Transportista" },
        { key: "routeCode", label: "Ruta" },
        { key: "estimatedDeliveryDate", label: "Entrega est.", render: (s) => formatDate(s.estimatedDeliveryDate) },
        {
<<<<<<< HEAD
            key: "status",
            label: "Estado",
            render: (s) => {
=======
            key: "status", label: "Estado", render: (s) => {
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                const st = shipmentStatus(s.status);
                return <Badge tone={st.tone}>{st.label}</Badge>;
            }
        },
        {
<<<<<<< HEAD
            key: "actions",
            label: "Acciones",
            render: (s) => (
=======
            key: "actions", label: "Actualizar estado", render: (s) => (
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                <div className="row-actions">
                    <select
                        value={statusByCode[s.trackingCode] || ""}
                        onChange={(e) =>
<<<<<<< HEAD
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

                    <button onClick={() => handleStatusChange(s.trackingCode)}>
                        Aplicar
                    </button>

                    <button className="btn-secondary" onClick={() => startEdit(s)}>
                        Editar
                    </button>

                    <button className="btn-danger" onClick={() => handleDelete(s.trackingCode)}>
                        Eliminar
                    </button>
=======
                            setStatusByCode((prev) => ({ ...prev, [s.trackingCode]: e.target.value }))
                        }>
                        <option value="">-- estado --</option>
                        {SHIPMENT_STATUSES.map((status) => (
                            <option key={status} value={status}>{shipmentStatus(status).label}</option>
                        ))}
                    </select>
                    <button onClick={() => handleStatusChange(s.trackingCode)}>Aplicar</button>
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                </div>
            )
        }
    ];

    return (
        <main className="page">
            <header className="page-header">
                <h1>Envios</h1>
                <p>Gestion de envios del microservicio shipment-service</p>
            </header>

            <p className="info-note">
<<<<<<< HEAD
                Los envios se generan automaticamente al aprobar un pedido. Aqui puedes verlos,
                editar sus datos, eliminar registros y actualizar su estado.
=======
                Los envios se generan automaticamente al aprobar un pedido. Aqui puedes verlos
                (vinculados a su pedido) y actualizar su estado. El formulario manual es solo
                para pedidos que quedaron sin envio.
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
            </p>

            <Alert type="ok" message={message} />
            <Alert type="error" message={actionError || error} />

            <section className="card">
<<<<<<< HEAD
                <h2>{isEditing ? `Editar envio ${editingTrackingCode}` : "Crear envio manual"}</h2>

                <form className="form-grid" onSubmit={handleSubmit}>
                    <label>
                        Pedido (orden)
                        <select
                            value={form.orderNumber}
                            onChange={(e) => handleFieldChange("orderNumber", e.target.value)}
                        >
                            <option value="">-- Selecciona pedido --</option>
                            {orders.map((o) => (
                                <option key={o.orderNumber} value={o.orderNumber}>
                                    {o.orderNumber}
=======
                <h2>Crear envio manual</h2>
                <form className="form-grid" onSubmit={handleCreate}>
                    <label>
                        Pedido (orden)
                        <select value={form.orderNumber}
                            onChange={(e) => handleFieldChange("orderNumber", e.target.value)}>
                            <option value="">-- Selecciona pedido --</option>
                            {orders.map((o) => (
                                <option key={o.orderNumber} value={o.orderNumber}>
                                    {o.orderNumber} ({orderLabel(o)})
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                                </option>
                            ))}
                        </select>
                    </label>
<<<<<<< HEAD

                    <FormField
                        label="Direccion de destino"
                        value={form.destinationAddress}
                        onChange={(v) => handleFieldChange("destinationAddress", v)}
                        placeholder="Av. Providencia 1234, Santiago"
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
=======
                    <FormField label="Direccion de destino" value={form.destinationAddress}
                        onChange={(v) => handleFieldChange("destinationAddress", v)}
                        placeholder="Av. Providencia 1234, Santiago" />
                    <div className="form-actions">
                        <button type="submit">Crear envio</button>
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                    </div>
                </form>
            </section>

            <section className="card">
                <div className="card-head">
                    <h2>Envios registrados</h2>
                    <button className="btn-secondary" onClick={reload}>Refrescar</button>
                </div>
<<<<<<< HEAD

                <DataTable
                    columns={columns}
                    data={shipments}
                    rowKey="trackingCode"
                    loading={loading}
                    emptyMessage="No hay envios registrados."
                />
=======
                <DataTable columns={columns} data={shipments} rowKey="trackingCode"
                    loading={loading} emptyMessage="No hay envios registrados." />
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
            </section>
        </main>
    );
}

<<<<<<< HEAD
export default ShipmentsPage;
=======
// Muestra el estado del pedido de forma corta en el selector.
function orderLabel(order) {
    return order.status || "";
}

export default ShipmentsPage;
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
