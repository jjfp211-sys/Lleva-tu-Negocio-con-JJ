export interface Cliente {
  id: string;
  nombre: string;
  telefono: string;
  deudaTotal: number;
  activo: boolean;
  createdAt: Date;
}
