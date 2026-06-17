import { useState } from "react"
import { getMyPoints, getBenefits, redeemBenefit } from "../service/pointsService"
import { useFetch } from "../hooks/useFetch"
import { formatDateTime } from "../utils/formatters"
import Alert from "../components/Alert"
import DataTable from "../components/DataTable"

function PointsPage() {
    const {
        data: summary,
        loading: loadingSummary,
        error: summaryError,
        reload: reloadSummary
    } = useFetch(getMyPoints)

    const {
        data: benefits,
        loading: loadingBenefits,
        error: benefitsError,
        reload: reloadBenefits
    } = useFetch(getBenefits)

    const [message, setMessage] = useState("")
    const [actionError, setActionError] = useState("")

    async function handleRedeem(benefitId) {
        setMessage("")
        setActionError("")

        try {
            await redeemBenefit(benefitId)
            setMessage("Beneficio canjeado correctamente")
            await reloadSummary()
            await reloadBenefits()
        } catch (err) {
            setActionError(err.message)
        }
    }

    const transactions = summary?.transactions || []

    const transactionColumns = [
        {
            key: "type",
            label: "Tipo",
            render: (t) => t.type === "EARN" ? "Acumulación" : "Canje"
        },
        {
            key: "points",
            label: "Puntos",
            render: (t) => t.type === "EARN" ? `+${t.points}` : `-${t.points}`
        },
        { key: "description", label: "Descripción" },
        { key: "orderNumber", label: "Orden", render: (t) => t.orderNumber || "-" },
        { key: "createdAt", label: "Fecha", render: (t) => formatDateTime(t.createdAt) }
    ]

    const benefitColumns = [
        { key: "name", label: "Beneficio" },
        { key: "description", label: "Descripción" },
        { key: "requiredPoints", label: "Puntos requeridos" },
        {
            key: "actions",
            label: "Acciones",
            render: (b) => (
                <button onClick={() => handleRedeem(b.id)}>
                    Canjear
                </button>
            )
        }
    ]

    return (
        <main className="page">
            <header className="page-header">
                <h1>Mis puntos</h1>
                <p>Consulta tus puntos acumulados y canjea beneficios.</p>
            </header>

            <Alert type="ok" message={message} />
            <Alert type="error" message={actionError || summaryError || benefitsError} />

            <section className="card">
                <h2>Puntos disponibles</h2>

                {loadingSummary ? (
                    <p>Cargando...</p>
                ) : (
                    <div className="points-box">
                        <strong style={{ fontSize: "2rem" }}>
                            {summary?.pointsBalance || 0}
                        </strong>
                        <span> puntos</span>
                    </div>
                )}
            </section>

            <section className="card">
                <div className="card-head">
                    <h2>Beneficios disponibles</h2>
                    <button className="btn-secondary" onClick={reloadBenefits}>
                        Refrescar
                    </button>
                </div>

                <DataTable
                    columns={benefitColumns}
                    data={benefits}
                    rowKey="id"
                    loading={loadingBenefits}
                    emptyMessage="No hay beneficios disponibles."
                />
            </section>

            <section className="card">
                <div className="card-head">
                    <h2>Historial de puntos</h2>
                    <button className="btn-secondary" onClick={reloadSummary}>
                        Refrescar
                    </button>
                </div>

                <DataTable
                    columns={transactionColumns}
                    data={transactions}
                    rowKey="createdAt"
                    loading={loadingSummary}
                    emptyMessage="No tienes movimientos de puntos."
                />
            </section>
        </main>
    )
}

export default PointsPage