> **Cambio de alcance (2026-12-03):** la colección de Postman y sus instrucciones quedan excluidas. Tampoco se implementa `GET /api/health`.

Proyecto: food-truck
# Food Truck — Sistema de gestión de pedidos

## 1. Objetivo

Desarrollar desde cero una aplicación web fullstack utilizando el stack MERN para gestionar los pedidos de un food truck, permitiendo registrar, organizar, preparar y entregar pedidos mediante un flujo de trabajo secuencial.

La aplicación debe contar con una interfaz de usuario basada en un tablero Kanban que permita visualizar los pedidos según su estado y avanzar en su proceso de preparación y entrega.

El propósito principal del proyecto es implementar reglas de negocio reales en el backend, evitando que la aplicación sea únicamente un CRUD tradicional.

Implementar una solución funcional, mantenible y de complejidad intermedia, aplicando buenas prácticas de programación sin introducir sobreingeniería.

## 2. Contexto

### 2.1. Descripción del negocio

Un food truck recibe pedidos de sus clientes, los registra y los prepara siguiendo un orden de llegada.

Cada pedido atraviesa obligatoriamente cuatro estados consecutivos:

1. Recibido.
2. En preparación.
3. Listo.
4. Entregado.

Los pedidos deben poder visualizarse según su estado y avanzar únicamente hacia el siguiente estado permitido.

El sistema debe garantizar la integridad de los datos y el cumplimiento de las reglas de negocio, independientemente de las acciones realizadas desde el frontend.

### 2.2. Stack tecnológico

**Backend:**

- Node.js.
- Express.
- MongoDB.
- Mongoose.
- JavaScript.
- Arquitectura MVC con capa de servicios.
- API REST.
- Jest y Supertest para pruebas automatizadas.

**Frontend:**

- React.
- Vite.
- JavaScript.
- Tailwind CSS.
- Fetch API o Axios para consumir la API REST.

**Herramientas adicionales:**

- Postman.
- Git.
- Variables de entorno mediante dotenv.
- ESLint.

### 2.3. Modelo de datos

La entidad principal y única del sistema será `Pedido`.

| Campo | Tipo | Descripción |
|---|---|---|
| _id | ObjectId | Identificador generado por MongoDB |
| cliente | String | Nombre del cliente |
| items | Array | Lista de ítems del pedido |
| total | Number | Importe total calculado por el backend |
| estado | String | Estado actual del pedido |
| fecha | Date | Fecha de creación del pedido |

Cada elemento del array `items` debe contener:

| Campo | Tipo | Descripción |
|---|---|---|
| nombre | String | Nombre del producto |
| cantidad | Number | Cantidad entera solicitada |
| precioUnitario | Number | Precio por unidad |

Los valores permitidos para el campo `estado` serán:

- `recibido`
- `en_preparacion`
- `listo`
- `entregado`

El cliente será un campo de texto y los ítems se ingresarán manualmente al registrar cada pedido.

No deben existir modelos independientes de clientes, productos, usuarios o categorías.

### 2.4. Endpoints de la API

Implementar los siguientes cuatro endpoints:

| Método | Ruta | Funcionalidad |
|---|---|---|
| POST | /api/pedidos | Crear un pedido |
| PATCH | /api/pedidos/:id/avanzar | Avanzar al siguiente estado |
| GET | /api/pedidos/pendientes | Listar pedidos pendientes |
| GET | /api/pedidos | Listar todos los pedidos |

Los primeros tres endpoints representan las funcionalidades principales del negocio. El cuarto es un endpoint complementario para visualizar todos los pedidos en el tablero Kanban.

#### Endpoint 1: Crear un pedido

`POST /api/pedidos`

Ejemplo de cuerpo de la solicitud:

```json
{
  "cliente": "Juan Pérez",
  "items": [
    {
      "nombre": "Hamburguesa",
      "cantidad": 2,
      "precioUnitario": 5000
    },
    {
      "nombre": "Papas fritas",
      "cantidad": 1,
      "precioUnitario": 2500
    }
  ]
}
```

