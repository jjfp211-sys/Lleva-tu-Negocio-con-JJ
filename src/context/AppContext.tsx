import { createContext, useContext, useState } from 'react';
import { Item } from '../models/Item';
import { Cliente } from '../models/Cliente';
import { itemsIniciales, clientesIniciales } from '../data/mockData';

export interface AppState {
  items: Item[];
  clientes: Cliente[];
  setItems: React.Dispatch<React.SetStateAction<Item[]>>;
  setClientes: React.Dispatch<React.SetStateAction<Cliente[]>>;
}

const AppContext = createContext<AppState | null>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [items, setItems] = useState<Item[]>(itemsIniciales);
  const [clientes, setClientes] = useState<Cliente[]>(clientesIniciales);

  return (
    <AppContext.Provider value={{ items, clientes, setItems, setClientes }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = (): AppState => {
  const context = useContext(AppContext);

  // 🔒 Fallback seguro: nunca rompe el render
  if (!context) {
    return {
      items: [],
      clientes: [],
      setItems: () => {},
      setClientes: () => {},
    };
  }

  return context;
};