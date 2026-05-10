import { useState } from 'react';

export default function HistorialVentas({
  ventas,
  setVentas,
  clientes,
  items,
  setItems,
  setClientes,
}) {
  const [editando, setEditando] = useState(null);
  const [nuevoDetalle, setNuevoDetalle] = useState([]);

  const nombreCliente = (id) => {
    const c = clientes.find((x) => x.id === id);
    return c ? c.nombre : 'Contado';
  };

  const iniciarEdicion = (venta) => {
    setEditando(venta.id);
    setNuevoDetalle(
      venta.detalle.map((d) => ({ ...d }))
    );
  };

  const cambiarCantidad = (id, cantidad) => {
    setNuevoDetalle(
      nuevoDetalle.map((d) =>
        d.id === id ? { ...d, cantidad } : d
      )
    );
  };

  const guardarEdicion = (venta) => {
    // 1️⃣ Restaurar stock anterior
    const stockRestaurado = items.map((item) => {
      const antes = venta.detalle.find((d) => d.id === item.id);
      if (!antes || item.tipo !== 'producto') return item;

      return { ...item, stock: item.stock + antes.cantidad };
    });

    // 2️⃣ Descontar nuevo stock
    const stockActualizado = stockRestaurado.map((item) => {
      const nuevo = nuevoDetalle.find((d) => d.id === item.id);
      if (!nuevo || item.tipo !== 'producto') return item;

      return { ...item, stock: item.stock - nuevo.cantidad };
    });

    setItems(stockActualizado);

    // 3️⃣ Calcular nuevo total
    const nuevoTotal = nuevoDetalle.reduce(
      (acc, d) => {
        const item = items.find((i) => i.id === d.id);
        return acc + d.cantidad * (item?.precioVenta || 0);
      },
      0
    );

    // 4️⃣ Ajustar deuda si era crédito
    if (venta.tipoPago === 'credito' && venta.clienteId) {
      const diferencia = nuevoTotal - venta.total;
      setClientes(
        clientes.map((c) =>
          c.id === venta.clienteId
            ? { ...c, deuda: c.deuda + diferencia }
            : c
        )
      );
    }

    // 5️⃣ Guardar venta editada
    setVentas(
      ventas.map((v) =>
        v.id === venta.id
          ? {
              ...v,
              total: nuevoTotal,
              saldo: venta.tipoPago === 'credito' ? nuevoTotal : 0,
              detalle: nuevoDetalle,
            }
          : v
      )
    );

    setEditando(null);
  };

  return (
    <div>
      <h1>📜 Historial de Ventas</h1>

      <table border={1} cellPadding={6}>
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Cliente</th>
            <th>Total</th>
            <th>Acción</th>
          </tr>
        </thead>
        <tbody>
          {ventas.map((v) => (
            <tr key={v.id}>
              <td>{new Date(v.fecha).toLocaleString()}</td>
              <td>{nombreCliente(v.clienteId)}</td>
              <td>${v.total}</td>
              <td>
                <button onClick={() => iniciarEdicion(v)}>
                  Editar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* === PANTALLA DE EDICIÓN === */}
      {editando && (
        <div style={{ marginTop: 20 }}>
          <h3>✏️ Editar venta</h3>

          {nuevoDetalle.map((d) => (
            <div key={d.id}>
              {items.find((i) => i.id === d.id)?.nombre}{' '}
              <input
                type="number"
                min={0}
                value={d.cantidad}
                onChange={(e) =>
                  cambiarCantidad(d.id, Number(e.target.value))
                }
              />
            </div>
          ))}

          <br />
          <button onClick={() =>
            guardarEdicion(
              ventas.find((v) => v.id === editando)
            )
          }>
            Guardar cambios
          </button>
        </div>
      )}
    </div>
  );
}
