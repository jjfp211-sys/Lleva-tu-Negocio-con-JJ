import { createContext, useContext, useState } from 'react';

/* ===== TIPOS ===== */
export type TipoItem = 'producto' | 'servicio';

export interface Item {
  id: string;
  nombre: string;
  tipo: TipoItem;
  stock: number;
  precioVenta: number;
}

/* ===== CONTEXTO ===== */
interface InventoryContextType {
  items: Item[];
  agregarItem: (item: Item) => void;
}

const InventoryContext = createContext<InventoryContextType | null>(null);

/* ===== PROVIDER ===== */
export function InventoryProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<Item[]>([
    {
      id: '1',
      nombre: 'Cable USB',
      tipo: 'producto',
      stock: 50,
      precioVenta: 5,
    },
    {
      id: '2',
      nombre: 'Instalación',
      tipo: 'servicio',
      stock: 0,
      precioVenta: 15,
    },
  ]);

  const agregarItem = (item: Item) => {
    setItems((prev) => [...prev, item]);
  };

  return (
    <InventoryContext.Provider value={{ items, agregarItem }}>
      {children}
    </InventoryContext.Provider>
  );
}

/* ===== HOOK ===== */
export function useInventory(): InventoryContextType {
  const context = useContext(InventoryContext);

  if (!context) {
    return {
      items: [],
      agregarItem: () => {},
    };
  }

  return context;
}
