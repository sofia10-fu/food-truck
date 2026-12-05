import PedidoCard from './PedidoCard.jsx';

export default function ListaPedidos({ pedidos, vacio, enviando, onAvanzar, className = '' }) {
  if (pedidos.length === 0) {
    return <p className="py-6 text-center text-sm text-stone-500">{vacio}</p>;
  }
  return (
    <ul className={`grid gap-3 ${className}`}>
      {pedidos.map((pedido) => (
        <li key={pedido._id}>
          <PedidoCard pedido={pedido} enviando={enviando.has(pedido._id)} onAvanzar={onAvanzar} />
        </li>
      ))}
    </ul>
  );
}