Reglas de negocio:

- El pedido debe contener al menos un ítem.
- El nombre del cliente es obligatorio.
- El nombre de cada ítem es obligatorio.
- Las cantidades deben ser números enteros mayores a cero.
- Los precios unitarios deben ser números finitos mayores o iguales a cero.
- El total debe calcularse exclusivamente en el backend.
- Si el cliente envía un campo `total`, debe ignorarse.
- El estado inicial siempre debe ser `recibido`.
- La fecha debe generarse automáticamente en el backend.
- No se debe permitir que el cliente establezca el estado inicial ni la fecha.

El total se calculará mediante la suma del resultado de multiplicar la cantidad por el precio unitario de cada ítem.

Para el ejemplo anterior, el total será de 12.500.

Devolver el pedido creado y un código HTTP `201 Created`.

#### Endpoint 2: Avanzar el estado de un pedido

`PATCH /api/pedidos/:id/avanzar`

El endpoint no debe recibir un estado destino. El backend debe determinar automáticamente cuál es el siguiente estado válido a partir del estado actual.

La secuencia obligatoria es:

```text
recibido
    ↓
en_preparacion
    ↓
listo
    ↓
entregado
```

Reglas de negocio:

- Un pedido recibido solamente puede pasar a en preparación.
- Un pedido en preparación solamente puede pasar a listo.
- Un pedido listo solamente puede pasar a entregado.
- Un pedido entregado no puede avanzar.
- No se permite retroceder estados.
- No se permite saltear estados.
- Si se recibe un campo `estado` en el cuerpo de la solicitud, debe rechazarse.
- Si el pedido no existe, debe devolverse un error.
- La operación debe protegerse frente a actualizaciones concurrentes que puedan provocar transiciones inconsistentes.

El estado actual debe ser obtenido desde la base de datos, nunca desde información proporcionada por el frontend.

Devolver el pedido actualizado y un código HTTP `200 OK`.

#### Endpoint 3: Listar pedidos pendientes

`GET /api/pedidos/pendientes`

Debe devolver únicamente aquellos pedidos cuyo estado sea:

- `recibido`
- `en_preparacion`
- `listo`

Reglas de negocio:

- Excluir todos los pedidos entregados.
- Ordenar los pedidos por fecha de creación ascendente, del más antiguo al más nuevo.
- Utilizar el identificador como criterio secundario de orden cuando las fechas coincidan.
- Realizar el filtrado y ordenamiento directamente desde la consulta a MongoDB.
- Si no existen pedidos pendientes, devolver un array vacío.

Devolver un código HTTP `200 OK`.

#### Endpoint 4: Listar todos los pedidos

`GET /api/pedidos`

Debe devolver todos los pedidos registrados, independientemente de su estado, incluyendo los entregados.

Los pedidos deben ordenarse por fecha de creación ascendente, utilizando el identificador como criterio secundario.

Si no existen pedidos, devolver un array vacío y un código HTTP `200 OK`.

Este endpoint se utilizará principalmente para alimentar el tablero Kanban.

### 2.5. Interfaz de usuario

Desarrollar una interfaz moderna, minimalista, funcional y responsive, pensada para ser utilizada desde una computadora, tablet o teléfono móvil dentro de un food truck.

La interfaz principal debe contar con:

**Encabezado:**

- Nombre de la aplicación.
- Cantidad de pedidos pendientes.
- Botón para crear un nuevo pedido.

**Tablero Kanban:**

Organizar los pedidos en cuatro columnas:

- Recibidos.
- En preparación.
- Listos.
- Entregados.

Cada columna debe mostrar la cantidad de pedidos que contiene y mantener el orden cronológico correspondiente.

**Tarjetas de pedidos:**

Cada tarjeta debe mostrar:

