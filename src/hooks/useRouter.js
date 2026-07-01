// ===== Capa Hooks: ruteo basado en el hash de la URL =====
import { useEffect, useState } from "react"

function getHashRoute() {
    return window.location.hash.replace("#/", "")
}

export function useRouter(defaultRoute) {
    const [current, setCurrent] = useState(getHashRoute() || defaultRoute)

    useEffect(() => {
        function handleHashChange() {
            setCurrent(getHashRoute() || defaultRoute)
        }
        window.addEventListener("hashchange", handleHashChange)
        handleHashChange()
        return () => window.removeEventListener("hashchange", handleHashChange)
    }, [defaultRoute])

    return current
}
