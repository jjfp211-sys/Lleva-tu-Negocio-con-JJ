import { useState } from "react";

type Tab = "productos" | "servicios";

export default function Productos({
  items,
  setItems,
  categorias,
  setVista,
  setItemEditar,
}: {
  items: any[];
  setItems: (items: any[]) => void;
  categorias: string[];
  setVista: (vista: string) => void;
  setItemEditar: (item: any) => void;
}) {
  const [tab, setTab] = useState<Tab>("productos");
  const [categoria, setCategoria] = useState<string>("todas");
  const [confirmId, setConfirmId] = useState<string | null>(null);

  /* ✅ ELIMINAR REAL */
  const eliminar = (id: string) => {
    setItems(items.filter((i) => i.id !== id));
    setConfirmId(null);
  };

  /* ===== FILTRADO ===== */
  const filtrados = items.filter((i) => {
    if (i.tipo !== (tab === "productos" ? "producto" : "servicio")) return false;
    if (tab === "productos" && categoria !== "todas" && i.categoria !== categoria)
      return false;
    return true;
  });

  return (
    <div>
      <h2 style={{ marginBottom: 12 }}>Inventario</h2>

      {/* ===== CINTILLO ===== */}
      <div className="tabs">
        <div
          className={`tab ${tab === "productos" ? "active" : ""}`}
          onClick={() => setTab("productos")}
        >
          📦 Productos
        </div>
        <div
          className={`tab ${tab === "servicios" ? "active" : ""}`}
          onClick={() => setTab("servicios")}
        >
          🛠 Servicios
        </div>
      </div>

      {/* ===== FILTRO CATEGORÍA ===== */}
      {tab === "productos" && categorias.length > 0 && (
        <div className="category-filter">
          <label>Categoría:</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="todas">Todas</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      )}

      {filtrados.length === 0 ? (
        <p style={{ opacity: 0.7 }}>
          No hay {tab === "productos" ? "productos" : "servicios"} registrados
        </p>
      ) : (
        <div className="inventory-grid">
          {filtrados.map((i) => (
            <div
              key={i.id}
              className={`inventory-card ${
                i.tipo === "producto" && i.stock === 0
                  ? "agotado"
                  : "disponible"
              }`}
              style={{ position: "relative" }}
            >
              {/* ===== ACCIONES ===== */}
              <div className="inventory-actions">
                <span
                  className="inventory-action"
                  data-tooltip="Editar"
                  onClick={() => {
                    setItemEditar(i);
                    setVista(
                      i.tipo === "producto"
                        ? "nuevo-producto"
                        : "nuevo-servicio"
                    );
                  }}
                >
                  ✏️
                </span>

                <span
                  className="inventory-action"
                  data-tooltip="Eliminar"
                  onClick={() => setConfirmId(i.id)}
                >
                  🗑
                </span>
              </div>

              {/* ===== CONFIRMACIÓN ELIMINAR ===== */}
              {confirmId === i.id && (
                <div className="confirm-delete">
                  <strong style={{ color: "white" }}>
                    ¿Eliminar este item?
                  </strong>
                  <button
                    className="danger press"
                    onClick={() => eliminar(i.id)}
                  >
                    Sí, eliminar
                  </button>
                  <button
                    className="secondary press"
                    onClick={() => setConfirmId(null)}
                  >
                    Cancelar
                  </button>
                </div>
              )}

              {/* ===== IMAGEN ===== */}
              {i.imagen ? (
                <img
                  src={i.imagen}
                  className="inventory-thumb"
                  alt={i.nombre}
                />
              ) : (
                <div className="inventory-thumb placeholder">
                  📦
                </div>
              )}

              <h4>{i.nombre}</h4>

              <small>
                {i.tipo === "servicio"
                  ? "Servicio"
                  : i.stock > 0
                  ? `Disponible · ${i.stock}`
                  : "Agotado"}
              </small>

              <div className="price">
                ${i.precioVenta.toFixed(2)}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}