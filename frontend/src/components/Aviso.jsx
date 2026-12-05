const COLORES = {
  exito: 'bg-emerald-100 text-emerald-900',
  error: 'bg-red-100 text-red-900',
};

export default function Aviso({ tipo, children }) {
  return (
    <div
      role={tipo === 'error' ? 'alert' : 'status'}
      className={`mb-4 flex flex-wrap items-center justify-between gap-2 rounded-lg p-3 ${COLORES[tipo]}`}
    >
      {children}
    </div>
  );
}
