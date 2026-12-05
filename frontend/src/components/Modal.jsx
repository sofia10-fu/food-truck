import { useEffect, useRef } from 'react';

export default function Modal({ titulo, bloqueado, onCerrar, children }) {
  const dialogo = useRef(null);

  useEffect(() => {
    const elemento = dialogo.current;
    elemento.showModal();
    return () => elemento.close();
  }, []);

  return (
    <dialog
      ref={dialogo}
      aria-labelledby="titulo-modal"
      onKeyDown={(evento) => {
        if (evento.key !== 'Escape') return;
        evento.preventDefault();
        if (!bloqueado) onCerrar();
      }}
      onCancel={(evento) => {
        evento.preventDefault();
        if (!bloqueado) onCerrar();
      }}
      className="m-auto max-h-[90vh] w-[min(40rem,95vw)] rounded-2xl p-5 shadow-xl backdrop:bg-black/50"
    >
      <h2 id="titulo-modal" className="mb-4 text-xl font-bold">
        {titulo}
      </h2>
      {children}
    </dialog>
  );
}
