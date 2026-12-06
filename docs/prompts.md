# Registro de prompts principales

Desarrollo asistido con Claude Code. Los textos entre comillas son los escritos por la autora o el autor del proyecto, sin corregir.

**Prompt base:** la especificación del sistema, copiada en [requirements.md](requirements.md). Guio la implementación.

| # | Etapa | Prompt | Qué se hizo | Decisiones |
|---|---|---|---|---|
| 1 | Análisis | "Analisa toda estructura y adapta a lo que es va ser el proyecto food-truck" | Se analizó el repositorio, que describía un Task Manager, y se propuso un plan | Adaptar primero documentación y estructura |
| 2 | Gestión | "vamos a trabajar con un tablero trello" | Se propusieron listas e historias TASK-01 a TASK-06 | Trello manda sobre `docs/` |
| 3 | Documentación y estructura | "si" | Reglas, arquitectura, historias, skill y carpetas | Errores `{ success, message }`, Tailwind, sin `/api/health` |
| 4 | Base de datos | "la base de datos en MongoDB Atlas." | Guía para configurar la conexión | La cadena va solo en `backend/.env` |
| 5 | Base del backend | "si" | Express, conexión, manejo de errores y modelo `Pedido` | Dependencias aprobadas antes de instalar |
| 6 | API y pruebas | "si" | Cuatro endpoints y pruebas automatizadas | Total en centavos y avance atómico |
| 7 | Frontend | "si" | Tablero Kanban, formulario y vista de pendientes | `fetch` en lugar de Axios |
| 8 | Cierre | "no incluyas Newman /postman" | README y verificaciones finales | Postman queda fuera del alcance |
| 9 | Conexión | "avacemos con el procto, chequea el punto 1 y guiame como avanzar" | Prueba de conexión con Atlas y guía de uso | Indicar el nombre de la base en la cadena |
| 10 | Repositorio | "vincula el proyecto con el repositorio" | Vínculo con GitHub y primera subida | No subir enlaces de invitación ni credenciales |
| 11 | Historial | "creo que tendría que haber sido commit atómico para que se tenga en cuenta sobre el historial de cómo se fue creando la aplicación" | Historial rehecho en commits atómicos y este registro | Los commits son una reconstrucción posterior a partir del código final |
| 12 | Despliegue | "Quiero publicar este proyecto en Vercel como dos proyectos separados del mismo repositorio" | Backend y frontend preparados para Vercel y guía de despliegue | Rama `chore/deploy-vercel`, sin push a `main` ni cambios en la lógica de negocio |
