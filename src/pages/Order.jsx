import { useState } from "react";

import { getOrders, createOrder, updateOrder, deleteOrder } from "../service/orderService";
import { getInventory } from "../service/inventoryService";
import { getBenefits } from "../service/pointsService";
import { useFetch } from "../hooks/useFetch";
import { formatCurrency, formatDateTime } from "../utils/formatters";
import { orderStatus } from "../utils/statusLabels";
import Alert from "../components/Alert";
import DataTable from "../components/DataTable";
import Badge from "../components/Badge";
import FormField from "../components/FormField";

const EMPTY_LINE = { sku: "", quantity: 1, unitPrice: 0 };

const EMPTY_FORM = {
    customerUsername: "",
    customerName: "",
    customerEmail: "",
    shippingAddress: "",
    benefitId: "",
    lines: [{ ...EMPTY_LINE }]
};

function OrderPage() {
    const { data: orders, loading, error, reload } = useFetch(getOrders);
    const { data: inventory } = useFetch(getInventory);
    const { data: benefits } = useFetch(getBenefits);

    const [form, setForm] = useState(EMPTY_FORM);
    const [editingOrderNumber, setEditingOrderNumber] = useState(null);
    const [message, setMessage] = useState("");
    const [warning, setWarning] = useState("");
    const [actionError, setActionError] = useState("");

    const user = JSON.parse(localStorage.getItem("user") || "{}");
    const role = user?.role || "";

    const isNormalUser =
        role === "USER" ||
        role === "ROLE_USER" ||
        role === "CLIENTE" ||
        role === "ROLE_CLIENTE";

    const isEditing = Boolean(editingOrderNumber);

    function handleFieldChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

    function handleLineChange(index, field, value) {
        setForm((prev) => ({
            ...prev,
            lines: prev.lines.map((line, i) =>
                i === index ? { ...line, [field]: value } : line
            )
        }));
    }

    function addLine() {
        setForm((prev) => ({
            ...prev,
            lines: [...prev.lines, { ...EMPTY_LINE }]
        }));
    }

    function removeLine(index) {
        setForm((prev) => ({
            ...prev,
            lines: prev.lines.filter((_, i) => i !== index)
        }));
    }

    function resetForm() {
        setForm(EMPTY_FORM);
        setEditingOrderNumber(null);
    }

    function startEdit(order) {
        setMessage("");
        setWarning("");
        setActionError("");
        setEditingOrderNumber(order.orderNumber);

        setForm({
            customerUsername: order.customerUsername || "",
            customerName: order.customerName || "",
            customerEmail: order.customerEmail || "",
            shippingAddress: order.shippingAddress || "",
            benefitId: order.benefitId || "",
            lines: order.lines?.length
                ? order.lines.map((line) => ({
                    sku: line.sku,
                    quantity: line.quantity,
                    unitPrice: line.unitPrice
                }))
                : [{ ...EMPTY_LINE }]
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setWarning("");
        setActionError("");

        try {
            if (isEditing) {
                const updated = await updateOrder(editingOrderNumber, form);
                setMessage(`Pedido ${updated.orderNumber} actualizado correctamente`);
            } else {
                const created = await createOrder(form);

                if (created.status === "REJECTED" || created.status === "FAILED") {
                    setWarning(
                        `Pedido ${created.orderNumber} no completado. ` +
                        `Motivo: ${created.reason || "sin detalle"}`
                    );
                } else {
                    setMessage(
                        `Pedido ${created.orderNumber} creado correctamente. ` +
                        `Se reservo el inventario` +
                        (created.trackingCode
                            ? ` y se genero el envio ${created.trackingCode}.`
                            : ".") +
                        ` Puntos acumulados: ${created.pointsEarned || 0}.`
                    );
                }
            }

            resetForm();
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleDelete(orderNumber) {
        setMessage("");
        setWarning("");
        setActionError("");

        try {
            await deleteOrder(orderNumber);
            setMessage(`Pedido ${orderNumber} eliminado correctamente`);

            if (editingOrderNumber === orderNumber) {
                resetForm();
            }

            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    function linesSummary(order) {
        if (!order.lines || order.lines.length === 0) return "-";
        return order.lines.map((l) => `${l.sku} x${l.quantity}`).join(", ");
    }

    const columns = [
        { key: "orderNumber", label: "N. Orden" },
        { key: "lines", label: "Productos", render: (o) => linesSummary(o) },
        {
            key: "status",
            label: "Estado",
            render: (o) => {
                const s = orderStatus(o.status);
                return <Badge tone={s.tone}>{s.label}</Badge>;
            }
        },
        { key: "totalAmount", label: "Total", render: (o) => formatCurrency(o.totalAmount) },
        { key: "trackingCode", label: "Envio (tracking)", render: (o) => o.trackingCode || "-" },
        { key: "createdAt", label: "Creada", render: (o) => formatDateTime(o.createdAt) },
        ...(!isNormalUser ? [
            {
                key: "actions",
                label: "Acciones",
                render: (o) => (
                    <div className="row-actions">
                        <button className="btn-secondary" onClick={() => startEdit(o)}>
                            Editar
                        </button>

                        <button className="btn-danger" onClick={() => handleDelete(o.orderNumber)}>
                            Eliminar
                        </button>
                    </div>
                )
            }
        ] : [])
    ];

    return (
        <main className="page">
            <header className="page-header">
                <h1>{isNormalUser ? "Mis pedidos" : "Pedidos"}</h1>
                <p>
                    {isNormalUser
                        ? "Consulta tus pedidos registrados y su estado."
                        : "Gestion de ordenes del microservicio order-service"}
                </p>
            </header>

            {!isNormalUser && (
                <>
                    <p className="info-note">
                        Al crear un pedido, el backend reserva el inventario y genera el envio
                        automaticamente. Selecciona los productos desde el inventario.
                    </p>

                    <Alert type="ok" message={message} />
                    <Alert type="warn" message={warning} />
                    <Alert type="error" message={actionError || error} />

                    <section className="card">
                        <h2>{isEditing ? `Editar pedido ${editingOrderNumber}` : "Crear pedido"}</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <FormField
                                    label="Usuario dueño"
                                    value={form.customerUsername}
                                    onChange={(v) => handleFieldChange("customerUsername", v)}
                                    placeholder="usuario"
                                />
                                <FormField
                                    label="Cliente"
                                    value={form.customerName}
                                    onChange={(v) => handleFieldChange("customerName", v)}
                                    placeholder="Ana Torres"
                                />

                                <FormField
                                    label="Email"
                                    value={form.customerEmail}
                                    onChange={(v) => handleFieldChange("customerEmail", v)}
                                    placeholder="ana@cliente.cl"
                                />

                                <FormField
                                    label="Direccion de envio"
                                    value={form.shippingAddress}
                                    onChange={(v) => handleFieldChange("shippingAddress", v)}
                                    placeholder="Av. Providencia 1234, Santiago"
                                />

                                <label>
                                    Aplicar Beneficio
                                    <select
                                        value={form.benefitId}
                                        onChange={(e) => handleFieldChange("benefitId", e.target.value)}
                                        disabled={isEditing}
                                    >
                                        <option value="">-- Sin beneficio --</option>
                                        {benefits?.map((b) => (
                                            <option key={b.id} value={b.id}>
                                                {b.name} (Requiere {b.requiredPoints} pts)
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <h3>Lineas del pedido</h3>

                            {form.lines.map((line, index) => {
                                const selected = inventory.find((it) => it.sku === line.sku);

                                return (
                                    <div className="line-row" key={index}>
                                        <select
                                            value={line.sku}
                                            onChange={(e) => handleLineChange(index, "sku", e.target.value)}
                                        >
                                            <option value="">-- Selecciona producto --</option>

                                            {inventory.map((item) => (
                                                <option key={item.sku} value={item.sku}>
                                                    {item.sku} - {item.productName} (disp: {item.availableQuantity})
                                                </option>
                                            ))}
                                        </select>

                                        <input
                                            type="number"
                                            min="1"
                                            max={selected ? selected.availableQuantity : undefined}
                                            placeholder="Cantidad"
                                            value={line.quantity}
                                            onChange={(e) => handleLineChange(index, "quantity", e.target.value)}
                                        />

                                        <input
                                            type="number"
                                            min="0"
                                            placeholder="Precio unitario"
                                            value={line.unitPrice}
                                            onChange={(e) => handleLineChange(index, "unitPrice", e.target.value)}
                                        />

                                        <button
                                            type="button"
                                            className="btn-secondary"
                                            onClick={() => removeLine(index)}
                                            disabled={form.lines.length === 1}
                                        >
                                            Quitar
                                        </button>
                                    </div>
                                );
                            })}

                            <div className="form-actions">
                                <button type="button" className="btn-secondary" onClick={addLine}>
                                    + Agregar linea
                                </button>

                                <button type="submit">
                                    {isEditing ? "Actualizar pedido" : "Crear pedido"}
                                </button>

                                {isEditing && (
                                    <button type="button" className="btn-secondary" onClick={resetForm}>
                                        Cancelar
                                    </button>
                                )}
                            </div>
                        </form>
                    </section>
                </>
            )}

            {isNormalUser && (
                <Alert type="error" message={error} />
            )}

            <section className="card">
                <div className="card-head">
                    <h2>{isNormalUser ? "Mis pedidos registrados" : "Pedidos registrados"}</h2>
                    <button className="btn-secondary" onClick={reload}>
                        Refrescar
                    </button>
                </div>

                <DataTable
                    columns={columns}
                    data={orders}
                    rowKey="orderNumber"
                    loading={loading}
                    emptyMessage="No hay pedidos registrados."
                />
            </section>
        </main>
    );
}

export default OrderPage;