- Nombre del cliente.
- Identificador del pedido.
- Fecha y hora de creación.
- Listado de ítems.
- Cantidades.
- Precios unitarios.
- Importe total.
- Estado actual.
- Botón para avanzar al siguiente estado.

El texto del botón debe adaptarse al estado del pedido:

| Estado actual | Texto del botón |
|---|---|
| Recibido | Iniciar preparación |
| En preparación | Marcar como listo |
| Listo | Marcar como entregado |
| Entregado | Sin botón de avance |

No implementar drag and drop. Las transiciones deben realizarse mediante los botones correspondientes para mantener un flujo de trabajo claro y controlado.

**Formulario de creación de pedidos:**

Implementar un formulario mediante un modal o panel que permita:

- Ingresar el nombre del cliente.
- Agregar dinámicamente múltiples ítems.
- Eliminar ítems antes de confirmar el pedido.
- Ingresar nombre, cantidad y precio unitario.
- Visualizar el subtotal de cada ítem.
- Visualizar un total estimado.
- Confirmar o cancelar la creación.

El total mostrado en el frontend será únicamente informativo. El importe definitivo será el calculado por el backend.

**Vista de pedidos pendientes:**

Incorporar una vista o filtro que consuma específicamente el endpoint `GET /api/pedidos/pendientes` y permita visualizar la cola de trabajo ordenada cronológicamente.

**Experiencia de usuario:**

- Mostrar indicadores de carga.
- Mostrar mensajes de error y éxito.
- Mostrar estados vacíos cuando no existan pedidos.
- Deshabilitar los botones durante las solicitudes correspondientes para evitar envíos duplicados.
- Actualizar la interfaz después de crear un pedido o avanzar su estado sin recargar la página.
- Utilizar colores diferenciados para identificar los estados.
- Utilizar componentes reutilizables.
- Garantizar la accesibilidad básica de los formularios y botones.

## 3. Restricciones

### 3.1. Arquitectura del proyecto

Separar el frontend y el backend dentro del mismo repositorio.

Utilizar como referencia la siguiente estructura:

```text
food-truck/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── models/
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── routes/
│   │   ├── middlewares/
│   │   ├── validators/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
├── postman/
│   └── food-truck.postman_collection.json
├── .gitignore
└── README.md
```

La estructura podrá adaptarse cuando exista una justificación técnica, manteniendo la separación de responsabilidades.

**Responsabilidades del backend:**

- Models: definir los esquemas y restricciones de persistencia.
- Controllers: recibir solicitudes HTTP, delegar operaciones y devolver respuestas.
- Services: implementar las reglas de negocio.
- Routes: definir los endpoints disponibles.
- Validators: validar los datos de entrada.
- Middlewares: gestionar errores y comportamientos transversales.
- Config: centralizar la configuración de la aplicación.

Los controladores no deben concentrar la lógica de negocio.

Separar la configuración de Express en `app.js` del inicio del servidor en `server.js` para facilitar las pruebas automatizadas.

### 3.2. Reglas de implementación

- Utilizar JavaScript y no TypeScript.
- Utilizar ES Modules de manera consistente.
- Utilizar operaciones asíncronas mediante async/await.
- Centralizar el manejo de errores.
- Validar todos los datos recibidos en el backend.
- Validar los identificadores de MongoDB antes de ejecutar consultas.
- Utilizar variables de entorno para valores de configuración.
- No incluir credenciales dentro del código fuente.
- Configurar CORS mediante variables de entorno.
- Evitar duplicación innecesaria de código.
- Utilizar nombres descriptivos y convenciones consistentes.
- Mantener un único origen de verdad para la secuencia de estados.
- Controlar la precisión monetaria para evitar resultados incorrectos derivados de operaciones con punto flotante.
- Validar que los importes no tengan más de dos decimales.
- Guardar las fechas en UTC y mostrarlas en la zona horaria local del usuario.
- Implementar las transiciones mediante actualizaciones atómicas condicionadas al estado actual.
- No depender del frontend para garantizar ninguna regla de negocio.

