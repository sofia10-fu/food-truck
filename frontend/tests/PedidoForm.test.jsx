import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, test, vi } from 'vitest';
import PedidoForm from '../src/components/PedidoForm.jsx';

async function completarItem(usuario, numero, { nombre, cantidad, precio }) {
  const item = within(screen.getByRole('group', { name: `Ítem ${numero}` }));
  await usuario.type(item.getByLabelText('Nombre'), nombre);
  await usuario.clear(item.getByLabelText('Cantidad'));
  await usuario.type(item.getByLabelText('Cantidad'), cantidad);
  await usuario.type(item.getByLabelText('Precio unitario'), precio);
}

describe('PedidoForm', () => {
  test('envía el cliente y los ítems con números, y muestra el total estimado', async () => {
    const usuario = userEvent.setup();
    const onCrear = vi.fn().mockResolvedValue();
    render(<PedidoForm onCrear={onCrear} onCerrar={() => {}} />);

    await usuario.type(screen.getByLabelText('Nombre del cliente'), 'Juan Pérez');
    await completarItem(usuario, 1, { nombre: 'Hamburguesa', cantidad: '2', precio: '5000' });
    await usuario.click(screen.getByRole('button', { name: 'Agregar ítem' }));
    await completarItem(usuario, 2, { nombre: 'Papas fritas', cantidad: '1', precio: '2500.5' });

    expect(screen.getByText(/Total estimado/)).toHaveTextContent('12.500,50');

    await usuario.click(screen.getByRole('button', { name: 'Confirmar pedido' }));

    expect(onCrear).toHaveBeenCalledWith({
      cliente: 'Juan Pérez',
      items: [
        { nombre: 'Hamburguesa', cantidad: 2, precioUnitario: 5000 },
        { nombre: 'Papas fritas', cantidad: 1, precioUnitario: 2500.5 },
      ],
    });
  });

  test('con el formulario incompleto no llama a la API', async () => {
    const usuario = userEvent.setup();
    const onCrear = vi.fn();
    render(<PedidoForm onCrear={onCrear} onCerrar={() => {}} />);

    await usuario.click(screen.getByRole('button', { name: 'Confirmar pedido' }));

    expect(onCrear).not.toHaveBeenCalled();
  });

  test('muestra el error del backend y permite volver a intentar', async () => {
    const usuario = userEvent.setup();
    const onCrear = vi.fn().mockRejectedValue(new Error('El pedido debe contener al menos un ítem.'));
    render(<PedidoForm onCrear={onCrear} onCerrar={() => {}} />);

    await usuario.type(screen.getByLabelText('Nombre del cliente'), 'Juan');
    await completarItem(usuario, 1, { nombre: 'Pancho', cantidad: '1', precio: '100' });
    await usuario.click(screen.getByRole('button', { name: 'Confirmar pedido' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('El pedido debe contener al menos un ítem.');
    expect(screen.getByRole('button', { name: 'Confirmar pedido' })).toBeEnabled();
  });

  test('solo permite quitar ítems cuando hay más de uno', async () => {
    const usuario = userEvent.setup();
    render(<PedidoForm onCrear={vi.fn()} onCerrar={() => {}} />);

    expect(screen.queryByRole('button', { name: /Quitar ítem/ })).not.toBeInTheDocument();

    await usuario.click(screen.getByRole('button', { name: 'Agregar ítem' }));
    await usuario.click(screen.getByRole('button', { name: 'Quitar ítem 2' }));

    expect(screen.getAllByRole('group', { name: /Ítem \d/ })).toHaveLength(1);
  });
});
