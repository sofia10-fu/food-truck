const VISTAS = [
  ['tablero', 'Tablero'],
  ['pendientes', 'Pendientes'],
];

export default function Encabezado({ pendientes, vista, onCambiarVista, onNuevo }) {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 p-4">
        <h1 className="text-2xl font-bold">Food Truck</h1>
        <p className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-900">
          Pendientes: {pendientes ?? '—'}
        </p>
        <nav aria-label="Vistas" className="flex gap-1 sm:ml-auto">
          {VISTAS.map(([id, texto]) => (
            <button
              key={id}
              type="button"
              aria-pressed={vista === id}
              onClick={() => onCambiarVista(id)}
              className="rounded-lg px-3 py-2 font-medium hover:bg-stone-100 aria-pressed:bg-stone-800 aria-pressed:text-white"
            >
              {texto}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={onNuevo}
          className="rounded-lg bg-orange-700 px-4 py-2 font-semibold text-white hover:bg-orange-800"
        >
          Nuevo pedido
        </button>
      </div>
    </header>
  );
}
