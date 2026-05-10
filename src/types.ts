export type TipoItem = 'producto' | 'servicio';

export interface Item {
  id: string;
  nombre: string;
  tipo: TipoItem;
  stock: number;
  precioVenta: number;
}
``