import { useMemo, useState } from "react";

import { getInventory } from "../service/inventoryService";
import { createOrder } from "../service/orderService";
import { getSaveUser } from "../service/authService";
import { useFetch } from "../hooks/useFetch";
import { formatCurrency } from "../utils/formatters";

import Alert from "../components/Alert";
import Receipt from "../components/Receipt";

function StorePage() {
    const { data: inventory, loading, error, reload } = useFetch(getInventory);

    const [cart, setCart] = useState([]);

    const [form, setForm] = useState({
        customerName: "",
        customerEmail: "",
        shippingAddress: ""
    });

    const [completedOrder, setCompletedOrder] = useState(null);
    const [lastCart, setLastCart] = useState([]);

    const [message, setMessage] = useState("");
    const [warning, setWarning] = useState("");
    const [actionError, setActionError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    /*
     * Usuario real desde el JWT.
     * No se usa localStorage.user.role como fuente de permisos.
     */
    const user = getSaveUser();

    const inventoryItems = Array.isArray(inventory)
        ? inventory
        : [];

    function handleFieldChange(field, value) {
        setForm((prev) => ({
            ...prev,
            [field]: value
        }));
    }

    function addToCart(item) {
        setCart((prev) => {
            const existing = prev.find(
                (line) => line.sku === item.sku
            );

            if (existing) {
                if (existing.quantity >= item.availableQuantity) {
                    return prev;
                }

                return prev.map((line) =>
                    line.sku === item.sku
                        ? {
                            ...line,
                            quantity: line.quantity + 1
                        }
                        : line
                );
            }

            return [
                ...prev,
                {
                    sku: item.sku,
                    productName: item.productName,
                    price: item.price,
                    quantity: 1
                }
            ];
        });
    }

    function removeFromCart(sku) {
        setCart((prev) =>
            prev.filter((line) => line.sku !== sku)
        );
    }

    const cartTotal = useMemo(() => {
        return cart.reduce(
            (total, line) =>
                total + Number(line.price || 0) * line.quantity,
            0
        );
    }, [cart]);

    async function handleSubmit(event) {
        event.preventDefault();

        setMessage("");
        setWarning("");
        setActionError("");

        if (!user?.username) {
            setActionError(
                "No se encontró una sesión válida. Inicia sesión nuevamente."
            );
            return;
        }

        if (cart.length === 0) {
            setActionError(
                "Debes agregar al menos un producto al carrito."
            );
            return;
        }

        try {
            setSubmitting(true);

            const orderPayload = {
                customerUsername: user.username,
                customerName: form.customerName,
                customerEmail: form.customerEmail,
                shippingAddress: form.shippingAddress,
                shippingCost: 3000,
                lines: cart.map((line) => ({
                    sku: line.sku,
                    quantity: line.quantity,
                    unitPrice: Number(line.price)
                }))
            };

            const created = await createOrder(orderPayload);

            if (
                created.status === "REJECTED" ||
                created.status === "FAILED"
            ) {
                setWarning(
                    `Pedido no completado. Motivo: ${
                        created.reason || "Sin stock suficiente"
                    }`
                );
                return;
            }

            setLastCart([...cart]);
            setCompletedOrder(created);

            setCart([]);

            setForm({
                customerName: "",
                customerEmail: "",
                shippingAddress: ""
            });

            await reload();

        } catch (err) {
            setActionError(err.message);
        } finally {
            setSubmitting(false);
        }
    }

    if (completedOrder) {
        return (
            <main className="page">
                <Receipt
                    order={completedOrder}
                    cartItems={lastCart}
                    onClose={() => setCompletedOrder(null)}
                />
            </main>
        );
    }

    return (
        <main className="page">
            <header className="page-header">
                <h1>Tienda de Productos</h1>
                <p>
                    Agrega productos a tu carrito y realiza tu pedido
                    de forma segura.
                </p>
            </header>

            <Alert type="ok" message={message} />
            <Alert type="warn" message={warning} />
            <Alert type="error" message={actionError || error} />

            <div
                style={{
                    display: "grid",
                    gridTemplateColumns:
                        "repeat(auto-fit, minmax(300px, 1fr))",
                    gap: "20px",
                    alignItems: "start"
                }}
            >
                <section className="card">
                    <div className="card-head">
                        <h2>Catálogo</h2>

                        <button
                            className="btn-secondary"
                            onClick={reload}
                            disabled={loading || submitting}
                        >
                            Refrescar
                        </button>
                    </div>

                    {loading ? (
                        <p>Cargando catálogo...</p>
                    ) : (
                        <div
                            style={{
                                display: "grid",
                                gridTemplateColumns:
                                    "repeat(auto-fill, minmax(200px, 1fr))",
                                gap: "15px",
                                marginTop: "15px"
                            }}
                        >
                            {inventoryItems.map((item) => (
                                <div
                                    key={item.sku}
                                    style={{
                                        border: "1px solid #e5e7eb",
                                        borderRadius: "8px",
                                        padding: "15px",
                                        textAlign: "center"
                                    }}
                                >
                                    <h3
                                        style={{
                                            fontSize: "1.1rem",
                                            marginBottom: "10px"
                                        }}
                                    >
                                        {item.productName}
                                    </h3>

                                    <p
                                        style={{
                                            color: "#6b7280",
                                            marginBottom: "5px"
                                        }}
                                    >
                                        SKU: {item.sku}
                                    </p>

                                    <p
                                        style={{
                                            fontWeight: "bold",
                                            color: "#2563eb",
                                            fontSize: "1.2rem",
                                            marginBottom: "10px"
                                        }}
                                    >
                                        {formatCurrency(item.price)}
                                    </p>

                                    <p
                                        style={{
                                            fontSize: "0.9rem",
                                            marginBottom: "15px",
                                            color:
                                                item.availableQuantity > 0
                                                    ? "#10b981"
                                                    : "#ef4444"
                                        }}
                                    >
                                        {item.availableQuantity > 0
                                            ? `Stock: ${item.availableQuantity}`
                                            : "Agotado"}
                                    </p>

                                    <button
                                        className="btn-secondary"
                                        style={{ width: "100%" }}
                                        disabled={
                                            item.availableQuantity <= 0 ||
                                            submitting
                                        }
                                        onClick={() => addToCart(item)}
                                    >
                                        Agregar
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section
                    className="card"
                    style={{
                        position: "sticky",
                        top: "20px"
                    }}
                >
                    <h2>Tu Carrito</h2>

                    {cart.length === 0 ? (
                        <p
                            style={{
                                marginTop: "15px",
                                color: "#6b7280"
                            }}
                        >
                            El carrito está vacío.
                        </p>
                    ) : (
                        <div style={{ marginTop: "15px" }}>
                            <ul
                                style={{
                                    listStyle: "none",
                                    padding: 0,
                                    marginBottom: "20px"
                                }}
                            >
                                {cart.map((line) => (
                                    <li
                                        key={line.sku}
                                        style={{
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            marginBottom: "10px",
                                            paddingBottom: "10px",
                                            borderBottom:
                                                "1px solid #e5e7eb"
                                        }}
                                    >
                                        <div>
                                            <strong>
                                                {line.productName}
                                            </strong>

                                            <div
                                                style={{
                                                    fontSize: "0.85rem",
                                                    color: "#6b7280"
                                                }}
                                            >
                                                {line.quantity} x{" "}
                                                {formatCurrency(line.price)}
                                            </div>
                                        </div>

                                        <button
                                            className="btn-danger"
                                            style={{
                                                padding: "4px 8px",
                                                fontSize: "0.8rem"
                                            }}
                                            onClick={() =>
                                                removeFromCart(line.sku)
                                            }
                                            disabled={submitting}
                                        >
                                            X
                                        </button>
                                    </li>
                                ))}
                            </ul>

                            <div
                                style={{
                                    borderTop: "2px solid #e5e7eb",
                                    paddingTop: "15px",
                                    marginBottom: "20px"
                                }}
                            >
                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        marginBottom: "5px"
                                    }}
                                >
                                    <span>Subtotal:</span>
                                    <span>
                                        {formatCurrency(cartTotal)}
                                    </span>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        marginBottom: "15px"
                                    }}
                                >
                                    <span>Envío fijo:</span>
                                    <span>{formatCurrency(3000)}</span>
                                </div>

                                <div
                                    style={{
                                        display: "flex",
                                        justifyContent: "space-between",
                                        fontWeight: "bold",
                                        fontSize: "1.2rem"
                                    }}
                                >
                                    <span>Total estimado:</span>
                                    <span>
                                        {formatCurrency(cartTotal + 3000)}
                                    </span>
                                </div>
                            </div>

                            <form
                                onSubmit={handleSubmit}
                                style={{
                                    display: "flex",
                                    flexDirection: "column",
                                    gap: "10px"
                                }}
                            >
                                <h3
                                    style={{
                                        fontSize: "1rem",
                                        marginBottom: "5px"
                                    }}
                                >
                                    Datos de Envío
                                </h3>

                                <input
                                    style={{
                                        padding: "8px",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px"
                                    }}
                                    required
                                    placeholder="Nombre completo"
                                    value={form.customerName}
                                    onChange={(event) =>
                                        handleFieldChange(
                                            "customerName",
                                            event.target.value
                                        )
                                    }
                                />

                                <input
                                    style={{
                                        padding: "8px",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px"
                                    }}
                                    required
                                    type="email"
                                    placeholder="Correo electrónico"
                                    value={form.customerEmail}
                                    onChange={(event) =>
                                        handleFieldChange(
                                            "customerEmail",
                                            event.target.value
                                        )
                                    }
                                />

                                <input
                                    style={{
                                        padding: "8px",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px"
                                    }}
                                    required
                                    placeholder="Dirección (Ej. Av 123, Ciudad)"
                                    value={form.shippingAddress}
                                    onChange={(event) =>
                                        handleFieldChange(
                                            "shippingAddress",
                                            event.target.value
                                        )
                                    }
                                />

                                <button
                                    type="submit"
                                    style={{ marginTop: "10px" }}
                                    disabled={submitting}
                                >
                                    {submitting
                                        ? "Procesando..."
                                        : "Finalizar Compra"}
                                </button>
                            </form>
                        </div>
                    )}
                </section>
            </div>
        </main>
    );
}

export default StorePage;