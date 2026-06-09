import { useState } from "react";

import {
    getInventory,
    createInventory,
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
    const [actionQty, setActionQty] = useState({});
    const [message, setMessage] = useState("");
    const [actionError, setActionError] = useState("");

    function handleFormChange(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
    }

    async function handleCreate(event) {
        event.preventDefault();
        setMessage("");
        setActionError("");
        try {
            await createInventory(form);
            setMessage(`Producto ${form.sku} creado correctamente`);
            setForm(EMPTY_FORM);
            await reload();
        } catch (err) {
            setActionError(err.message);
        }
    }

    async function handleStockAction(sku, action) {
        setMessage("");
        setActionError("");
        const quantity = actionQty[sku] || 1;
        try {
            if (action === "reserve") await reserveStock(sku, quantity);
            if (action === "release") await releaseStock(sku, quantity);
            if (action === "dispatch") await dispatchStock(sku, quantity);
            setMessage(`Accion "${action}" aplicada a ${sku} (cantidad ${quantity})`);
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
                    </div>
                </form>
            </section>

            <section className="card">
                <div className="card-head">
                    <h2>Productos en inventario</h2>
                    <button className="btn-secondary" onClick={reload}>Refrescar</button>
                </div>
                <DataTable columns={columns} data={inventory} rowKey="sku"
                    loading={loading} emptyMessage="No hay productos registrados." />
            </section>
        </main>
    );
}

export default InventoryPage;
