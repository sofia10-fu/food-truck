# Reflexión

## 1. ¿Qué decisiones tomaste vos y cuáles tomó Claude?
Yo definí el proyecto y su especificación, decidí trabajar con Trello y MongoDB Atlas,
dejé fuera Postman y Newman, pedí vincular GitHub y exigí commits atómicos.
Claude propuso el plan por etapas, las historias de usuario y las decisiones técnicas:
calcular el total en centavos, avanzar estados con una actualización atómica y usar fetch.
También recomendó el formato de errores y Tailwind; yo aprobé antes de que avanzara.

## 2. ¿Qué error o problema encontraste en lo que generó Claude y cómo lo detectaste?
Claude subió toda la aplicación a GitHub en un único commit, así que el historial
no mostraba cómo se había construido. Lo detecté al pensar en cómo se revisaría el avance
y le pedí commits atómicos. Rehízo el historial en 13 commits a partir del código final;
por eso es una reconstrucción y no el registro original del desarrollo.

## 3. ¿Qué prompt funcionó mejor y por qué?
"Analisa toda estructura y adapta a lo que es va ser el proyecto food-truck".
Aunque era corto, el README ya tenía una especificación detallada y CLAUDE.md pedía un plan
antes de actuar. Claude encontró contradicciones y me consultó antes de cambiar archivos.
El contexto escrito en el proyecto pesó más que la redacción del prompt.

## 4. Si empezara de nuevo, ¿qué haría distinto para organizarme?
Prepararía el tablero de Trello y el repositorio antes de escribir código.
Pediría desde el inicio un commit por cada cambio, una rama por tarea y el registro de prompts.
Además, probaría cada historia en el navegador antes de pasar a la siguiente.
