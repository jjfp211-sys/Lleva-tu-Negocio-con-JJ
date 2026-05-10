import { useState } from 'react';

/* ===== PASOS DE LA VENTA ===== */
type Step = 'tipo' | 'cliente' | 'venta';

export default function NuevaVenta({
  items,
  setItems,
  clientes,
  setClientes,
  ventas,
  setVentas,
  setVista,
}) {
  /* ===== ESTADO DE FLUJO ===== */
  const [step, setStep] = useState<Step>('tipo');
  const [tipoPago, setTipoPago] = useState<'contado' | 'credito'>('contado');

  /* ===== DATOS DEL CLIENTE ===== */
  const [clienteId, setClienteId] = useState<string | null>(null);
  const [nombre, setNombre] = useState('');
  const [telefono, setTelefono] = useState('');
  const [correo, setCorreo] = useState('');
  const [foto, setFoto] = useState<string | null>(null);

  /* ===== DETALLE DE LA VENTA ===== */
  const [detalle, setDetalle] = useState<any[]>([]);

  /* ===== SUBIR FOTO ===== */
  const subirFoto = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = (ev) => {
      setFoto(ev.target?.result as string);
    };
    lector.readAsDataURL(archivo);
  };

  /* ===== GUARDAR CLIENTE ===== */
  const guardarCliente = () => {
    if (!nombre || !telefono) {
      alert('Nombre y teléfono son obligatorios');
      return;
    }

    const nuevoCliente = {
      id: Date.now().toString(),
      nombre,
      telefono,
      correo,
      foto,
      deuda: 0,
    };

    setClientes([...clientes, nuevoCliente]);
    setClienteId(nuevoCliente.id);
    setStep('venta');
  };

  /* ===== AGREGAR PRODUCTOS ===== */
  const agregarItem = (item) => {
    const existente = detalle.find((d) => d.id === item.id);

    if (existente) {
      setDetalle(
        detalle.map((d) =>
          d.id === item.id
            ? { ...d, cantidad: d.cantidad + 1 }
            : d
        )
      );
    } else {
      setDetalle([
        ...detalle,
        {
          id: item.id,
          nombre: item.nombre,
          precio: item.precioVenta,
          cantidad: 1,
          tipo: item.tipo,
        },
      ]);
    }
  };

  const total = detalle.reduce(
    (acc, d) => acc + d.precio * d.cantidad,
    0
  );

  /* ===== GUARDAR VENTA ===== */
  const guardarVenta = () => {
    const nuevosItems = items.map((i) => {
      const vendido = detalle.find((d) => d.id === i.id);
      if (!vendido || i.tipo !== 'producto') return i;
      return { ...i, stock: i.stock - vendido.cantidad };
    });

    setItems(nuevosItems);

    const venta = {
      id: Date.now().toString(),
      fecha: new Date().toISOString(),
      tipoPago,
      clienteId: tipoPago === 'credito' ? clienteId : null,
      total,
      saldo: tipoPago === 'credito' ? total : 0,
      detalle,
      anulada: false,
    };

    setVentas([...ventas, venta]);

    if (tipoPago === 'credito' && clienteId) {
      setClientes(
        clientes.map((c) =>
          c.id === clienteId ? { ...c, deuda: c.deuda + total } : c
        )
      );
    }

    setVista('dashboard');
  };

  /* ======================================================
     RENDER POR PASO
     ====================================================== */

  /* ===== PASO 1: TIPO ===== */
  if (step === 'tipo') {
    return (
      <div className="card">
        <h2>💳 Tipo de venta</h2>

        <button
          className="primary press"
          style={{ width: '100%', marginBottom: 12 }}
          onClick={() => {
            setTipoPago('contado');
            setStep('venta');
          }}
        >
          Contado
        </button>

        <button
          className="primary press"
          style={{ width: '100%' }}
          onClick={() => {
            setTipoPago('credito');
            setStep('cliente');
          }}
        >
          Crédito
        </button>
      </div>
    );
  }

  /* ===== PASO 2: CLIENTE ===== */
  if (step === 'cliente') {
    return (
      <div className="card">
        <h2>👤 Cliente</h2>

        {/* AVATAR */}
        <div style={{ textAlign: 'center', marginBottom: 20 }}>
          <label style={{ cursor: 'pointer' }}>
            <input type="file" accept="image/*" hidden onChange={subirFoto} />

            <div
              style={{
                width: 120,
                height: 120,
                borderRadius: '50%',
                background: '#fde0c8',
                margin: 'auto',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {foto ? (
                <img
                  src={foto}
                  alt="Cliente"
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <span style={{ fontSize: 48 }}>👤</span>
              )}
            </div>
          </label>

          <button
            className="secondary press"
            style={{ marginTop: 10 }}
            onClick={() => alert('Función disponible en versión móvil / PWA')}
          >
            📇 Contactos
          </button>
        </div>

        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />

        <input
          placeholder="Teléfono"
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />

        <input
          placeholder="Correo electrónico"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
        />

        <button
          className="primary press"
          style={{ width: '100%' }}
          onClick={guardarCliente}
        >
          Guardar cliente
        </button>
      </div>
    );
  }

  /* ===== PASO 3: VENTA ===== */
  return (
    <div className="card">
      <h2>🧾 Venta</h2>

      {items.map((i) => (
        <button
          key={i.id}
          className="primary press"
          style={{ marginRight: 8, marginBottom: 8 }}
          disabled={i.tipo === 'producto' && i.stock <= 0}
          onClick={() => agregarItem(i)}
        >
          {i.nombre}
        </button>
      ))}

      <hr />

      {detalle.map((d) => (
        <div key={d.id}>
          {d.nombre} × {d.cantidad} = ${d.precio * d.cantidad}
        </div>
      ))}

      <strong>Total: ${total}</strong>

      <button
        className="primary press"
        style={{ width: '100%', marginTop: 12 }}
        disabled={detalle.length === 0}
        onClick={guardarVenta}
      >
        Guardar venta
      </button>
    </div>
  );
}
