import { useEffect, useRef } from "react"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

function ShipmentMap({ route, onClose }) {
    const mapContainerRef = useRef(null)

    useEffect(() => {
        if (!mapContainerRef.current || route?.mapStatus !== "AVAILABLE") {
            return undefined
        }

        const origin = [route.originLatitude, route.originLongitude]
        const destination = [
            route.destinationLatitude,
            route.destinationLongitude
        ]

        const map = L.map(mapContainerRef.current, {
            scrollWheelZoom: true
        })

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
            maxZoom: 19,
            attribution:
                '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map)

        const originMarker = L.circleMarker(origin, {
            radius: 8,
            color: "#0b5ed7",
            fillColor: "#0b5ed7",
            fillOpacity: 1
        })
            .bindPopup("Bodega de origen")
            .addTo(map)

        const destinationMarker = L.circleMarker(destination, {
            radius: 8,
            color: "#c0392b",
            fillColor: "#c0392b",
            fillOpacity: 1
        })
            .bindPopup(route.destinationAddress)
            .addTo(map)

        const layers = [originMarker, destinationMarker]

        try {
            const geometry =
                typeof route.routeGeometry === "string"
                    ? JSON.parse(route.routeGeometry)
                    : route.routeGeometry

            if (geometry?.coordinates?.length) {
                const routeLayer = L.geoJSON(geometry, {
                    style: {
                        color: "#2563eb",
                        weight: 5,
                        opacity: 0.8
                    }
                }).addTo(map)
                layers.push(routeLayer)
            }
        } catch {
            // Los marcadores siguen disponibles si la geometria no es valida.
        }

        const group = L.featureGroup(layers)
        map.fitBounds(group.getBounds().pad(0.15))

        return () => map.remove()
    }, [route])

    if (!route) return null

    return (
        <section className="card shipment-map-card">
            <div className="card-head">
                <div>
                    <h2>Ruta del envio {route.trackingCode}</h2>
                    <p className="map-provider">{route.provider}</p>
                </div>
                <button className="btn-secondary" onClick={onClose}>
                    Cerrar mapa
                </button>
            </div>

            <div className="route-summary">
                <div>
                    <span>Distancia</span>
                    <strong>{route.distanceKm} km</strong>
                </div>
                <div>
                    <span>Duracion estimada</span>
                    <strong>{route.estimatedDurationMinutes} min</strong>
                </div>
                <div>
                    <span>Destino</span>
                    <strong>{route.destinationAddress}</strong>
                </div>
            </div>

            <div
                ref={mapContainerRef}
                className="shipment-map"
                aria-label={`Mapa de la ruta ${route.trackingCode}`}
            />
        </section>
    )
}

export default ShipmentMap
