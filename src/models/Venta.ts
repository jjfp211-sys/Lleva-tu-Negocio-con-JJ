export type TipoPago = 'contado' | 'credito';
export type EstadoVenta = 'pagada' | 'pendiente';

export interface Venta {
  id: string;
  clienteId: string | null;
  fecha: Date;
  total: number;
  tipoPago: TipoPago;
  saldoPendiente: number;
  estado: EstadoVenta;
}
