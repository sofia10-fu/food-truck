# Backend (Express + Mongoose)

## Capas (`src/`)
- `routes/`: solo define rutas y las conecta con controllers.
- `controllers/`: lee la request, llama al service y arma la respuesta HTTP.
- `services/`: reglas de negocio y acceso a datos. No conoce `req` ni `res`.
- `models/`: esquemas de Mongoose.
- `validators/`: validación de la entrada.
- `middlewares/`: manejo centralizado de errores.
- `config/`, `utils/`: configuración y utilidades.
- `app.js` configura Express; `server.js` inicia el servidor.

## API
- `POST /api/pedidos` (201)
- `PATCH /api/pedidos/:id/avanzar`
- `GET /api/pedidos/pendientes`
- `GET /api/pedidos`

## Reglas de negocio
- `total`, `estado` inicial y `fecha` los define el backend; se ignora lo que envíe el cliente.
- Al avanzar, un body con `estado` se rechaza (400).
- La secuencia de estados se define en un único lugar.
- Transiciones con actualización atómica condicionada al estado actual.
- Importes con hasta dos decimales; calcular evitando errores de punto flotante.
- Validar el ObjectId antes de consultar.
- Listados: `fecha` ascendente y luego `_id`, resueltos en la consulta.
- Fechas en UTC.

## Respuestas
- Éxito: `{ "success": true, "data": ... }`.
- Error: `{ "success": false, "message": "..." }`.
- 200, 201, 400 datos inválidos, 404 inexistente, 409 conflicto de estado, 500 sin detalles internos.

## Pruebas
- Jest y Supertest en `tests/unit` y `tests/integration`, con base aislada (mongodb-memory-server).
- Casos mínimos: sección 3.5 de `docs/requirements.md`.

## Otros
- ESM y `async/await`.
- Variables en `.env` (ver `.env.example`): `PORT`, `MONGODB_URI`, `CORS_ORIGIN`.
