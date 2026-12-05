# Arquitectura

Aplicación MERN en un solo repositorio, con dos apps que se comunican por HTTP/JSON.

```
Navegador → Frontend (React + Vite, :5173) → Backend (Express, :4000) → MongoDB (:27017)
```

- Backend: `routes` → `controllers` → `services` → `models`, con validadores y manejo central de errores.
- Frontend: `src/services/api.js` es el único acceso al backend.
- Flujo de estados: `recibido` → `en_preparacion` → `listo` → `entregado`.

Estado actual: backend con pruebas y frontend integrado. La colección de Postman quedó fuera del alcance.
