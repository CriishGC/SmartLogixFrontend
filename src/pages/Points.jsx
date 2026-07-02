import { useState } from "react"

import {
    getMyPoints,
    getBenefits,
    getSelectedBenefit,
    selectBenefit,
    cancelSelectedBenefit
} from "../service/pointsService"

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

    const {
        data: selectionData,
        loading: loadingSelection,
        error: selectionError,
        reload: reloadSelection
    } = useFetch(getSelectedBenefit)

    const [message, setMessage] = useState("")
    const [actionError, setActionError] = useState("")
    const [processing, setProcessing] = useState(false)

    const selectedBenefit =
        selectionData && !Array.isArray(selectionData)
            ? selectionData
            : null

    async function refreshPointsData() {
        await Promise.all([
            reloadSummary(),
            reloadBenefits(),
            reloadSelection()
        ])
    }

    async function handleSelectBenefit(benefit) {
        setMessage("")
        setActionError("")

        const currentPoints = summary?.pointsBalance || 0

        if (currentPoints < benefit.requiredPoints) {
            setActionError(
                "No tienes puntos suficientes para seleccionar este beneficio."
            )
            return
        }

        try {
            setProcessing(true)

            await selectBenefit(benefit.id)

            setMessage(
                `${benefit.name} quedó seleccionado para tu próxima compra. ` +
                "Tus puntos se descontarán solo cuando se registre la venta."
            )

            await refreshPointsData()
        } catch (err) {
            setActionError(err.message)
        } finally {
            setProcessing(false)
        }
    }

    async function handleCancelSelection() {
        setMessage("")
        setActionError("")

        try {
            setProcessing(true)

            await cancelSelectedBenefit()

            setMessage(
                "Beneficio cancelado correctamente. Tus puntos no fueron descontados."
            )

            await refreshPointsData()
        } catch (err) {
            setActionError(err.message)
        } finally {
            setProcessing(false)
        }
    }

    function transactionTypeLabel(type) {
        if (type === "EARN") return "Acumulación"
        if (type === "REDEEM") return "Beneficio aplicado"
        return type || "-"
    }

    function transactionPointsLabel(transaction) {
        if (transaction.type === "EARN") {
            return `+${transaction.points}`
        }

        if (transaction.type === "REDEEM") {
            return `-${transaction.points}`
        }

        return transaction.points
    }

    const transactionColumns = [
        {
            key: "type",
            label: "Tipo",
            render: (transaction) => transactionTypeLabel(transaction.type)
        },
        {
            key: "points",
            label: "Puntos",
            render: (transaction) => transactionPointsLabel(transaction)
        },
        {
            key: "description",
            label: "Descripción"
        },
        {
            key: "orderNumber",
            label: "Orden",
            render: (transaction) => transaction.orderNumber || "-"
        },
        {
            key: "createdAt",
            label: "Fecha",
            render: (transaction) => formatDateTime(transaction.createdAt)
        }
    ]

    const benefitColumns = [
        {
            key: "name",
            label: "Beneficio"
        },
        {
            key: "description",
            label: "Descripción"
        },
        {
            key: "requiredPoints",
            label: "Puntos requeridos"
        },
        {
            key: "actions",
            label: "Acciones",
            render: (benefit) => {
                const isSelected = selectedBenefit?.benefitId === benefit.id
                const hasEnoughPoints =
                    (summary?.pointsBalance || 0) >= benefit.requiredPoints

                return (
                    <button
                        onClick={() => handleSelectBenefit(benefit)}
                        disabled={processing || isSelected || !hasEnoughPoints}
                    >
                        {isSelected
                            ? "Seleccionado"
                            : "Seleccionar para próxima compra"}
                    </button>
                )
            }
        }
    ]

    return (
        <main className="page">
            <header className="page-header">
                <h1>Mis puntos</h1>
                <p>
                    Consulta tus puntos y selecciona un beneficio para tu próxima compra.
                </p>
            </header>

            <Alert type="ok" message={message} />

            <Alert
                type="error"
                message={
                    actionError ||
                    summaryError ||
                    benefitsError ||
                    selectionError
                }
            />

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
                <h2>Beneficio seleccionado</h2>

                {loadingSelection ? (
                    <p>Cargando...</p>
                ) : selectedBenefit ? (
                    <>
                        <p>
                            <strong>{selectedBenefit.benefitName}</strong>
                        </p>

                        <p>
                            Puntos requeridos:{" "}
                            {selectedBenefit.requiredPoints}
                        </p>

                        <p>
                            Se aplicará automáticamente en tu próxima compra.
                            Tus puntos aún no han sido descontados.
                        </p>

                        <button
                            type="button"
                            className="btn-danger"
                            onClick={handleCancelSelection}
                            disabled={processing}
                        >
                            Cancelar beneficio seleccionado
                        </button>
                    </>
                ) : (
                    <p>
                        No tienes un beneficio seleccionado para tu próxima compra.
                    </p>
                )}
            </section>

            <section className="card">
                <div className="card-head">
                    <h2>Beneficios disponibles</h2>

                    <button
                        className="btn-secondary"
                        onClick={reloadBenefits}
                        disabled={processing}
                    >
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

                    <button
                        className="btn-secondary"
                        onClick={reloadSummary}
                        disabled={processing}
                    >
                        Refrescar
                    </button>
                </div>

                <DataTable
                    columns={transactionColumns}
                    data={summary?.transactions || []}
                    rowKey="createdAt"
                    loading={loadingSummary}
                    emptyMessage="No tienes movimientos de puntos."
                />
            </section>
        </main>
    )
}

export default PointsPage