### 3.3. Restricciones de alcance

No implementar funcionalidades que excedan el alcance definido.

Excluir expresamente:

- Autenticación y autorización.
- Registro de usuarios.
- Roles y permisos.
- Gestión independiente de clientes.
- Catálogo de productos.
- Control de stock.
- Gestión de pagos.
- Facturación.
- Edición de pedidos existentes.
- Eliminación de pedidos.
- Cancelación de pedidos.
- Modificación manual de estados.
- WebSockets.
- Microservicios.
- Redux u otras herramientas globales de estado innecesarias.
- Dependencias que no aporten valor directo al proyecto.

Utilizar el estado nativo de React y hooks personalizados cuando resulte conveniente.

### 3.4. Manejo de errores

Utilizar códigos HTTP semánticamente correctos:

| Código | Uso |
|---|---|
| 200 | Operación exitosa |
| 201 | Pedido creado correctamente |
| 400 | Datos inválidos o solicitud incorrecta |
| 404 | Pedido inexistente |
| 409 | Conflicto de estado o actualización concurrente |
| 500 | Error interno inesperado |

Mantener una estructura consistente para las respuestas.

Ejemplo de respuesta exitosa:

```json
{
  "success": true,
  "data": {}
}
```

Ejemplo de respuesta de error:

```json
{
  "success": false,
  "message": "El pedido debe contener al menos un ítem."
}
```

No exponer información interna del servidor, credenciales ni stack traces en respuestas de producción.

### 3.5. Pruebas automatizadas

Utilizar Jest y Supertest para implementar pruebas unitarias y de integración.

Las pruebas unitarias deben verificar principalmente la lógica contenida en la capa de servicios.

Las pruebas de integración deben verificar los endpoints, sus respuestas HTTP y la persistencia de los datos.

Utilizar una base de datos de pruebas aislada, preferentemente mediante mongodb-memory-server, sin afectar la base de datos de desarrollo.

Contemplar como mínimo los siguientes escenarios:

**Creación de pedidos:**

- Crear un pedido con un único ítem.
- Crear un pedido con múltiples ítems.
- Calcular correctamente el total.
- Ignorar un total incorrecto enviado por el cliente.
- Ignorar un estado inicial proporcionado por el cliente.
- Generar automáticamente la fecha.
- Rechazar un pedido sin ítems.
- Rechazar un array de ítems vacío.
- Rechazar un cliente vacío.
- Rechazar un ítem sin nombre.
- Rechazar una cantidad igual a cero.
- Rechazar una cantidad negativa.
- Rechazar una cantidad decimal.
- Rechazar cantidades de tipos incorrectos.
- Rechazar precios negativos.
- Rechazar precios de tipos incorrectos.
- Aceptar un precio unitario igual a cero.
- Verificar la precisión del cálculo monetario.

**Transiciones de estado:**

- Avanzar de recibido a en preparación.
- Avanzar de en preparación a listo.
- Avanzar de listo a entregado.
- Completar correctamente todo el flujo de estados.
- Rechazar el avance de un pedido entregado.
- Rechazar un intento de saltear un estado mediante el envío de un estado destino.
- Rechazar un intento de retroceder mediante el envío de un estado destino.
- Rechazar cualquier solicitud que incluya un campo estado.
- Gestionar correctamente un identificador inválido.
- Gestionar correctamente un pedido inexistente.
- Comprobar que las operaciones concurrentes no produzcan transiciones inconsistentes.
- Verificar que avanzar el estado no modifica el total, los ítems ni la fecha de creación.

**Listado de pedidos pendientes:**

- Devolver pedidos recibidos.
- Devolver pedidos en preparación.
- Devolver pedidos listos.
- Excluir pedidos entregados.
- Ordenar correctamente del más antiguo al más nuevo.
- Devolver un array vacío cuando no existan pedidos pendientes.

