export type TipoItem = 'producto' | 'servicio';

export interface Item {
  id: string;
  nombre: string;
  tipo: TipoItem;
  stock: number | null;
  precioCompra?: number | null;
  precioVenta: number;
  activo: boolean;
  createdAt: Date;
}
