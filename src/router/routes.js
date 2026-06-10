// ===== Capa Router: definicion centralizada de rutas privadas =====
import InventoryPage from "../pages/Inventory"
import OrderPage from "../pages/Order"
import ShipmentsPage from "../pages/Shipments"

export const DEFAULT_ROUTE = "inventory"

export const ROUTES = [
    { key: "inventory", label: "Inventario", hash: "#/inventory", element: InventoryPage },
    { key: "order", label: "Pedidos", hash: "#/order", element: OrderPage },
    { key: "shipment", label: "Envios", hash: "#/shipment", element: ShipmentsPage }
]
