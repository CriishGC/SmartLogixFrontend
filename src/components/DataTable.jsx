// ===== Capa Components: tabla generica reutilizable =====
// columns: [{ key, label, render?(row) }]
// data: array de objetos | rowKey: campo unico por fila
function DataTable({ columns, data, rowKey, loading, emptyMessage }) {
    if (loading) {
        return <p>Cargando...</p>
    }
    if (!data || data.length === 0) {
        return <p>{emptyMessage || "No hay registros."}</p>
    }

    return (
        <div className="table-wrap">
            <table>
                <thead>
                    <tr>
                        {columns.map((col) => (
                            <th key={col.key}>{col.label}</th>
                        ))}
                    </tr>
                </thead>
                <tbody>
                    {data.map((row) => (
                        <tr key={row[rowKey]}>
                            {columns.map((col) => (
                                <td key={col.key}>
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}

export default DataTable
