import { render, screen, within } from '@testing-library/react';
import { describe, expect, test } from 'vitest';
import Tablero from '../src/components/Tablero.jsx';
import { crearPedido } from './pedidos.js';

const columna = (nombre) => screen.getByRole('region', { name: new RegExp(`^${nombre}`) });

describe('Tablero', () => {
  test('ubica cada pedido en la columna de su estado', () => {
    const pedidos = [
      crearPedido({ _id: 'a', cliente: 'Ana', estado: 'recibido' }),
      crearPedido({ _id: 'b', cliente: 'Beto', estado: 'listo' }),
      crearPedido({ _id: 'c', cliente: 'Caro', estado: 'listo' }),
    ];
    render(<Tablero pedidos={pedidos} enviando={new Set()} onAvanzar={() => {}} />);

    expect(within(columna('Recibidos')).getByText('Ana')).toBeInTheDocument();
    expect(within(columna('Listos')).getByText('Beto')).toBeInTheDocument();
    expect(within(columna('Listos')).getByText('Caro')).toBeInTheDocument();
    expect(within(columna('Listos')).getAllByRole('article')).toHaveLength(2);
  });

  test('muestra las cuatro columnas y un mensaje en las vacías', () => {
    render(<Tablero pedidos={[]} enviando={new Set()} onAvanzar={() => {}} />);

    for (const nombre of ['Recibidos', 'En preparación', 'Listos', 'Entregados']) {
      expect(within(columna(nombre)).getByText('Sin pedidos')).toBeInTheDocument();
    }
  });

  test('deshabilita solo el pedido que se está actualizando', () => {
    const pedidos = [
      crearPedido({ _id: 'a', cliente: 'Ana' }),
      crearPedido({ _id: 'b', cliente: 'Beto' }),
    ];
    render(<Tablero pedidos={pedidos} enviando={new Set(['a'])} onAvanzar={() => {}} />);

    expect(screen.getByRole('button', { name: /pedido de Ana/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: /pedido de Beto/ })).toBeEnabled();
  });
});
