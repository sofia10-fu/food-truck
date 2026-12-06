# Food Truck — Sistema de gestión de pedidos

Aplicación web para registrar los pedidos de un food truck y seguirlos en un tablero Kanban hasta su entrega. Las reglas de negocio se garantizan en el backend.

**Opción elegida:** C · Pedidos de un food truck (módulo integrador).

| | Enlace |
|---|---|
| Aplicación (frontend) | https://food-truck-a5u6.vercel.app |
| API (backend) | https://food-truck-orpin-nu.vercel.app/api/pedidos |
| Tablero de Trello | https://trello.com/b/9aE18Eh1 |

## Tecnologías
- Backend: Node.js, Express, MongoDB (Mongoose), Jest, Supertest, ESLint.
- Frontend: React, Vite, Tailwind CSS, Fetch API, Vitest, Testing Library.
- JavaScript con ES Modules.

## Requisitos previos
- Node.js 22 (22.12 o superior) y npm.
- Una base de datos en MongoDB Atlas.

## Instalación
```bash
cd backend
npm install
cd ../frontend
npm install
```

## Configuración
Copiá cada `.env.example` como `.env` en la misma carpeta. Los `.env` no se suben al repositorio.

| Archivo | Variable | Ejemplo |
|---|---|---|
| `backend/.env` | `PORT` | `4000` |
| `backend/.env` | `MONGODB_URI` | `mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/food-truck` |
| `backend/.env` | `CORS_ORIGIN` | `http://localhost:5173` |
| `frontend/.env` | `VITE_API_URL` | `http://localhost:4000` |

### MongoDB Atlas
1. Creá un clúster.
2. En **Database Access**, creá un usuario con lectura y escritura.
3. En **Network Access**, agregá tu IP.
4. En **Connect → Drivers**, copiá la cadena y pegala en `MONGODB_URI`, con el nombre de base `food-truck`.

Si la contraseña tiene caracteres especiales, codificalos (`@` es `%40`).

## Ejecución

| Acción | Carpeta | Comando |
|---|---|---|
| API en desarrollo | `backend` | `npm run dev` |
| API en producción | `backend` | `npm start` |
| Frontend en desarrollo | `frontend` | `npm run dev` |
| Compilar frontend | `frontend` | `npm run build` |
| Ver la compilación | `frontend` | `npm run preview` |
| Pruebas | cada carpeta | `npm test` |
| ESLint | cada carpeta | `npm run lint` |

La aplicación queda en `http://localhost:5173`.

## Pruebas
- **Backend** (Jest y Supertest): unitarias y de integración de los endpoints, con sus casos borde. Usan una base temporal (mongodb-memory-server) y no tocan Atlas. La primera ejecución descarga MongoDB, de varios cientos de MB.
- **Frontend** (Vitest y Testing Library): componentes y página del tablero, con los estados de carga, vacío y error. Reemplazan la capa de servicios, así que no necesitan la API.

## Despliegue en Vercel

> **Solo demo:** la API es pública y no tiene autenticación. Usá únicamente datos ficticios.

Se crean dos proyectos a partir del mismo repositorio, cambiando **Root Directory**. No hace falta `vercel.json`.

### Variables del proyecto backend (Root Directory: `backend`)

| Variable | Descripción | Formato de ejemplo |
|---|---|---|
| `MONGODB_URI` | Conexión a Atlas, con el nombre de la base | `mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/<base>?retryWrites=true&w=majority` |
| `CORS_ORIGIN` | Dirección pública del frontend, sin `/` final | `https://<proyecto-frontend>.vercel.app` |

`PORT` no se usa en Vercel.

### Variables del proyecto frontend (Root Directory: `frontend`)

| Variable | Descripción | Formato de ejemplo |
|---|---|---|
| `VITE_API_URL` | Dirección pública del backend, sin `/api`. Se aplica al compilar: si cambia, volvé a desplegar | `https://<proyecto-backend>.vercel.app` |

### Pasos
1. En Atlas, creá un usuario exclusivo para la demo, con contraseña larga y permisos solo sobre su base.
2. En **Network Access**, autorizá `0.0.0.0/0`: Vercel no tiene IP de salida fijas por defecto. La base queda protegida solo por las credenciales.
3. Creá el proyecto backend con `MONGODB_URI` y desplegalo.
4. Creá el proyecto frontend con `VITE_API_URL` y desplegalo.
5. Cargá `CORS_ORIGIN` en el backend y volvé a desplegarlo.
6. Probá crear un pedido y avanzarlo desde la dirección pública.

