import { useState } from "react";

import {
    getInventory,
    createInventory,
<<<<<<< HEAD
    updateInventory,
    deleteInventory,
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    reserveStock,
    releaseStock,
    dispatchStock
} from "../service/inventoryService";
import { useFetch } from "../hooks/useFetch";
import Alert from "../components/Alert";
import DataTable from "../components/DataTable";
import FormField from "../components/FormField";

const EMPTY_FORM = {
    sku: "",
    productName: "",
    warehouseCode: "",
    initialQuantity: 0,
    reorderLevel: 0
};

function InventoryPage() {
    const { data: inventory, loading, error, reload } = useFetch(getInventory);

    const [form, setForm] = useState(EMPTY_FORM);
<<<<<<< HEAD
    const [editingSku, setEditingSku] = useState(null);
=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    const [actionQty, setActionQty] = useState({});
    const [message, setMessage] = useState("");
    const [actionError, setActionError] = useState("");

<<<<<<< HEAD
    const isEditing = Boolean(editingSku);

=======
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
    function handleFormChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

<<<<<<< HEAD
    function resetForm() {
        setForm(EMPTY_FORM);
        setEditingSku(null);
    }

    function startEdit(item) {
        setMessage("");
        setActionError("");

        setEditingSku(item.sku);
        setForm({
            sku: item.sku,
            productName: item.productName,
            warehouseCode: item.warehouseCode,
            initialQuantity: item.availableQuantity,
            reorderLevel: item.reorderLevel
        });

        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setMessage("");
        setActionError("");

        try {
            if (isEditing) {
                await updateInventory(editingSku, form);
                setMessage(`Producto ${editingSku} actualizado correctamente`);
            } else {
                await createInventory(form);
                setMessage(`Producto ${form.sku} creado correctamente`);
            }

            resetForm();
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleDelete(sku) {
        setMessage("");
        setActionError("");

        try {
            await deleteInventory(sku);
            setMessage(`Producto ${sku} eliminado correctamente`);

            if (editingSku === sku) {
                resetForm();
            }

=======
    async function handleCreate(event) {
        event.preventDefault();
        setMessage("");
        setActionError("");
        try {
            await createInventory(form);
            setMessage(`Producto ${form.sku} creado correctamente`);
            setForm(EMPTY_FORM);
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleStockAction(sku, action) {
        setMessage("");
        setActionError("");
<<<<<<< HEAD

        const quantity = actionQty[sku] || 1;

        try {
            if (action === "reserve") {
                await reserveStock(sku, quantity);
            }

            if (action === "release") {
                await releaseStock(sku, quantity);
            }

            if (action === "dispatch") {
                await dispatchStock(sku, quantity);
            }

            setMessage(`Accion "${action}" aplicada a ${sku} cantidad ${quantity}`);
=======
        const quantity = actionQty[sku] || 1;
        try {
            if (action === "reserve") await reserveStock(sku, quantity);
            if (action === "release") await releaseStock(sku, quantity);
            if (action === "dispatch") await dispatchStock(sku, quantity);
            setMessage(`Accion "${action}" aplicada a ${sku} (cantidad ${quantity})`);
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    const columns = [
        { key: "sku", label: "SKU" },
        { key: "productName", label: "Producto" },
        { key: "warehouseCode", label: "Bodega" },
        { key: "availableQuantity", label: "Disponible" },
        { key: "reservedQuantity", label: "Reservado" },
        { key: "reorderLevel", label: "Reorden" },
        {
<<<<<<< HEAD
            key: "qty",
            label: "Cantidad",
            render: (item) => (
                <input
                    className="qty-input"
                    type="number"
                    min="1"
                    value={actionQty[item.sku] || 1}
                    onChange={(e) =>
                        setActionQty((prev) => ({
                            ...prev,
                            [item.sku]: Number(e.target.value)
                        }))
                    }
                />
            )
        },
        {
            key: "actions",
            label: "Acciones",
            render: (item) => (
                <div className="row-actions">
                    <button onClick={() => handleStockAction(item.sku, "reserve")}>
                        Reservar
                    </button>

                    <button onClick={() => handleStockAction(item.sku, "release")}>
                        Liberar
                    </button>

                    <button onClick={() => handleStockAction(item.sku, "dispatch")}>
                        Despachar
                    </button>

                    <button
                        className="btn-secondary"
                        onClick={() => startEdit(item)}
                    >
                        Editar
                    </button>

                    <button
                        className="btn-danger"
                        onClick={() => handleDelete(item.sku)}
                    >
                        Eliminar
                    </button>
=======
            key: "qty", label: "Cantidad", render: (item) => (
                <input className="qty-input" type="number" min="1"
                    value={actionQty[item.sku] || 1}
                    onChange={(e) =>
                        setActionQty((prev) => ({ ...prev, [item.sku]: Number(e.target.value) }))
                    } />
            )
        },
        {
            key: "actions", label: "Acciones", render: (item) => (
                <div className="row-actions">
                    <button onClick={() => handleStockAction(item.sku, "reserve")}>Reservar</button>
                    <button onClick={() => handleStockAction(item.sku, "release")}>Liberar</button>
                    <button onClick={() => handleStockAction(item.sku, "dispatch")}>Despachar</button>
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                </div>
            )
        }
    ];

    return (
        <main className="page">
            <header className="page-header">
                <h1>Inventario</h1>
                <p>Gestion de productos del microservicio inventory-service</p>
            </header>

            <Alert type="ok" message={message} />
            <Alert type="error" message={actionError || error} />

            <section className="card">
<<<<<<< HEAD
                <h2>{isEditing ? `Editar producto ${editingSku}` : "Crear producto"}</h2>

                <form className="form-grid" onSubmit={handleSubmit}>
                    <FormField
                        label="SKU"
                        value={form.sku}
                        onChange={(v) => handleFormChange("sku", v)}
                        placeholder="SKU-4001"
                    />

                    <FormField
                        label="Producto"
                        value={form.productName}
                        onChange={(v) => handleFormChange("productName", v)}
                        placeholder="Webcam HD"
                    />

                    <FormField
                        label="Bodega"
                        value={form.warehouseCode}
                        onChange={(v) => handleFormChange("warehouseCode", v)}
                        placeholder="WH-SCL-01"
                    />

                    <FormField
                        label="Cantidad disponible"
                        type="number"
                        min="0"
                        value={form.initialQuantity}
                        onChange={(v) => handleFormChange("initialQuantity", v)}
                    />

                    <FormField
                        label="Nivel de reorden"
                        type="number"
                        min="0"
                        value={form.reorderLevel}
                        onChange={(v) => handleFormChange("reorderLevel", v)}
                    />

                    <div className="form-actions">
                        <button type="submit">
                            {isEditing ? "Actualizar producto" : "Crear producto"}
                        </button>

                        {isEditing && (
                            <button
                                type="button"
                                className="btn-secondary"
                                onClick={resetForm}
                            >
                                Cancelar
                            </button>
                        )}
=======
                <h2>Crear producto</h2>
                <form className="form-grid" onSubmit={handleCreate}>
                    <FormField label="SKU" value={form.sku}
                        onChange={(v) => handleFormChange("sku", v)} placeholder="SKU-4001" />
                    <FormField label="Producto" value={form.productName}
                        onChange={(v) => handleFormChange("productName", v)} placeholder="Webcam HD" />
                    <FormField label="Bodega" value={form.warehouseCode}
                        onChange={(v) => handleFormChange("warehouseCode", v)} placeholder="WH-SCL-01" />
                    <FormField label="Cantidad inicial" type="number" min="0" value={form.initialQuantity}
                        onChange={(v) => handleFormChange("initialQuantity", v)} />
                    <FormField label="Nivel de reorden" type="number" min="0" value={form.reorderLevel}
                        onChange={(v) => handleFormChange("reorderLevel", v)} />
                    <div className="form-actions">
                        <button type="submit">Crear producto</button>
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
                    </div>
                </form>
            </section>

            <section className="card">
                <div className="card-head">
                    <h2>Productos en inventario</h2>
<<<<<<< HEAD

                    <button className="btn-secondary" onClick={reload}>
                        Refrescar
                    </button>
                </div>

                <DataTable
                    columns={columns}
                    data={inventory}
                    rowKey="sku"
                    loading={loading}
                    emptyMessage="No hay productos registrados."
                />
=======
                    <button className="btn-secondary" onClick={reload}>Refrescar</button>
                </div>
                <DataTable columns={columns} data={inventory} rowKey="sku"
                    loading={loading} emptyMessage="No hay productos registrados." />
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
            </section>
        </main>
    );
}

<<<<<<< HEAD
export default InventoryPage;
=======
export default InventoryPage;
>>>>>>> f72c1283c0b3e69f495c4376d9a4292ddac891da
