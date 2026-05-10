import { TipoItem } from './Item';

export interface VentaDetalle {
  id: string;
  ventaId: string;
  itemId: string;
  nombreItem: string;
  tipoItem: TipoItem;
  cantidad: number;
  precioUnitario: number;
  subtotal: number;
}
