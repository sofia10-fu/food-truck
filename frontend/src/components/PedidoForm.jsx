import { useRef, useState } from 'react';
import { formatearImporte, subtotalEnCentavos } from '../utils/formato.js';
import Campo from './Campo.jsx';
import ItemFields from './ItemFields.jsx';
import Modal from './Modal.jsx';

const itemVacio = () => ({ id: crypto.randomUUID(), nombre: '', cantidad: '1', precioUnitario: '' });

export default function PedidoForm({ onCrear, onCerrar }) {
  const [cliente, setCliente] = useState('');
  const [items, setItems] = useState(() => [itemVacio()]);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState(null);
  const enCurso = useRef(false);

  const total = items.reduce((suma, item) => suma + subtotalEnCentavos(item), 0) / 100;

  async function enviar(evento) {
    evento.preventDefault();
    if (enCurso.current) return;
    enCurso.current = true;
    setEnviando(true);
    setError(null);
    try {
      await onCrear({
        cliente,
        items: items.map(({ nombre, cantidad, precioUnitario }) => ({
          nombre,
          cantidad: Number(cantidad),
          precioUnitario: Number(precioUnitario),
        })),
      });
    } catch (fallo) {
      setError(fallo.message);
      setEnviando(false);
      enCurso.current = false;
    }
  }

  return (
    <Modal titulo="Nuevo pedido" bloqueado={enviando} onCerrar={onCerrar}>
      <form onSubmit={enviar}>
        <fieldset disabled={enviando} className="space-y-3">
          <Campo
            etiqueta="Nombre del cliente"
            value={cliente}
            onChange={(evento) => setCliente(evento.target.value)}
            pattern=".*\S.*"
            title="Ingresá el nombre del cliente"
          />
          {items.map((item, indice) => (
            <ItemFields
              key={item.id}
              item={item}
              numero={indice + 1}
              puedeQuitar={items.length > 1}
              onCambiar={(nuevo) => setItems(items.map((i) => (i.id === item.id ? nuevo : i)))}
              onQuitar={() => setItems(items.filter((i) => i.id !== item.id))}
            />
          ))}
          <button
            type="button"
            onClick={() => setItems([...items, itemVacio()])}
            className="rounded-lg border border-stone-300 px-3 py-2 text-sm font-medium hover:bg-stone-100"
          >
            Agregar ítem
          </button>
          <p className="text-right text-lg">
            Total estimado: <strong>{formatearImporte(total)}</strong>
          </p>
          {error && (
            <p role="alert" className="rounded-lg bg-red-100 p-3 text-sm text-red-800">
              {error}
            </p>
          )}
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onCerrar} className="rounded-lg px-4 py-2 hover:bg-stone-100">
              Cancelar
            </button>
            <button
              type="submit"
              className="rounded-lg bg-orange-700 px-4 py-2 font-semibold text-white hover:bg-orange-800 disabled:opacity-50"
            >
              {enviando ? 'Guardando…' : 'Confirmar pedido'}
            </button>
          </div>
        </fieldset>
      </form>
    </Modal>
  );
}
