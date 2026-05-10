import { useState } from "react";

type Tab = "cobrar" | "pagar" | "historial";

export default function Clientes({
  clientes,
  setClientes,
  pagos,
  setPagos,
  config,
  verHistorialCliente,
}: {
  clientes: any[];
  setClientes: (c: any[]) => void;
  pagos: any[];
  setPagos: (p: any[]) => void;
  config: any;
  verHistorialCliente: (cliente: any) => void;
}) {
  const [tab, setTab] = useState<Tab>("cobrar");
  const [clienteId, setClienteId] = useState(clientes[0]?.id || "");
  const [monto, setMonto] = useState(0);

  const clientesConDeuda = clientes.filter((c) => c.deuda > 0);
  const totalPorCobrar = clientesConDeuda.reduce(
    (acc, c) => acc + c.deuda,
    0
  );

  const registrarPago = () => {
    if (!clienteId || monto <= 0) return;

    const cliente = clientes.find((c) => c.id === clienteId);
    if (!cliente || cliente.deuda <= 0) return;

    const pago = {
      id: Date.now().toString(),
      clienteId,
      monto,
      fecha: new Date().toISOString(),
    };

    setPagos([...pagos, pago]);

    setClientes(
      clientes.map((c) =>
        c.id === clienteId
          ? { ...c, deuda: Math.max(0, c.deuda - monto) }
          : c
      )
    );

    setMonto(0);
  };

  const enviarWhatsApp = (cliente: any) => {
    let mensaje = config.mensajeWhatsapp
      .replace("{{nombre}}", cliente.nombre)
      .replace("{{saldo}}", cliente.deuda.toString())
      .replace("{{moneda}}", config.moneda);

    const telefono = cliente.telefono.replace(/\D/g, "");
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");
  };

  return (
    <div>
      {/* ===== CINTILLO ===== */}
      <div className="tabs tabs-dark">
        <div
          className={`tab ${tab === "cobrar" ? "active" : ""}`}
          onClick={() => setTab("cobrar")}
        >
          <div className="tab-title">💰 Cuentas por cobrar</div>
          {tab === "cobrar" && (
            <div className="tab-subtitle">
              {clientesConDeuda.length} cuentas · {config.moneda}{" "}
              {totalPorCobrar.toFixed(2)}
            </div>
          )}
        </div>

        <div
          className={`tab ${tab === "pagar" ? "active" : ""}`}
          onClick={() => setTab("pagar")}
        >
          📤 Cuentas por pagar
        </div>

        <div
          className={`tab ${tab === "historial" ? "active" : ""}`}
          onClick={() => setTab("historial")}
        >
          📜 Historial del cliente
        </div>
      </div>

      {/* ===== CLIENTES CON DEUDA (LISTA PROFESIONAL) ===== */}
      {tab === "cobrar" && (
        <>
          <div className="card">
            {clientesConDeuda.length === 0 && (
              <p>No hay cuentas por cobrar</p>
            )}

            {clientesConDeuda.map((c) => (
              <div key={c.id} className="cliente-deuda-item">
                <div>
                  <strong>{c.nombre}</strong>
                  <div className="cliente-deuda-text">
                    Deuda: {config.moneda} {c.deuda}
                  </div>
                </div>

                {/* BOTÓN WHATSAPP REAL */}
                <button
                  className="whatsapp-btn"
                  onClick={() => enviarWhatsApp(c)}
                  title="Enviar WhatsApp"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 32 32"
                    width="20"
                    height="20"
                    fill="white"
                  >
                    <path d="M19.11 17.24c-.27-.14-1.6-.79-1.85-.88-.25-.09-.43-.14-.61.14-.18.27-.7.88-.86 1.06-.16.18-.32.2-.59.07-.27-.14-1.14-.42-2.17-1.33-.8-.71-1.34-1.59-1.5-1.86-.16-.27-.02-.42.12-.56.12-.12.27-.32.41-.48.14-.16.18-.27.27-.45.09-.18.05-.34-.02-.48-.07-.14-.61-1.47-.84-2.01-.22-.53-.45-.46-.61-.47h-.52c-.18 0-.48.07-.73.34-.25.27-.96.94-.96 2.29 0 1.35.98 2.65 1.12 2.83.14.18 1.93 2.95 4.68 4.14.65.28 1.15.45 1.54.58.65.21 1.24.18 1.71.11.52-.08 1.6-.65 1.83-1.28.23-.63.23-1.17.16-1.28-.07-.11-.25-.18-.52-.32z" />
                    <path d="M16 3C9.38 3 4 8.38 4 15c0 2.39.71 4.63 1.93 6.51L4 29l7.7-1.89A11.93 11.93 0 0 0 16 27c6.62 0 12-5.38 12-12S22.62 3 16 3zm0 21.82c-2.11 0-4.18-.62-5.95-1.79l-.43-.27-4.56 1.12 1.22-4.44-.28-.46A9.83 9.83 0 0 1 6.18 15C6.18 9.92 10.92 5.18 16 5.18S25.82 9.92 25.82 15 21.08 24.82 16 24.82z" />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* ===== REGISTRAR PAGO ===== */}
          {clientesConDeuda.length > 0 && (
            <div className="card">
              <h3>Registrar pago</h3>

              <select
                value={clienteId}
                onChange={(e) => setClienteId(e.target.value)}
              >
                {clientesConDeuda.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.nombre}
                  </option>
                ))}
              </select>

              <input
                type="number"
                placeholder="Monto"
                value={monto}
                onChange={(e) => setMonto(Number(e.target.value))}
              />

              <button
                className="primary press"
                style={{ width: "100%" }}
                onClick={registrarPago}
              >
                Registrar pago
              </button>
            </div>
          )}
        </>
      )}

      {/* ===== HISTORIAL ===== */}
      {tab === "historial" && (
        <div className="card">
          <h3>📜 Historial de clientes</h3>

          {clientes.map((c) => (
            <div key={c.id} className="cliente-historial-item">
              <strong>{c.nombre}</strong>
              <button
                className="secondary press"
                onClick={() => verHistorialCliente(c)}
              >
                📜 Ver historial
              </button>
            </div>
          ))}
        </div>
      )}

      {/* ===== CUENTAS POR PAGAR ===== */}
      {tab === "pagar" && (
        <div className="card">
          <h3>📤 Cuentas por pagar</h3>
          <p>Aquí se mostrarán proveedores y gastos pendientes.</p>
        </div>
      )}
    </div>
  );
}