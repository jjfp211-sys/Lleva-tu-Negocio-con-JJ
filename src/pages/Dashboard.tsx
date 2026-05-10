import {
  IconVenta,
  IconInventario,
  IconGasto,
  IconClientes,
  IconDeudas,
} from '../components/icons';

interface Props {
  clientes: any[];
  ventas: any[];
  irANuevaVenta: () => void;
  irAInventario: () => void;
  irABalance: () => void;
  irAClientes: () => void;
}

export default function Dashboard({
  clientes,
  ventas,
  irANuevaVenta,
  irAInventario,
  irABalance,
  irAClientes,
}: Props) {

  /* ===== TOP 3 CLIENTES POR MONTO GASTADO ===== */
  const topClientes = clientes
    .map((cliente) => {
      const totalGastado = ventas
        .filter((v) => v.clienteId === cliente.id)
        .reduce((acc, v) => acc + (v.total || 0), 0);

      return {
        ...cliente,
        totalGastado,
      };
    })
    .filter((c) => c.totalGastado > 0)
    .sort((a, b) => b.totalGastado - a.totalGastado)
    .slice(0, 3);

  return (
    <div>
      {/* ================= ACCESO RÁPIDO ================= */}
      <div style={{ marginBottom: 24 }}>
        <h2>Acceso rápido</h2>

        <div className="quick-grid" style={{ marginTop: 12 }}>
          <div
            className="quick-card primary press"
            onClick={irANuevaVenta}
            style={{ cursor: 'pointer' }}
          >
            <IconVenta size={28} />
            <p>Registrar Venta</p>
          </div>

          <div
            className="quick-card press"
            onClick={irABalance}
            style={{ cursor: 'pointer' }}
          >
            <IconGasto size={28} />
            <p>Registrar Gasto</p>
          </div>

          <div
            className="quick-card press"
            onClick={irAInventario}
            style={{ cursor: 'pointer' }}
          >
            <IconInventario size={28} />
            <p>Ver Inventario</p>
          </div>
        </div>
      </div>

      {/* ================= TOP CLIENTES ================= */}
      <div className="card" style={{ marginBottom: 24 }}>
        <h3>🏆 Top clientes</h3>
        <p style={{ opacity: 0.7 }}>
          Clientes que más han gastado en tu negocio
        </p>

        {topClientes.length === 0 ? (
          <p style={{ marginTop: 12 }}>
            Aún no hay ventas registradas.
          </p>
        ) : (
          <ol style={{ marginTop: 12, paddingLeft: 20 }}>
            {topClientes.map((c) => (
              <li key={c.id} style={{ marginBottom: 6 }}>
                <strong>{c.nombre}</strong> — $
                {c.totalGastado.toFixed(2)}
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* ================= ESTADÍSTICAS ================= */}
      <div className="card stats-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <IconDeudas size={22} />
          <strong>Estadísticas</strong>
        </div>

        <p style={{ marginTop: 8 }}>
          Datos que pueden cambiar tu negocio a un clic.
        </p>

        <button className="press" style={{ marginTop: 12 }}>
          👁 Desbloquear datos ahora
        </button>
      </div>

      {/* ================= SUGERIDOS ================= */}
      <h2>Sugeridos para ti</h2>

      <div className="suggested-grid">
        <div className="suggested-item press">
          <IconInventario size={26} />
          <span>Catálogo</span>
        </div>

        <div className="suggested-item press">
          <IconVenta size={26} />
          <span>Cotizaciones</span>
        </div>

        <div
          className="suggested-item press"
          onClick={irABalance}
          style={{ cursor: 'pointer' }}
        >
          <IconDeudas size={26} />
          <span>Deudas</span>
        </div>

        <div className="suggested-item press">
          <IconDeudas size={26} />
          <span>Estadísticas</span>
        </div>

        <div
          className="suggested-item press"
          onClick={irAClientes}
          style={{ cursor: 'pointer' }}
        >
          <IconClientes size={26} />
          <span>Clientes</span>
        </div>

        <div className="suggested-item press">
          <IconInventario size={26} />
          <span>Proveedores</span>
        </div>

        <div className="suggested-item press">
          <IconClientes size={26} />
          <span>Empleados</span>
        </div>
      </div>
    </div>
  );
}
``