# Historias de usuario

Fuente: [tablero de Trello](https://trello.com/b/9aE18Eh1).
Si hay diferencias, manda Trello.

## TASK-01 Crear pedido
**Como** encargado del food truck
**quiero** registrar un pedido con el nombre del cliente y sus ítems
**para** que entre en la cola de preparación.

**Criterios de aceptación**
- [ ] Sin nombre de cliente, sin ítems o con un ítem sin nombre, responde 400 y no se guarda.
- [ ] La cantidad es un entero mayor que 0 y el precio un número mayor o igual a 0, con hasta dos decimales.
- [ ] El backend calcula el total e ignora el total, estado y fecha enviados.
- [ ] El pedido válido responde 201, queda en `recibido` y sigue visible al recargar.
- [ ] El formulario permite agregar y quitar ítems y muestra subtotales y total estimado.

## TASK-02 Avanzar estado del pedido
**Como** encargado del food truck
**quiero** avanzar un pedido al siguiente estado
**para** reflejar su preparación y entrega.

**Criterios de aceptación**
- [ ] El orden es `recibido` → `en_preparacion` → `listo` → `entregado`, y el cambio persiste.
- [ ] Un pedido `entregado` no muestra botón y la API responde 409.
- [ ] Una solicitud con el campo `estado` o un identificador inválido responde 400.
- [ ] Un pedido inexistente responde 404.
- [ ] Ante dos avances simultáneos desde el mismo estado, no se saltea ningún estado y el conflicto responde 409.

## TASK-03 Ver pedidos pendientes
**Como** cocinero
**quiero** ver la cola de pedidos pendientes
**para** prepararlos por orden de llegada.

**Criterios de aceptación**
- [ ] Muestra solo `recibido`, `en_preparacion` y `listo`.
- [ ] Ordena del más antiguo al más nuevo.
- [ ] Sin pendientes, la API devuelve `[]` y la pantalla muestra un mensaje de cola vacía.

## TASK-04 Ver tablero Kanban
**Como** encargado del food truck
**quiero** ver los pedidos agrupados por estado
**para** saber en qué punto está cada uno.

**Criterios de aceptación**
- [ ] Hay cuatro columnas, cada una con su cantidad y en orden cronológico.
- [ ] Cada tarjeta muestra cliente, identificador, fecha local, ítems, cantidades, precios, total, estado y el botón que corresponda.
- [ ] El encabezado muestra el nombre de la aplicación, la cantidad de pendientes y el botón de nuevo pedido.
- [ ] Muestra carga, error y columnas vacías.
- [ ] Se puede usar en teléfono, tablet y computadora.

## TASK-05 Recibir errores claros
**Como** encargado del food truck
**quiero** recibir mensajes claros cuando algo falla
**para** saber qué corregir o reintentar.

**Criterios de aceptación**
- [ ] Los errores de la API usan `{ "success": false, "message": "..." }`.
- [ ] Un error inesperado responde 500 sin detalles internos.
- [ ] La pantalla muestra mensajes de error y de éxito.
- [ ] Los botones se deshabilitan mientras se envía la solicitud.

## TASK-06 Verificar y documentar la entrega
**Como** responsable del proyecto
**quiero** contar con pruebas y documentación
**para** comprobar que el sistema cumple las reglas.

**Criterios de aceptación**
- [ ] Las pruebas de la sección 3.5 de la especificación pasan sobre una base aislada.
- [ ] ESLint y la compilación del frontend terminan sin errores.
- [ ] El README explica instalación, variables, ejecución y los cuatro endpoints.
