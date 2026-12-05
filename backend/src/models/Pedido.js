import mongoose from 'mongoose';
import { ESTADOS } from '../utils/estados.js';
import { tieneHastaDosDecimales } from '../utils/dinero.js';

const importe = {
  type: Number,
  required: true,
  min: 0,
  validate: {
    validator: tieneHastaDosDecimales,
    message: 'Los importes admiten como máximo dos decimales.',
  },
};

const itemSchema = new mongoose.Schema(
  {
    nombre: { type: String, required: true, trim: true },
    cantidad: {
      type: Number,
      required: true,
      min: 1,
      validate: {
        validator: Number.isInteger,
        message: 'La cantidad debe ser un número entero.',
      },
    },
    precioUnitario: importe,
  },
  { _id: false },
);

const pedidoSchema = new mongoose.Schema(
  {
    cliente: { type: String, required: true, trim: true },
    items: {
      type: [itemSchema],
      validate: {
        validator: (items) => items.length > 0,
        message: 'El pedido debe contener al menos un ítem.',
      },
    },
    total: importe,
    estado: { type: String, enum: ESTADOS, default: ESTADOS[0], required: true },
    fecha: { type: Date, default: Date.now, required: true, immutable: true },
  },
  { versionKey: false },
);

pedidoSchema.index({ fecha: 1, _id: 1 });

export const Pedido = mongoose.model('Pedido', pedidoSchema);
