export default function HistorialCliente({
  cliente,
  ventas,
  setVista,
}: {
  cliente: any;
  ventas: any[];
  setVista: (vista: string) => void;
}) {
  const ventasCliente = ventas.filter(
    (v) => v.clienteId === cliente.id
  );

  return (
    <div>
      <div className="card">
        <h2>📜 Historial de compras</h2>
        <p>
          Cliente: <strong>{cliente.nombre}</strong>
        </p>
      </div>

      {ventasCliente.length === 0 ? (
        <div className="card">
          <p>Este cliente aún no tiene compras registradas.</p>
        </div>
      ) : (
        ventasCliente.map((v) => (
          <div key={v.id} className="card">
            <p>
              <strong>Fecha:</strong>{" "}
              {new Date(v.fecha).toLocaleDateString()}
            </p>
            <p>
              <strong>Total:</strong> ${v.total.toFixed(2)}
            </p>
            <p>
              <strong>Ítems:</strong> {v.items?.length || 0}
            </p>
          </div>
        ))
      )}

      <button
        className="secondary press"
        style={{ marginTop: 16 }}
        onClick={() => setVista("clientes")}
      >
        ← Volver a clientes
      </button>
    </div>
  );
}
