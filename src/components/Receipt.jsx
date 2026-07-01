import { formatCurrency, formatDateTime } from "../utils/formatters"

function Receipt({ order, cartItems, onClose }) {
    if (!order) return null;

    // Función para invocar el diálogo de impresión del navegador
    const handlePrint = () => {
        window.print();
    };

    // Buscamos el nombre del producto en el carrito, ya que la orden solo guarda el SKU
    function getProductName(sku) {
        if (!cartItems || !Array.isArray(cartItems)) return sku;
        const item = cartItems.find(c => c.sku === sku);
        return item ? item.productName : sku;
    }

    return (
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            
            {/* Contenedor principal de la boleta */}
            <div id="printable-receipt" style={{ width: '100%', maxWidth: '500px', backgroundColor: '#fff', padding: '30px', borderRadius: '8px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', color: '#333' }}>
                
                {/* Cabecera */}
                <div style={{ textAlign: 'center', borderBottom: '2px dashed #ccc', paddingBottom: '20px', marginBottom: '20px' }}>
                    <h2 style={{ margin: '0 0 10px 0', color: '#2563eb' }}>SmartLogix</h2>
                    <h3 style={{ margin: '0 0 5px 0' }}>Boleta de Compra</h3>
                    <p style={{ margin: '0', fontSize: '0.9rem', color: '#666' }}>Orden N°: {order.orderNumber}</p>
                    <p style={{ margin: '0', fontSize: '0.9rem', color: '#666' }}>Fecha: {formatDateTime(order.createdAt)}</p>
                </div>

                {/* Datos del Cliente */}
                <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>Datos del Cliente</h4>
                    <p style={{ margin: '2px 0', fontSize: '0.95rem' }}><strong>Nombre:</strong> {order.customerName}</p>
                    <p style={{ margin: '2px 0', fontSize: '0.95rem' }}><strong>Email:</strong> {order.customerEmail}</p>
                    <p style={{ margin: '2px 0', fontSize: '0.95rem' }}><strong>Dirección:</strong> {order.shippingAddress}</p>
                </div>

                {/* Detalle de Productos */}
                <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ margin: '0 0 10px 0', borderBottom: '1px solid #eee', paddingBottom: '5px' }}>Detalle de Productos</h4>
                    <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.95rem' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid #ccc', textAlign: 'left' }}>
                                <th style={{ padding: '5px 0' }}>Producto</th>
                                <th style={{ padding: '5px 0', textAlign: 'center' }}>Cant.</th>
                                <th style={{ padding: '5px 0', textAlign: 'right' }}>Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {order.lines?.map((line, idx) => (
                                <tr key={idx} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '8px 0' }}>
                                        {getProductName(line.sku)}<br/>
                                        <span style={{fontSize: '0.8rem', color: '#888'}}>{line.sku}</span>
                                    </td>
                                    <td style={{ padding: '8px 0', textAlign: 'center' }}>{line.quantity}</td>
                                    <td style={{ padding: '8px 0', textAlign: 'right' }}>
                                        {formatCurrency(line.totalPrice || (line.unitPrice * line.quantity))}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Totales y Descuentos */}
                <div style={{ borderTop: '2px dashed #ccc', paddingTop: '15px', marginBottom: '20px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.95rem' }}>
                        <span>Subtotal:</span>
                        <span>{formatCurrency(order.subtotalAmount)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.95rem' }}>
                        <span>Costo de Envío:</span>
                        <span>{formatCurrency(order.shippingCost)}</span>
                    </div>
                    
                    {/* Solo mostramos el descuento si existe */}
                    {order.discountAmount > 0 && (
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px', fontSize: '0.95rem', color: '#10b981' }}>
                            <span>Descuento ({order.appliedBenefitName}):</span>
                            <span>-{formatCurrency(order.discountAmount)}</span>
                        </div>
                    )}
                    
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #eee', fontWeight: 'bold', fontSize: '1.2rem' }}>
                        <span>Total Pagado:</span>
                        <span>{formatCurrency(order.totalAmount)}</span>
                    </div>
                </div>

                {/* Resumen de Puntos */}
                <div style={{ backgroundColor: '#f8fafc', padding: '15px', borderRadius: '6px', fontSize: '0.9rem' }}>
                    <h4 style={{ margin: '0 0 5px 0', color: '#0f172a' }}>Resumen de Puntos</h4>
                    {order.pointsRedeemed > 0 && (
                        <p style={{ margin: '2px 0', color: '#ef4444' }}>Puntos canjeados: -{order.pointsRedeemed}</p>
                    )}
                    <p style={{ margin: '2px 0', color: '#10b981', fontWeight: 'bold' }}>Puntos ganados: +{order.pointsEarned}</p>
                </div>
                
                {/* Pie de página con seguimiento */}
                <div style={{ textAlign: 'center', marginTop: '20px', fontSize: '0.85rem', color: '#64748b' }}>
                    <p style={{ margin: '2px 0' }}>Estado de envío: {order.status === 'SHIPMENT_REQUESTED' ? 'Envío Solicitado' : order.status}</p>
                    {order.trackingCode && <p style={{ margin: '2px 0' }}>Código de seguimiento: <strong>{order.trackingCode}</strong></p>}
                    <p style={{ marginTop: '15px' }}>¡Gracias por su compra en SmartLogix!</p>
                </div>
            </div>

            {/* Botones de acción (no se imprimen) */}
            <div className="no-print" style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                <button onClick={handlePrint} style={{ backgroundColor: '#2563eb', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    🖨️ Imprimir / Guardar PDF
                </button>
                <button onClick={onClose} style={{ backgroundColor: '#64748b', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>
                    Nueva Compra
                </button>
            </div>
            
            {/* CSS inyectado para que al imprimir SOLO salga la boleta */}
            <style>{`
                @media print {
                    body * { visibility: hidden; }
                    #printable-receipt, #printable-receipt * { visibility: visible; }
                    #printable-receipt { position: absolute; left: 0; top: 0; width: 100%; max-width: none; box-shadow: none; border: none; }
                    .no-print { display: none !important; }
                    .sidebar { display: none !important; }
                }
            `}</style>
        </div>
    )
}

export default Receipt