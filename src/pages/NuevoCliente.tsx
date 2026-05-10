import { useState } from "react";

export default function NuevoCliente({
  clientes,
  setClientes,
  setVista,
}: {
  clientes: any[];
  setClientes: (c: any[]) => void;
  setVista: (vista: string) => void;
}) {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");

  const guardar = () => {
    if (!nombre.trim()) {
      alert("El nombre es obligatorio");
      return;
    }

    const nuevo = {
      id: Date.now().toString(),
      nombre: nombre.trim(),
      telefono: telefono.trim(),
      deuda: 0,
    };

    setClientes([...clientes, nuevo]);
    setVista("clientes");
  };

  return (
    <div className="card">
      <h2>👤 Nuevo cliente</h2>

      <label>Nombre</label>
      <input
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre del cliente"
      />

      <label>Teléfono (WhatsApp)</label>
      <input
        value={telefono}
        onChange={(e) => setTelefono(e.target.value)}
        placeholder="Ej: 04141234567"
      />

      <button className="primary press" onClick={guardar}>
        Guardar cliente
      </button>

      <button
        className="secondary press"
        style={{ marginTop: 8 }}
        onClick={() => setVista("clientes")}
      >
        Cancelar
      </button>
    </div>
  );
}
``