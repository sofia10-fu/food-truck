export default function Encabezado({ pendientes, onNuevo }) {
  return (
    <header className="border-b border-stone-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 p-4">
        <h1 className="text-2xl font-bold">Food Truck</h1>
        <p className="rounded-full bg-orange-100 px-3 py-1 text-sm font-medium text-orange-900">
          Pendientes: {pendientes ?? '—'}
        </p>
        <button
          type="button"
          onClick={onNuevo}
          className="rounded-lg sm:ml-auto bg-orange-700 px-4 py-2 font-semibold text-white hover:bg-orange-800"
        >
          Nuevo pedido
        </button>
      </div>
    </header>
  );
}
