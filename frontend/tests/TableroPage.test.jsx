import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, test, vi } from 'vitest';
import TableroPage from '../src/pages/TableroPage.jsx';
import * as api from '../src/services/api.js';
import { crearPedido } from './pedidos.js';

// Se reemplaza la capa de servicios: la página no hace llamadas reales.
vi.mock('../src/services/api.js', () => ({
  listarPedidos: vi.fn(),
  listarPendientes: vi.fn(),
  crearPedido: vi.fn(),
  avanzarPedido: vi.fn(),
}));

beforeEach(() => {
  vi.resetAllMocks();
});

describe('TableroPage', () => {
  test('muestra el indicador de carga y después los pedidos', async () => {
    api.listarPedidos.mockResolvedValue([
      crearPedido({ _id: 'a', cliente: 'Ana' }),
      crearPedido({ _id: 'b', cliente: 'Beto', estado: 'entregado' }),
    ]);
    render(<TableroPage />);

    expect(screen.getByText('Cargando pedidos…')).toBeInTheDocument();
    expect(await screen.findByText('Ana')).toBeInTheDocument();
    expect(screen.queryByText('Cargando pedidos…')).not.toBeInTheDocument();
    expect(screen.getByText('Pendientes: 1')).toBeInTheDocument();
  });

  test('si la API falla muestra el error y permite reintentar', async () => {
    const usuario = userEvent.setup();
    api.listarPedidos
      .mockRejectedValueOnce(new Error('No se pudo conectar con el servidor. Reintentá en unos segundos.'))
      .mockResolvedValueOnce([crearPedido({ cliente: 'Ana' })]);
    render(<TableroPage />);

    const alerta = await screen.findByRole('alert');
    expect(alerta).toHaveTextContent('No se pudo conectar con el servidor.');

    await usuario.click(within(alerta).getByRole('button', { name: 'Reintentar' }));

    expect(await screen.findByText('Ana')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(api.listarPedidos).toHaveBeenCalledTimes(2);
  });

  test('la vista de pendientes sin pedidos muestra el mensaje de lista vacía', async () => {
    const usuario = userEvent.setup();
    api.listarPedidos.mockResolvedValue([]);
    api.listarPendientes.mockResolvedValue([]);
    render(<TableroPage />);

    await usuario.click(screen.getByRole('button', { name: 'Pendientes' }));

    expect(await screen.findByText('No hay pedidos pendientes.')).toBeInTheDocument();
    expect(api.listarPendientes).toHaveBeenCalled();
  });

  test('avanzar un pedido llama a la API y recarga con el estado nuevo', async () => {
    const usuario = userEvent.setup();
    api.listarPedidos
      .mockResolvedValueOnce([crearPedido({ _id: 'a', cliente: 'Ana' })])
      .mockResolvedValueOnce([crearPedido({ _id: 'a', cliente: 'Ana', estado: 'en_preparacion' })]);
    api.avanzarPedido.mockResolvedValue({});
    render(<TableroPage />);

    await usuario.click(await screen.findByRole('button', { name: 'Iniciar preparación: pedido de Ana' }));

    expect(api.avanzarPedido).toHaveBeenCalledWith('a');
    expect(await screen.findByText('Pedido de Ana actualizado.')).toBeInTheDocument();
    expect(await screen.findByRole('button', { name: 'Marcar como listo: pedido de Ana' })).toBeInTheDocument();
  });

  test('si el backend rechaza el avance, muestra su mensaje', async () => {
    const usuario = userEvent.setup();
    api.listarPedidos.mockResolvedValue([crearPedido({ _id: 'a', cliente: 'Ana', estado: 'listo' })]);
    api.avanzarPedido.mockRejectedValue(new Error('El pedido ya fue entregado y no puede avanzar.'));
    render(<TableroPage />);

    await usuario.click(await screen.findByRole('button', { name: 'Marcar como entregado: pedido de Ana' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('El pedido ya fue entregado y no puede avanzar.');
  });
});
