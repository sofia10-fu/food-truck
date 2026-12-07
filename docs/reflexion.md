# Reflexión

## 1. ¿Qué decisiones tomaste vos y cuáles tomó Claude?

Definí el proyecto y su especificación, elegí Trello y MongoDB Atlas.
También decidí excluir Postman y Newman del alcance.
Claude propuso la organización por etapas y decisiones técnicas como
calcular en centavos, avanzar estados de forma atómica y utilizar fetch.
Mi responsabilidad fue revisar sus propuestas y controlar el alcance.

## 2. ¿Qué error o problema encontraste y cómo lo detectaste?

El problema técnico documentado fue FUNCTION_INVOCATION_FAILED en Vercel.
El PR #1 describe el fallo y la adaptación necesaria para ese entorno.
La solución incluyó exportar Express y reutilizar la conexión a MongoDB.
Se agregaron pruebas para comprobar la conexión compartida y el reintento.
Aprendí que funcionar localmente no garantiza funcionar en producción.

## 3. ¿Qué prompt funcionó mejor y por qué?

"Analisa toda estructura y adapta a lo que es va ser el proyecto food-truck".
Su utilidad dependió de la especificación y las reglas disponibles.
El contexto permitió orientar las propuestas hacia las necesidades del proyecto.
Para mejorar estas solicitudes, explicitaría objetivo, restricciones,
formato de salida y criterio de terminado.

## 4. Si empezara de nuevo, ¿qué haría distinto?

Organizaría las historias y registraría los prompts completos desde el inicio.
Guardaría los planes revisados, sus ajustes y las evidencias de las pruebas.
Verificaría cada historia en el navegador antes de marcarla como terminada.
