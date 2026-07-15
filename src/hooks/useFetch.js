// ===== Capa Hooks: carga de datos reutilizable (loading / error / reload) =====
import { useEffect, useState, useCallback } from "react"

export function useFetch(fetchFunction) {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")

    const reload = useCallback(async () => {
        setLoading(true)
        setError("")
        try {
            const result = await fetchFunction()
            setData(result || [])
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }, [fetchFunction])

    useEffect(() => {
        let active = true

        async function loadInitialData() {
            try {
                const result = await fetchFunction()
                if (active) setData(result || [])
            } catch (err) {
                if (active) setError(err.message)
            } finally {
                if (active) setLoading(false)
            }
        }

        loadInitialData()
        return () => {
            active = false
        }
    }, [fetchFunction])

    return { data, loading, error, reload, setData }
}
