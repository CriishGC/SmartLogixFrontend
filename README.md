# SmartLogix - Frontend

Frontend de la plataforma **SmartLogix** (gestion logistica para PYMEs eCommerce).
Construido con **React 19 + Vite**, consume los microservicios del backend a traves
del **API Gateway** (`http://localhost:8080`).

## Mapa de rutas

La pagina **Envios** incorpora un boton **Ver mapa**. La vista usa Leaflet y
teselas de OpenStreetMap para mostrar la bodega de origen, el destino, la ruta
calculada por el backend, la distancia y la duracion estimada. El mapa mantiene
visible la atribucion requerida por OpenStreetMap.

El destino puede escribirse como una direccion chilena completa o como
coordenadas en formato `latitud, longitud`.

## Tecnologias

- React 19
- Vite 8
- Fetch API (sin axios)
- Nginx (para servir el build en Docker)

## Arquitectura por capas

El proyecto sigue una **arquitectura por capas** que separa responsabilidades
para mantener el codigo limpio, testeable y mantenible:

```
src/router/      ->  Definicion de rutas y resolucion de la pagina actual.
src/layout/      ->  Estructura visual (sidebar + area de contenido).
src/pages/       ->  Componentes de pagina (UI + estado local).
src/components/  ->  Componentes reutilizables (tabla, alerta, badge, campo de form).
src/hooks/       ->  Hooks reutilizables (useAuth, useRouter, useFetch).
src/service/     ->  Reglas de negocio + validacion de sesion (token JWT).
src/api/         ->  Conoce los endpoints del backend y arma las peticiones HTTP.
src/middleware/  ->  Interceptores HTTP: logging, tiempos, codigos, formateo.
src/utils/       ->  Funciones puras (formatters, validators).
src/styles/      ->  Hojas de estilo CSS.
src/assets/      ->  Imagenes y recursos estaticos.
```

### Flujo de una peticion de datos

```
Page -> Service -> Api -> httpClient -> [Middleware] -> Gateway (backend)
```

- **Pages** usan **Components**, **Hooks**, **Layout** y **Styles**.
- **Components** usan **Service**, **Hooks** y **Utils**.
- **Service** aplica reglas (apoyado en **Utils**) y delega en **Api**.
- **Api** envia la peticion via **httpClient**, que pasa por el **Middleware**
  (registra accesos no autorizados, tiempos y codigos de respuesta, y formatea la data).

Patrones aplicados: **Service Layer**, **HTTP Client centralizado**,
**interceptores (Middleware)** y **componentes reutilizables**.

## CRUD por microservicio

Cada pagina cubre las operaciones que expone su microservicio:

| Microservicio       | Pagina        | Operaciones disponibles                                  |
|---------------------|---------------|----------------------------------------------------------|
| inventory-service   | Inventario    | Listar, Crear, Reservar, Liberar, Despachar stock        |
| order-service       | Pedidos       | Listar, Crear (con lineas dinamicas)                     |
| shipment-service    | Envios        | Listar, Crear, Actualizar estado del envio               |
| auth-service        | Login         | Autenticacion JWT                                        |

> Nota: order-service y shipment-service no exponen UPDATE/DELETE clasicos.
> Su gestion es por **cambios de estado** (ej: PLANNED -> IN_TRANSIT), por lo que
> el CRUD se adapta a las acciones de negocio reales del backend.

## Usuarios de prueba

| Usuario    | Contrasena  | Rol                   |
|------------|-------------|-----------------------|
| admin      | admin123    | ROLE_ADMIN            |
| usuario    | user123     | ROLE_USER             |
| bodeguero  | bodega123   | ROLE_WAREHOUSE_MANAGER|

## Requisitos previos

- El **backend** debe estar corriendo (gateway publicado en `localhost:8080`).
  Ver el repositorio del backend (`SmartLogix`) y ejecutar `docker compose up --build`.

---

## Ejecucion en modo desarrollo (sin Docker)

```bash
npm install
npm run dev
```

Abre la URL que muestra Vite (por defecto `http://localhost:5173`).

## Ejecucion con Docker (recomendado para la entrega)

El frontend se construye y se sirve con Nginx.

```bash
docker compose up --build
```

Luego abre: **http://localhost:5173**

Para detener:

```bash
docker compose down
```

### Levantar TODO junto (backend + frontend)

1. En la carpeta del **backend**, ejecuta:
   ```bash
   docker compose up --build -d
   ```
2. En la carpeta del **frontend**, ejecuta:
   ```bash
   docker compose up --build -d
   ```
3. Abre `http://localhost:5173` e inicia sesion con `admin / admin123`.

> Alternativa de un solo comando: copia el servicio `frontend` del
> `docker-compose.yml` de este repo dentro del `docker-compose.yml` del backend
> (ajustando `context` a la ruta del frontend) para levantar todo junto.

## Estructura del proyecto

```
fron_smart_logix/
├── Dockerfile            # Build multi-stage (Node -> Nginx)
├── nginx.conf            # Config Nginx para SPA
├── docker-compose.yml    # Orquestacion del frontend
├── package.json
├── vite.config.js
├── index.html
└── src/
    ├── api/              # Capa API (endpoints)
    │   ├── httpClient.js
    │   ├── authApi.js
    │   ├── inventoryApi.js
    │   ├── orderApi.js
    │   └── shipmentApi.js
    ├── middleware/       # Interceptores HTTP
    │   └── httpMiddleware.js
    ├── service/          # Capa de negocio
    │   ├── authService.js
    │   ├── inventoryService.js
    │   ├── orderService.js
    │   └── shipmentService.js
    ├── hooks/            # Hooks reutilizables
    │   ├── useAuth.js
    │   ├── useRouter.js
    │   └── useFetch.js
    ├── router/           # Definicion y resolucion de rutas
    │   ├── routes.js
    │   └── AppRouter.jsx
    ├── layout/           # Estructura visual
    │   ├── DashboardLayout.jsx
    │   └── Sidebar.jsx
    ├── components/       # Componentes reutilizables
    │   ├── Alert.jsx
    │   ├── Badge.jsx
    │   ├── DataTable.jsx
    │   └── FormField.jsx
    ├── pages/            # Capa de UI (paginas)
    │   ├── Login.jsx
    │   ├── Inventory.jsx
    │   ├── Order.jsx
    │   └── Shipments.jsx
    ├── utils/            # Funciones puras
    │   ├── formatters.js
    │   └── validators.js
    ├── styles/           # Hojas de estilo
    │   ├── App.css
    │   └── index.css
    ├── assets/           # Recursos estaticos
    ├── App.jsx
    └── main.jsx
```

## Configuracion del backend

La URL base del backend se define en `src/api/httpClient.js`:

```js
const API_URL_BASE = "http://localhost:8080"
```

Si el gateway corre en otra direccion/puerto, edita esa constante.
