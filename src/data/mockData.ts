import { Item } from '../models/Item';
import { Cliente } from '../models/Cliente';

export const itemsIniciales: Item[] = [
  {
    id: 'p1',
    nombre: 'Cable USB',
    tipo: 'producto',
    stock: 50,
    precioCompra: 2,
    precioVenta: 5,
    activo: true,
    createdAt: new Date(),
  },
  {
    id: 's1',
    nombre: 'Instalación básica',
    tipo: 'servicio',
    stock: null,
    precioVenta: 10,
    activo: true,
    createdAt: new Date(),
  },
];

export const clientesIniciales: Cliente[] = [
  {
    id: 'c1',
    nombre: 'Juan Pérez',
    telefono: '04141234567',
    deudaTotal: 0,
    activo: true,
    createdAt: new Date(),
  },
];
