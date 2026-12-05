# API de pedidos

API REST en JSON para registrar pedidos y seguirlos hasta la entrega.

## Datos generales

| | |
|---|---|
| URL base en desarrollo | `http://localhost:4000` |
| URL base en producción | `https://<proyecto-backend>.vercel.app` |
| Formato | JSON (`Content-Type: application/json`) |
| Autenticación | No tiene. Usar solo datos ficticios si la API es pública |
| CORS | Un único origen permitido, definido en `CORS_ORIGIN` |

| Método | Ruta | Función |
|---|---|---|
| `POST` | `/api/pedidos` | Crear un pedido |
| `PATCH` | `/api/pedidos/:id/avanzar` | Avanzar al siguiente estado |
| `GET` | `/api/pedidos/pendientes` | Listar los pedidos no entregados |
| `GET` | `/api/pedidos` | Listar todos los pedidos |

### Formato de las respuestas
```json
{ "success": true, "data": {} }
```
```json
{ "success": false, "message": "Descripción del error." }
```

## El recurso `Pedido`

| Campo | Tipo | Descripción |
|---|---|---|
| `_id` | string | Identificador de 24 caracteres hexadecimales |
| `cliente` | string | Nombre del cliente |
| `items` | array | Ítems del pedido (al menos uno) |
| `items[].nombre` | string | Nombre del producto |
| `items[].cantidad` | number | Entero mayor que cero |
| `items[].precioUnitario` | number | Mayor o igual a cero, hasta dos decimales |
| `total` | number | Calculado por el backend |
| `estado` | string | `recibido`, `en_preparacion`, `listo` o `entregado` |
| `fecha` | string | Fecha de creación, ISO 8601 en UTC |

El orden de las propiedades en el JSON puede variar.

### Estados
```
recibido → en_preparacion → listo → entregado
```
Solo se avanza un paso por solicitud. No se puede retroceder ni saltear.

## POST /api/pedidos

Crea un pedido en estado `recibido`.

### Cuerpo

| Campo | Obligatorio | Reglas |
|---|---|---|
| `cliente` | Sí | Texto que no sea solo espacios |
| `items` | Sí | Array con al menos un elemento |
| `items[].nombre` | Sí | Texto que no sea solo espacios |
| `items[].cantidad` | Sí | Número entero mayor que cero (`"2"` no es válido) |
| `items[].precioUnitario` | Sí | Número mayor o igual a cero, hasta dos decimales |

Se quitan los espacios de los extremos de los textos. Cualquier otro campo, incluidos `total`, `estado`, `fecha` e `_id`, se ignora.

### Ejemplo
```bash
curl -X POST http://localhost:4000/api/pedidos \
  -H "Content-Type: application/json" \
  -d '{"cliente":"Juan Pérez","items":[{"nombre":"Hamburguesa","cantidad":2,"precioUnitario":5000},{"nombre":"Papas fritas","cantidad":1,"precioUnitario":2500}]}'
```
El ejemplo usa sintaxis de Bash (por ejemplo, Git Bash en Windows).

### Respuesta `201 Created`
```json
{
  "success": true,
  "data": {
    "_id": "6b1460b619aab4242a09ac3a",
    "cliente": "Juan Pérez",
    "items": [
      { "nombre": "Hamburguesa", "cantidad": 2, "precioUnitario": 5000 },
      { "nombre": "Papas fritas", "cantidad": 1, "precioUnitario": 2500 }
    ],
    "total": 12500,
    "estado": "recibido",
    "fecha": "2026-12-05T19:06:30.786Z"
  }
}
```

### Errores `400`

| Causa | `message` |
|---|---|
| Falta el cliente | `El nombre del cliente es obligatorio.` |
| Faltan ítems | `El pedido debe contener al menos un ítem.` |
| Ítem que no es un objeto | `Ítem 1: formato inválido.` |
| Ítem sin nombre | `Ítem 1: el nombre es obligatorio.` |
| Cantidad inválida | `Ítem 1: la cantidad debe ser un número entero mayor que cero.` |
| Precio inválido | `Ítem 1: el precio unitario debe ser un número mayor o igual a cero.` |
| Más de dos decimales | `Ítem 1: el precio unitario admite como máximo dos decimales.` |
| Importe fuera de rango | `El importe del pedido es demasiado grande.` |

