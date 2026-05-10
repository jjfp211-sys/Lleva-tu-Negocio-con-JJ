export default function Respaldo({
  items,
  clientes,
  ventas,
  pagos,
  config,
  setItems,
  setClientes,
  setVentas,
  setPagos,
  setConfig,
}) {
  const exportar = () => {
    const data = {
      items,
      clientes,
      ventas,
      pagos,
      config,
      fecha: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'respaldo_negocio.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const importar = (e) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const lector = new FileReader();
    lector.onload = (event) => {
      try {
        const data = JSON.parse(event.target.result);

        if (
          !data.items ||
          !data.clientes ||
          !data.ventas ||
          !data.pagos
        ) {
          alert('❌ Archivo inválido');
          return;
        }

        setItems(data.items);
        setClientes(data.clientes);
        setVentas(data.ventas);
        setPagos(data.pagos);
        setConfig(data.config || {});

        alert('✅ Datos restaurados correctamente');
      } catch {
        alert('❌ Error al leer el archivo');
      }
    };

    lector.readAsText(archivo);
  };

  return (
    <div>
      <h1>💾 Respaldo y Restauración</h1>

      <p>
        Guarda una copia de toda la información de tu negocio o restaúrala
        desde un archivo previo.
      </p>

      <button onClick={exportar}>
        Exportar respaldo (.json)
      </button>

      <hr />

      <label>
        Restaurar desde archivo:
        <input
          type="file"
          accept=".json,application/json"
          onChange={importar}
        />
      </label>

      <p style={{ marginTop: 10, color: 'red' }}>
        ⚠️ Restaurar datos reemplazará toda la información actual.
      </p>
    </div>
  );
}