// ===== Capa Router: definicion centralizada de rutas privadas =====
import InventoryPage from "../pages/Inventory"
import OrderPage from "../pages/Order"
import ShipmentsPage from "../pages/Shipments"
import PointsPage from "../pages/Points"
import StorePage from "../pages/Store"

export const DEFAULT_ROUTE = "inventory"

export const ROUTES = [
    { key: "store", label: "Tienda", hash: "#/store", element: StorePage, onlyUser: true },
    { key: "inventory", label: "Inventario", hash: "#/inventory", element: InventoryPage, onlyUser: false },
    { key: "order", label: "Pedidos", hash: "#/order", element: OrderPage, onlyUser: false },
    { key: "shipment", label: "Mis envios", hash: "#/shipment", element: ShipmentsPage, onlyUser: false },
    { key: "points", label: "Mis puntos", hash: "#/points", element: PointsPage, onlyUser: true }
]