`CORS_ORIGIN` admite un solo origen: las vistas previas del frontend no pueden llamar a la API.

Referencia: [Express en Vercel](https://vercel.com/docs/frameworks/backend/express).

## Estructura
```
food-truck/
├── backend/
│   ├── src/        config, models, controllers, services, routes,
│   │               middlewares, validators, utils, app.js, server.js
│   └── tests/      unit, integration
├── frontend/
│   └── src/        components, pages, hooks, services, utils
└── docs/           especificación, historias de usuario, arquitectura
```

## Modelo de datos: `Pedido`

| Campo | Tipo | Descripción |
|---|---|---|
| `_id` | ObjectId | Generado por MongoDB |
| `cliente` | String | Obligatorio |
| `items` | Array | Al menos uno: `nombre`, `cantidad`, `precioUnitario` |
| `total` | Number | Calculado por el backend |
| `estado` | String | Estado actual |
| `fecha` | Date | Fecha de creación (UTC) |

## Flujo de estados
```
recibido → en_preparacion → listo → entregado
```
No se puede retroceder, saltear estados ni avanzar un pedido entregado.

## Reglas de negocio
- El nombre del cliente y el de cada ítem son obligatorios.
- La cantidad es un entero mayor que cero.
- El precio es un número mayor o igual a cero, con hasta dos decimales.
- El total se calcula en centavos; se ignoran el total, el estado y la fecha enviados al crear.
- El avance usa una actualización atómica condicionada al estado actual.

## Documentación y uso de la IA
- [docs/api.md](docs/api.md): referencia de la API.
- [docs/user-stories.md](docs/user-stories.md): historias de usuario (en Trello manda el tablero).
- [CLAUDE.md](CLAUDE.md): reglas que siguió Claude Code durante el desarrollo.
- [docs/prompts.md](docs/prompts.md): prompts principales, en orden.
- [docs/reflexion.md](docs/reflexion.md): reflexión sobre el desarrollo con IA.

## API
Referencia completa: [docs/api.md](docs/api.md).
Éxito: `{ "success": true, "data": ... }`. Error: `{ "success": false, "message": "..." }`.

### POST /api/pedidos
Crea un pedido.
```json
{
  "cliente": "Juan Pérez",
  "items": [
    { "nombre": "Hamburguesa", "cantidad": 2, "precioUnitario": 5000 },
    { "nombre": "Papas fritas", "cantidad": 1, "precioUnitario": 2500 }
  ]
}
```
Respuesta `201`:
```json
{
  "success": true,
  "data": {
    "_id": "665f1c2e9b1d4a0012345678",
    "cliente": "Juan Pérez",
    "items": [
      { "nombre": "Hamburguesa", "cantidad": 2, "precioUnitario": 5000 },
      { "nombre": "Papas fritas", "cantidad": 1, "precioUnitario": 2500 }
    ],
    "total": 12500,
    "estado": "recibido",
    "fecha": "2026-12-03T18:00:00.000Z"
  }
}
```
Datos inválidos, `400`:
```json
{ "success": false, "message": "El pedido debe contener al menos un ítem." }
```

### PATCH /api/pedidos/:id/avanzar
Pasa al siguiente estado. No recibe estado destino.

- `200`: pedido actualizado.
- `400`: identificador inválido o cuerpo con `estado`.
- `404`: pedido inexistente.
- `409`: pedido ya entregado o modificado en simultáneo.

```json
{ "success": false, "message": "El pedido ya fue entregado y no puede avanzar." }
```

### GET /api/pedidos/pendientes
`200` con los pedidos `recibido`, `en_preparacion` y `listo`, del más antiguo al más nuevo (desempata `_id`). Sin resultados:
```json
{ "success": true, "data": [] }
```

### GET /api/pedidos
`200` con todos los pedidos, incluidos los entregados, en el mismo orden y formato.

## Limitaciones
Sin autenticación, edición, eliminación ni cancelación de pedidos. Los listados no tienen paginación y la pantalla no se actualiza sola con cambios hechos desde otro dispositivo.
