# Prompts de referencia — Food Truck

Prompts organizados por etapa para orientar el desarrollo, la revisión
y la verificación del proyecto.

## 1. Análisis y planificación

### Objetivo
Definir un plan para desarrollar una aplicación de gestión de pedidos
de un food truck.

### Contexto
Stack MERN, JavaScript con ES Modules, frontend y backend separados.
El pedido contiene cliente, ítems, total, estado y fecha.
Las historias TASK-01 a TASK-06 están en Trello.

### Restricciones
Leer los archivos CLAUDE.md y la especificación antes de proponer cambios.
No agregar autenticación, catálogo, stock, pagos, edición ni eliminación.
No instalar dependencias ni escribir código antes de mi aprobación.

### Formato de salida
Explicá qué entendiste y proponé etapas, archivos, dependencias y pruebas.
Identificá contradicciones y haceme preguntas antes de asumir una solución.

### Criterio de terminado
Plan revisado, alcance delimitado y dudas resueltas antes de implementar.

## 2. Backend y reglas de negocio

### Objetivo
Implementar los cuatro endpoints de pedidos con validaciones y pruebas.

### Contexto
Node.js, Express y MongoDB con Mongoose.
Respetar las capas routes, controllers, services y models.
Consultar los criterios de TASK-01, TASK-02 y TASK-03.

### Restricciones
- Exigir cliente, al menos un ítem y nombres no vacíos.
- Cantidad: entero seguro mayor que cero.
- Precio: número finito no negativo, con hasta dos decimales.
- Calcular el total en centavos exclusivamente en el backend.
- Ignorar total, estado, fecha e identificador enviados al crear.
- Avanzar recibido → en_preparacion → listo → entregado.
- Rechazar el campo estado en una solicitud de avance.
- Proteger la transición con una actualización atómica condicionada.
- Filtrar pendientes y ordenar por fecha e identificador desde MongoDB.
- Utilizar una base aislada para las pruebas.
- No modificar tests para hacerlos pasar.
- Presentar el plan y esperar aprobación.

### Formato de salida
Plan de implementación y pruebas por historia.
Después de aprobarlo, informar archivos modificados, comandos ejecutados,
resultados y verificaciones pendientes.

### Criterio de terminado
Endpoints funcionales, respuestas consistentes y códigos HTTP correctos.
Pruebas aprobadas para creación, datos inválidos, precisión monetaria,
transiciones, concurrencia, pendientes y listados vacíos.

## 3. Frontend e integración

### Objetivo
Implementar una interfaz para crear pedidos, visualizar sus estados
y avanzar su preparación.

### Contexto
React, Vite y Tailwind CSS.
Utilizar docs/api.md como contrato y los criterios de Trello.
Centralizar las solicitudes en src/services/api.js.

### Restricciones
- Obtener la URL de VITE_API_URL.
- Mostrar cuatro columnas Kanban y una vista de pendientes.
- Permitir agregar y quitar ítems antes de confirmar.
- Mostrar subtotales y total estimado; el total definitivo es del backend.
- Ofrecer únicamente la acción correspondiente al estado.
- No mostrar avance para pedidos entregados.
- Resolver carga, vacío, error y éxito.
- Bloquear las acciones correspondientes durante las solicitudes.
- Mantener accesibilidad básica y diseño responsive.
- No incorporar Redux, drag and drop ni funcionalidades adicionales.
- Presentar el plan antes de implementar.

### Formato de salida
Propuesta de componentes, responsabilidades, servicios y manejo de estado.
Después de aprobarlo, implementación e instrucciones de verificación.

### Criterio de terminado
Crear y avanzar pedidos sin recargar la página.
Comprobar persistencia al recargar y consumo del endpoint de pendientes.
Verificar la interfaz en tamaños de móvil, tablet y computadora.

## 4. Pruebas del frontend

### Objetivo
Verificar formulario, tarjetas, tablero y estados de la interfaz.

### Contexto
Frontend React con Vitest, Testing Library y jsdom.
Revisar TASK-01 a TASK-05 y el contrato de la API.

### Restricciones
Solicitar autorización antes de instalar dependencias.
Sustituir la capa de servicios; no utilizar la API publicada en los tests.
Buscar elementos por rol y texto.
No cambiar el comportamiento esperado para obtener pruebas aprobadas.
No modificar código de la aplicación sin explicar el problema y obtener aprobación.

### Formato de salida
Plan de cobertura y dependencias.
Luego, pruebas implementadas y resultados reales de ejecución.

### Criterio de terminado
Comprobar formulario incompleto, envío de datos, errores visibles,
acciones por estado, bloqueo del avance, columnas, carga y vacío.
Ejecutar tests, lint y build e informar sus resultados.

## 5. Despliegue y diagnóstico

### Objetivo
Preparar frontend y backend como dos proyectos separados de Vercel.

### Contexto
Raíces frontend/ y backend/, con MongoDB Atlas.
El backend debe funcionar en el entorno serverless de Vercel.

### Restricciones
- No cambiar las reglas de negocio.
- Revisar el punto de entrada de Express.
- Reutilizar la conexión a MongoDB entre solicitudes.
- Configurar CORS_ORIGIN y VITE_API_URL mediante variables de entorno.
- No solicitar ni publicar secretos.
- Trabajar en una rama separada.
- Presentar diagnóstico y plan antes de modificar archivos.
- No hacer push directo a main.

### Formato de salida
Cambios mínimos, pruebas ejecutadas y variables necesarias por proyecto,
sin valores reales. Separar resultados locales de resultados publicados.

### Criterio de terminado
Frontend y API accesibles.
Creación, persistencia y avance comprobados con un pedido ficticio autorizado.
Errores comprensibles y documentación de despliegue actualizada.

## 6. Revisión final

### Objetivo
Contrastar el proyecto con los criterios de aceptación y la consigna final.

### Contexto
Revisar Trello, código, tests, README y documentación de la API.

### Restricciones
No modificar archivos ni marcar criterios sin evidencia.
No afirmar resultados de pruebas que no se hayan ejecutado.
No utilizar datos reales ni alterar pedidos existentes para probar errores.

### Formato de salida
Informe por historia: criterio, método de verificación, resultado,
evidencia y pendientes.

### Criterio de terminado
Todos los criterios tienen un resultado verificable.
Las limitaciones quedan documentadas y se identifican las evidencias
necesarias para el entregable.