El número de `Ítem` indica su posición, empezando en 1. Se informa el primer error encontrado.

## PATCH /api/pedidos/:id/avanzar

Pasa el pedido al siguiente estado, que decide el backend. No necesita cuerpo.

```bash
curl -X PATCH http://localhost:4000/api/pedidos/6b1460b619aab4242a09ac3a/avanzar
```

### Respuesta `200 OK`
Devuelve el pedido actualizado. Solo cambia `estado`.
```json
{
  "success": true,
  "data": {
    "_id": "6b1460b619aab4242a09ac3a",
    "cliente": "Juan Pérez",
    "items": [
      { "nombre": "Hamburguesa", "cantidad": 2, "precioUnitario": 5000 },
      { "nombre": "Papas fritas", "cantidad": 1, "precioUnitario": 2500 }
    ],
    "total": 12500,
    "estado": "en_preparacion",
    "fecha": "2026-12-05T19:06:30.786Z"
  }
}
```

### Errores

| Código | Causa | `message` |
|---|---|---|
| 400 | Identificador mal formado | `El identificador del pedido no es válido.` |
| 400 | El cuerpo incluye `estado` | `No se permite enviar el campo estado.` |
| 400 | Cuerpo que no es JSON | `El cuerpo de la solicitud debe ser JSON o estar vacío.` |
| 404 | El pedido no existe | `Pedido no encontrado.` |
| 409 | Ya está entregado | `El pedido ya fue entregado y no puede avanzar.` |
| 409 | Cambió durante la operación | `El pedido cambió mientras se procesaba. Volvé a intentarlo.` |

**Concurrencia:** el cambio se guarda solo si el estado sigue siendo el que se leyó. Dos solicitudes que leen el mismo estado producen un `200` y un `409`. Dos solicitudes consecutivas son válidas y avanzan dos pasos, por eso conviene no reintentar a ciegas: consultá primero el estado actual.

## GET /api/pedidos/pendientes

Devuelve los pedidos `recibido`, `en_preparacion` y `listo`, ordenados por `fecha` ascendente y, ante fechas iguales, por `_id`.

```bash
curl http://localhost:4000/api/pedidos/pendientes
```

### Respuesta `200 OK`
```json
{
  "success": true,
  "data": [
    {
      "_id": "6b1460b619aab4242a09ac3a",
      "cliente": "Juan Pérez",
      "items": [{ "nombre": "Hamburguesa", "cantidad": 2, "precioUnitario": 5000 }],
      "total": 10000,
      "estado": "en_preparacion",
      "fecha": "2026-12-05T19:06:30.786Z"
    }
  ]
}
```
Sin pedidos pendientes: `{ "success": true, "data": [] }`.

## GET /api/pedidos

Devuelve todos los pedidos, incluidos los entregados, con el mismo orden y formato que el listado de pendientes. No tiene filtros ni paginación.

```bash
curl http://localhost:4000/api/pedidos
```

## Errores comunes a la API

| Código | Causa | `message` |
|---|---|---|
| 400 | JSON mal formado | `El cuerpo de la solicitud no es un JSON válido.` |
| 404 | Ruta inexistente | `Ruta no encontrada.` |
| 413 | Cuerpo mayor al límite de Express (100 KB) | `El cuerpo de la solicitud es demasiado grande.` |
| 4xx | El cuerpo no se puede leer (por ejemplo, charset no soportado) | `No se pudo leer el cuerpo de la solicitud.` |
| 500 | Error inesperado o base de datos no disponible | `Error interno del servidor.` |

Las respuestas `500` no incluyen detalles internos; quedan en los registros del servidor.

## Fuera de alcance
No hay endpoints para consultar un pedido individual, editar, eliminar o cancelar pedidos, ni para fijar un estado.
