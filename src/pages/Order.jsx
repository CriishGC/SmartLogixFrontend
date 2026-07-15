import { useState } from "react";

import {
    getOrders,
    createOrder,
    updateOrder,
    deleteOrder
} from "../service/orderService";

import { getInventory } from "../service/inventoryService";
import { getSaveUser } from "../service/authService";
import { useFetch } from "../hooks/useFetch";
import { formatCurrency, formatDateTime } from "../utils/formatters";
import { orderStatus } from "../utils/statusLabels";

import Alert from "../components/Alert";
import DataTable from "../components/DataTable";
import Badge from "../components/Badge";
import FormField from "../components/FormField";
import Receipt from "../components/Receipt";

const EMPTY_LINE = {
    sku: "",
    quantity: 1,
    unitPrice: ""
};

const EMPTY_FORM = {
    customerUsername: "",
    customerName: "",
    customerEmail: "",
    shippingAddress: "",
    shippingCost: 0,
    lines: [{ ...EMPTY_LINE }]
};

function OrderPage() {
    const { data: orders, loading, error, reload } = useFetch(getOrders);
    const { data: inventory } = useFetch(getInventory);

    const [form, setForm] = useState(EMPTY_FORM);
    const [editingOrderNumber, setEditingOrderNumber] = useState(null);
    const [viewingReceipt, setViewingReceipt] = useState(null);
    const [message, setMessage] = useState("");
    const [warning, setWarning] = useState("");
    const [actionError, setActionError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    /*
     * Seguridad visual:
     * username y rol provienen del JWT mediante getSaveUser().
     * Ya no se confía en localStorage.user.role.
     */
    const user = getSaveUser();
    const role = user?.role || "";

    const isNormalUser =
        role === "USER" ||
        role === "ROLE_USER" ||
        role === "CLIENTE" ||
        role === "ROLE_CLIENTE";

    const isEditing = Boolean(editingOrderNumber);
    const inventoryItems = inventory || [];

    const mappedInventoryForReceipt = inventoryItems.map((item) => ({
        sku: item.sku,
        productName: item.productName
    }));

    function handleFieldChange(field, value) {
        setForm((prev) => ({
            ...prev,
            [field]: value
        }));
    }

    function handleLineChange(index, field, value) {
        if (field === "sku") {
            const selectedProduct = inventoryItems.find(
                (item) => item.sku === value
            );

            setForm((prev) => ({
                ...prev,
                lines: prev.lines.map((line, currentIndex) =>
                    currentIndex === index
                        ? {
                            ...line,
                            sku: value,
                            unitPrice: selectedProduct?.price ?? ""
                        }
                        : line
                )
            }));

            return;
        }

        setForm((prev) => ({
            ...prev,
            lines: prev.lines.map((line, currentIndex) =>
                currentIndex === index
                    ? { ...line, [field]: value }
                    : line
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
            lines: prev.lines.filter((_, currentIndex) => currentIndex !== index)
        }));
    }

    function resetForm() {
        setForm({
            ...EMPTY_FORM,
            lines: [{ ...EMPTY_LINE }]
        });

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
            shippingCost: order.shippingCost ?? 0,
            lines: order.lines?.length
                ? order.lines.map((line) => ({
                    sku: line.sku,
                    quantity: line.quantity,
                    unitPrice: line.unitPrice
                }))
                : [{ ...EMPTY_LINE }]
        });

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function buildCreatedOrderMessage(created) {
        const baseMessage =
            `Pedido ${created.orderNumber} creado correctamente. `;

        if (created.appliedBenefitName) {
            return (
                baseMessage +
                `Beneficio aplicado automáticamente: ${created.appliedBenefitName}. ` +
                `Descuento: ${formatCurrency(created.discountAmount)}. ` +
                `Puntos utilizados: ${created.pointsRedeemed || 0}. ` +
                `Puntos acumulados: ${created.pointsEarned || 0}.`
            );
        }

        return (
            baseMessage +
            `Puntos acumulados: ${created.pointsEarned || 0}.`
        );
    }

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setWarning("");
        setActionError("");

        try {
            setSubmitting(true);

            if (isEditing) {
                const updated = await updateOrder(editingOrderNumber, form);

                setMessage(
                    `Pedido ${updated.orderNumber} actualizado correctamente.`
                );
            } else {
                const created = await createOrder(form);

                if (
                    created.status === "REJECTED" ||
                    created.status === "FAILED"
                ) {
                    setWarning(
                        `Pedido ${created.orderNumber} no completado. ` +
                        `Motivo: ${created.reason || "sin detalle"}`
                    );
                } else {
                    setMessage(buildCreatedOrderMessage(created));
                }
            }

            resetForm();
            await reload();
        } catch (err) {
            setActionError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    async function handleDelete(orderNumber) {
        setMessage("");
        setWarning("");
        setActionError("");

        try {
            setSubmitting(true);

            await deleteOrder(orderNumber);

            setMessage(`Pedido ${orderNumber} eliminado correctamente.`);

            if (editingOrderNumber === orderNumber) {
                resetForm();
            }

            await reload();
        } catch (err) {
            setActionError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    function linesSummary(order) {
        if (!order.lines || order.lines.length === 0) {
            return "-";
        }

        return order.lines
            .map((line) => `${line.sku} x${line.quantity}`)
            .join(", ");
    }

    const columns = [
        {
            key: "orderNumber",
            label: "N. Orden"
        },
        ...(!isNormalUser
            ? [
                {
                    key: "customerUsername",
                    label: "Usuario",
                    render: (order) => order.customerUsername || "-"
                }
            ]
            : []),
        {
            key: "lines",
            label: "Productos",
            render: (order) => linesSummary(order)
        },
        {
            key: "status",
            label: "Estado",
            render: (order) => {
                const status = orderStatus(order.status);

                return (
                    <Badge tone={status.tone}>
                        {status.label}
                    </Badge>
                );
            }
        },
        {
            key: "appliedBenefitName",
            label: "Beneficio",
            render: (order) => order.appliedBenefitName || "Sin beneficio"
        },
        {
            key: "discountAmount",
            label: "Descuento",
            render: (order) => formatCurrency(order.discountAmount || 0)
        },
        {
            key: "totalAmount",
            label: "Total final",
            render: (order) => formatCurrency(order.totalAmount)
        },
        {
            key: "createdAt",
            label: "Creada",
            render: (order) => formatDateTime(order.createdAt)
        },
        {
            key: "actions",
            label: "Acciones",
            render: (order) => (
                <div className="row-actions">
                    <button
                        style={{
                            backgroundColor: "#2563eb",
                            color: "white",
                            padding: "6px 12px",
                            borderRadius: "4px",
                            border: "none",
                            cursor: "pointer",
                            fontWeight: "bold"
                        }}
                        onClick={() => setViewingReceipt(order)}
                        disabled={submitting}
                    >
                        📄 Boleta
                    </button>

                    {!isNormalUser && (
                        <>
                            <button
                                className="btn-secondary"
                                onClick={() => startEdit(order)}
                                disabled={submitting}
                            >
                                Editar
                            </button>

                            <button
                                className="btn-danger"
                                onClick={() => handleDelete(order.orderNumber)}
                                disabled={submitting}
                            >
                                Eliminar
                            </button>
                        </>
                    )}
                </div>
            )
        }
    ];

    if (viewingReceipt) {
        return (
            <main className="page">
                <div style={{ marginBottom: "20px" }}>
                    <button
                        className="btn-secondary"
                        onClick={() => setViewingReceipt(null)}
                    >
                        ← Volver a Pedidos
                    </button>
                </div>

                <Receipt
                    order={viewingReceipt}
                    cartItems={mappedInventoryForReceipt}
                    onClose={() => setViewingReceipt(null)}
                />
            </main>
        );
    }

    return (
        <main className="page">
            <header className="page-header">
                <h1>{isNormalUser ? "Mis pedidos" : "Pedidos"}</h1>

                <p>
                    {isNormalUser
                        ? "Consulta tus pedidos registrados y sus beneficios aplicados."
                        : "Crea ventas y revisa descuentos aplicados automáticamente."}
                </p>
            </header>

            {!isNormalUser && (
                <>
                    <p className="info-note">
                        Al crear un pedido, el sistema revisa si el usuario tiene
                        un beneficio seleccionado. Si conserva puntos suficientes,
                        aplica el descuento automáticamente.
                    </p>

                    <Alert type="ok" message={message} />
                    <Alert type="warn" message={warning} />
                    <Alert type="error" message={actionError || error} />

                    <section className="card">
                        <h2>
                            {isEditing
                                ? `Editar pedido ${editingOrderNumber}`
                                : "Crear pedido"}
                        </h2>

                        <form onSubmit={handleSubmit}>
                            <div className="form-grid">
                                <FormField
                                    label="Usuario dueño"
                                    value={form.customerUsername}
                                    onChange={(value) =>
                                        handleFieldChange("customerUsername", value)
                                    }
                                    placeholder="usuario"
                                />

                                <FormField
                                    label="Cliente"
                                    value={form.customerName}
                                    onChange={(value) =>
                                        handleFieldChange("customerName", value)
                                    }
                                    placeholder="Ana Torres"
                                />

                                <FormField
                                    label="Email"
                                    value={form.customerEmail}
                                    onChange={(value) =>
                                        handleFieldChange("customerEmail", value)
                                    }
                                    placeholder="ana@cliente.cl"
                                />

                                <FormField
                                    label="Direccion de envio"
                                    value={form.shippingAddress}
                                    onChange={(value) =>
                                        handleFieldChange("shippingAddress", value)
                                    }
                                    placeholder="Av. Providencia 1234, Santiago"
                                />

                                <FormField
                                    label="Costo de envio"
                                    type="number"
                                    min="0"
                                    value={form.shippingCost}
                                    onChange={(value) =>
                                        handleFieldChange("shippingCost", value)
                                    }
                                    placeholder="0"
                                />
                            </div>

                            <h3>Lineas del pedido</h3>

                            {form.lines.map((line, index) => {
                                const selected = inventoryItems.find(
                                    (item) => item.sku === line.sku
                                );

                                return (
                                    <div className="line-row" key={index}>
                                        <select
                                            value={line.sku}
                                            onChange={(event) =>
                                                handleLineChange(
                                                    index,
                                                    "sku",
                                                    event.target.value
                                                )
                                            }
                                        >
                                            <option value="">
                                                -- Selecciona producto --
                                            </option>

                                            {inventoryItems.map((item) => (
                                                <option
                                                    key={item.sku}
                                                    value={item.sku}
                                                >
                                                    {item.sku} - {item.productName}
                                                    {" "}
                                                    (disp: {item.availableQuantity})
                                                </option>
                                            ))}
                                        </select>

                                        <input
                                            type="number"
                                            min="1"
                                            max={
                                                selected
                                                    ? selected.availableQuantity
                                                    : undefined
                                            }
                                            placeholder="Cantidad"
                                            value={line.quantity}
                                            onChange={(event) =>
                                                handleLineChange(
                                                    index,
                                                    "quantity",
                                                    event.target.value
                                                )
                                            }
                                        />

                                        <input
                                            type="number"
                                            min="0"
                                            placeholder="Precio unitario"
                                            value={line.unitPrice}
                                            readOnly
                                            title="El precio se obtiene automáticamente desde Inventario"
                                        />

                                        <button
                                            type="button"
                                            className="btn-secondary"
                                            onClick={() => removeLine(index)}
                                            disabled={
                                                submitting ||
                                                form.lines.length === 1
                                            }
                                        >
                                            Quitar
                                        </button>
                                    </div>
                                );
                            })}

                            <div className="form-actions">
                                <button
                                    type="button"
                                    className="btn-secondary"
                                    onClick={addLine}
                                    disabled={submitting}
                                >
                                    + Agregar linea
                                </button>

                                <button type="submit" disabled={submitting}>
                                    {submitting
                                        ? "Guardando..."
                                        : isEditing
                                            ? "Actualizar pedido"
                                            : "Crear pedido"}
                                </button>

                                {isEditing && (
                                    <button
                                        type="button"
                                        className="btn-secondary"
                                        onClick={resetForm}
                                        disabled={submitting}
                                    >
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
                    <h2>
                        {isNormalUser
                            ? "Mis pedidos registrados"
                            : "Pedidos registrados"}
                    </h2>

                    <button
                        className="btn-secondary"
                        onClick={reload}
                        disabled={submitting}
                    >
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