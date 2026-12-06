# Frontend (React + Vite)

## Componentes
- Solo componentes funcionales con hooks. Sin Redux.
- Un componente por archivo, en PascalCase (`PedidoCard.jsx`), exportado por defecto.
- Componentes chicos, reutilizables y accesibles.

## Carpetas (`src/`)
`components/`, `pages/`, `hooks/`, `services/`, `utils/`.

## Llamadas al backend
- Todas pasan por `src/services/api.js`.
- La URL base sale de `import.meta.env.VITE_API_URL`.
- Mostrar carga, error, éxito y estados vacíos.
- Deshabilitar botones mientras hay una solicitud en curso.
- Actualizar la pantalla sin recargar. Sin datos simulados.

## Interfaz
- En español, responsive (teléfono, tablet y computadora), con Tailwind CSS.
- Encabezado, cuatro columnas Kanban, formulario en modal o panel y vista de pendientes.
- Un color por estado. Sin drag and drop.
- Botón: "Iniciar preparación", "Marcar como listo", "Marcar como entregado"; ninguno en entregados.
- El total del formulario es estimado; manda el del backend.
- Fechas en la zona horaria local.

## Pruebas
- Vitest y Testing Library en `tests/`, con `npm test`.
- Buscar elementos por rol y texto, como los ve la persona usuaria.
- La página se prueba reemplazando `src/services/api.js`: sin llamadas reales.

## Otros
- Solo variables `VITE_`; nada secreto.
