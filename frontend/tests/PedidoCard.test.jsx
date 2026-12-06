import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import PedidoCard from '../src/components/PedidoCard.jsx';
import { crearPedido } from './pedidos.js';

describe('PedidoCard', () => {
  test('muestra el cliente, los ítems, el estado y el total del backend', () => {
    render(<PedidoCard pedido={crearPedido()} enviando={false} onAvanzar={() => {}} />);

    expect(screen.getByRole('heading', { name: 'Juan Pérez' })).toBeInTheDocument();
    expect(screen.getByText('2 × Hamburguesa')).toBeInTheDocument();
    expect(screen.getByText('1 × Papas fritas')).toBeInTheDocument();
    expect(screen.getByText('Recibido')).toBeInTheDocument();
    expect(screen.getByText(/12\.500,00/)).toBeInTheDocument();
  });

  test.each([
    ['recibido', 'Iniciar preparación'],
    ['en_preparacion', 'Marcar como listo'],
    ['listo', 'Marcar como entregado'],
  ])('en estado %s ofrece "%s"', (estado, accion) => {
    render(<PedidoCard pedido={crearPedido({ estado })} enviando={false} onAvanzar={() => {}} />);

    expect(screen.getByRole('button', { name: `${accion}: pedido de Juan Pérez` })).toBeEnabled();
  });

  test('un pedido entregado no tiene botón para avanzar', () => {
    render(<PedidoCard pedido={crearPedido({ estado: 'entregado' })} enviando={false} onAvanzar={() => {}} />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  test('al hacer clic avisa qué pedido avanzar', async () => {
    const pedido = crearPedido();
    const onAvanzar = vi.fn();
    render(<PedidoCard pedido={pedido} enviando={false} onAvanzar={onAvanzar} />);

    await userEvent.click(screen.getByRole('button'));

    expect(onAvanzar).toHaveBeenCalledOnce();
    expect(onAvanzar).toHaveBeenCalledWith(pedido);
  });

  test('mientras se actualiza, el botón queda deshabilitado', () => {
    render(<PedidoCard pedido={crearPedido()} enviando onAvanzar={() => {}} />);

    const boton = screen.getByRole('button');
    expect(boton).toBeDisabled();
    expect(boton).toHaveTextContent('Actualizando…');
  });
});