**Listado general:**

- Devolver todos los pedidos registrados.
- Incluir pedidos entregados.
- Mantener el orden cronológico.
- Devolver un array vacío cuando no existan pedidos.

### 3.6. Metodología de trabajo del agente

Antes de comenzar la implementación:

1. Inspeccionar el directorio de trabajo.
2. Elaborar un plan de implementación.
3. Identificar las dependencias necesarias.
4. Definir la estructura del proyecto y los contratos de la API.

Posteriormente, ejecutar las siguientes etapas:

1. Inicializar el repositorio y los proyectos.
2. Configurar el backend y la conexión a MongoDB.
3. Implementar el modelo de datos.
4. Implementar los servicios y las reglas de negocio.
5. Implementar los controladores, rutas y validaciones.
6. Implementar y ejecutar las pruebas automatizadas del backend.
7. Desarrollar el frontend.
8. Integrar el frontend con la API.
9. Crear la colección de Postman.
10. Documentar el proyecto.
11. Ejecutar las verificaciones finales.

No limitarse a describir cómo implementar el proyecto: crear efectivamente los archivos, instalar las dependencias necesarias, ejecutar los comandos correspondientes y verificar los resultados.

Corregir los errores encontrados antes de considerar finalizada cada etapa.

## 4. Formato de salida

Entregar una aplicación completamente implementada dentro del directorio de trabajo, con los siguientes elementos:

### 4.1. Código fuente

- Backend funcional.
- Frontend funcional.
- Modelo de datos.
- Servicios de negocio.
- Controladores.
- Rutas.
- Validadores.
- Middlewares.
- Componentes de interfaz reutilizables.
- Integración completa entre frontend y backend.

No entregar pseudocódigo, implementaciones simuladas, funciones vacías ni funcionalidades pendientes de completar.

### 4.2. Configuración

Incluir:

- Archivos package.json.
- Archivos de bloqueo de dependencias.
- Archivos .env.example.
- Configuración de ESLint.
- Configuración de las pruebas automatizadas.
- Archivo .gitignore.
- Scripts npm para desarrollo, producción, pruebas y compilación, según corresponda.

### 4.3. Documentación

Crear un README.md en la raíz del proyecto que contenga:

- Descripción del proyecto.
- Objetivo de la aplicación.
- Tecnologías utilizadas.
- Requisitos previos.
- Instrucciones de instalación.
- Configuración de variables de entorno.
- Configuración de MongoDB.
- Instrucciones para ejecutar el backend.
- Instrucciones para ejecutar el frontend.
- Instrucciones para ejecutar las pruebas.
- Estructura del proyecto.
- Descripción del modelo de datos.
- Documentación de los cuatro endpoints.
- Ejemplos de solicitudes y respuestas.
- Explicación de las reglas de negocio.
- Diagrama del flujo de estados.
- Instrucciones para importar la colección de Postman.

### 4.4. Colección de Postman

Generar una colección JSON válida e importable en Postman.

Debe contener:

- Los cuatro endpoints implementados.
- Una variable `baseUrl`.
- Una variable `pedidoId`.
- Ejemplos de solicitudes válidas.
- Ejemplos de solicitudes inválidas.
- Pruebas de códigos HTTP.
- Pruebas de cálculo del total.
- Pruebas de transición de estados.
- Pruebas de listado de pedidos pendientes.
- Scripts para almacenar el identificador de un pedido creado y reutilizarlo en solicitudes posteriores.

Organizar la colección de modo que permita probar el flujo completo de un pedido desde su creación hasta su entrega.

### 4.5. Informe final de implementación

Al finalizar, presentar un resumen que incluya:

