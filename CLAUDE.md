# Food Truck

App de gestión de pedidos de un food truck: registrar pedidos y avanzarlos por `recibido` → `en_preparacion` → `listo` → `entregado` en un tablero Kanban. Las reglas de negocio se garantizan en el backend.

## Stack
MongoDB + Express + React (Vite) + Node.js. JavaScript con ESM, sin TypeScript. Tailwind CSS. Jest y Supertest en el backend; Vitest y Testing Library en el frontend. ESLint.

## Estructura
- `frontend/`: app React (Vite). Ver `frontend/CLAUDE.md`.
- `backend/`: API Express + Mongoose. Ver `backend/CLAUDE.md`.
- `docs/`: especificación (`requirements.md`), historias de usuario y arquitectura.

## Alcance
Única entidad: `Pedido`. Fuera de alcance: autenticación, usuarios, roles, clientes o catálogo propios, stock, pagos, facturación, editar, eliminar o cancelar pedidos, cambiar estados a mano, drag and drop, WebSockets, microservicios y Redux. Detalle en `docs/requirements.md`.

## Reglas
- Antes de escribir código, explicá qué entendiste y proponé un plan por etapa. Esperá mi aprobación.
- No agregues funcionalidades fuera de la historia o tarea pedida.
- No instales librerías sin preguntar: presentá la lista de dependencias y esperá una aprobación.
- Nunca escribas claves, tokens ni contraseñas en el código ni en archivos del repositorio.
- No afirmes que una prueba o verificación pasó si no la ejecutaste.
- Si un test falla, no lo modifiques para que pase: corregí el código. Si el test está mal, explicá por qué y esperá mi aprobación antes de cambiarlo.
- Las historias de usuario y sus criterios de aceptación están en el tablero de Trello
(https://trello.com/b/9aE18Eh1). Si difieren de `docs/`, manda Trello.
- Cada tarea se identifica como TASK-XX.
