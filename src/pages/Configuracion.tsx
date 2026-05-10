export default function Configuracion({ config, setConfig }) {
  const actualizar = (campo, valor) => {
    setConfig({
      ...config,
      [campo]: valor,
    });
  };

  const subirImagen = (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = (ev) => {
      actualizar('logo', ev.target.result);
    };
    lector.readAsDataURL(archivo);
  };

  return (
    <div className="card">
      <h2>⚙️ Configuración del Negocio</h2>

      {/* ===== MODO OSCURO ===== */}
      <div style={{ marginBottom: 20 }}>
        <label><strong>🌙 Tema</strong></label>
        <select
          value={config.tema || 'light'}
          onChange={(e) => actualizar('tema', e.target.value)}
        >
          <option value="light">Claro</option>
          <option value="dark">Oscuro</option>
        </select>
      </div>

      <hr />

      {/* ===== LOGO ===== */}
      <div style={{ marginBottom: 20 }}>
        <label><strong>Logo del negocio</strong></label><br />

        {config.logo && (
          <img
            src={config.logo}
            alt="Logo"
            style={{
              width: 80,
              height: 80,
              borderRadius: '50%',
              objectFit: 'cover',
              display: 'block',
              marginBottom: 10,
            }}
          />
        )}

        <input type="file" accept="image/*" onChange={subirImagen} />

        {config.logo && (
          <button
            className="secondary"
            style={{ marginTop: 8 }}
            onClick={() => actualizar('logo', null)}
          >
            Quitar foto
          </button>
        )}
      </div>

      {/* ===== NOMBRE ===== */}
      <div style={{ marginBottom: 15 }}>
        <label>Nombre del negocio</label>
        <input
          value={config.nombreNegocio || ''}
          onChange={(e) => actualizar('nombreNegocio', e.target.value)}
        />
      </div>

      {/* ===== MONEDA ===== */}
      <div style={{ marginBottom: 15 }}>
        <label>Moneda</label>
        <input
          value={config.moneda || ''}
          onChange={(e) => actualizar('moneda', e.target.value)}
        />
      </div>

      {/* ===== MENSAJE WHATSAPP ===== */}
      <div style={{ marginBottom: 15 }}>
        <label>Mensaje de WhatsApp</label>
        <textarea
          rows={5}
          value={config.mensajeWhatsapp || ''}
          style={{ width: '100%' }}
          onChange={(e) =>
            actualizar('mensajeWhatsapp', e.target.value)
          }
        />
      </div>

      <p>
        Variables disponibles:
        <br />
        <strong>{'{{nombre}}'}</strong>,{' '}
        <strong>{'{{saldo}}'}</strong>,{' '}
        <strong>{'{{moneda}}'}</strong>
      </p>

      <p>✅ Todo se guarda automáticamente.</p>
    </div>
  );
}