- Funcionalidades implementadas.
- Decisiones técnicas relevantes.
- Estructura final del proyecto.
- Endpoints disponibles.
- Comandos necesarios para ejecutar la aplicación.
- Cantidad de pruebas ejecutadas.
- Cantidad de pruebas aprobadas y fallidas.
- Resultado de la compilación del frontend.
- Resultado de las verificaciones de código.
- Problemas encontrados y soluciones aplicadas.
- Limitaciones existentes, si las hubiera.

No afirmar que una prueba o verificación fue exitosa si no se ha ejecutado realmente.

## 5. Criterio de terminado

El proyecto únicamente podrá considerarse terminado cuando se cumplan todas las condiciones siguientes.

### Backend

- [ ] El servidor Express inicia correctamente.
- [ ] La conexión a MongoDB funciona correctamente.
- [ ] El modelo Pedido implementa todos los campos solicitados.
- [ ] Los cuatro endpoints funcionan correctamente.
- [ ] El total se calcula exclusivamente en el backend.
- [ ] Los pedidos sin ítems son rechazados.
- [ ] Las cantidades inválidas son rechazadas.
- [ ] Los precios inválidos son rechazados.
- [ ] Los pedidos se crean siempre en estado recibido.
- [ ] Las transiciones respetan estrictamente el orden establecido.
- [ ] No es posible saltear ni retroceder estados.
- [ ] No es posible avanzar un pedido entregado.
- [ ] Las transiciones concurrentes mantienen la integridad del estado.
- [ ] Los pedidos pendientes excluyen los entregados.
- [ ] Los pedidos se ordenan cronológicamente.
- [ ] Los errores se gestionan mediante respuestas HTTP consistentes.
- [ ] La lógica de negocio está correctamente separada en servicios.

### Frontend

- [ ] La aplicación React inicia correctamente.
- [ ] La interfaz es responsive.
- [ ] El tablero Kanban muestra las cuatro columnas.
- [ ] Es posible crear pedidos desde la interfaz.
- [ ] Es posible agregar y quitar múltiples ítems en el formulario.
- [ ] Los subtotales y el total estimado se visualizan correctamente.
- [ ] Los pedidos se muestran en la columna correspondiente.
- [ ] Es posible avanzar los pedidos mediante sus botones.
- [ ] Los pedidos entregados no presentan botones de avance.
- [ ] La interfaz se actualiza sin recargar la página.
- [ ] La vista de pendientes consume el endpoint correspondiente.
- [ ] Se muestran estados de carga, error y ausencia de datos.
- [ ] El frontend consume la API real y no utiliza datos simulados.
- [ ] La compilación de producción finaliza correctamente.

### Pruebas y calidad

- [ ] Existen pruebas unitarias para las reglas de negocio.
- [ ] Existen pruebas de integración para los cuatro endpoints.
- [ ] Todos los casos borde definidos están cubiertos.
- [ ] Todas las pruebas automatizadas se ejecutan correctamente.
- [ ] Las pruebas utilizan una base de datos aislada.
- [ ] ESLint se ejecuta sin errores.
- [ ] No existen credenciales expuestas.
- [ ] No existen funcionalidades incompletas.
- [ ] No existen errores de ejecución conocidos sin documentar.

### Documentación

- [ ] El README contiene instrucciones completas de instalación y ejecución.
- [ ] Los endpoints están documentados.
- [ ] Los archivos .env.example están disponibles.
- [ ] La colección de Postman es válida e importable.
- [ ] El informe final refleja los resultados reales de las verificaciones.

El criterio principal de aceptación es que el sistema permita completar el ciclo de vida de un pedido desde su creación hasta su entrega, garantizando en todo momento el cumplimiento de las reglas de negocio en el backend.

No considerar el proyecto terminado únicamente porque la interfaz funciona o porque los endpoints responden correctamente en escenarios ideales. Es obligatorio comprobar los casos inválidos y los casos borde.

Si algún criterio no puede cumplirse por una limitación del entorno, informar explícitamente cuál es el impedimento y qué verificaciones quedaron pendientes.



