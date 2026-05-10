import { useState } from "react";

interface Props {
  config: any;
  abrirConfiguracion: () => void;
  abrirCategorias: () => void;
  cerrarSesion: () => void;
}

export default function TopBar({
  config,
  abrirConfiguracion,
  abrirCategorias,
  cerrarSesion,
}: Props) {
  const [open, setOpen] = useState(false);
  const fecha = new Date().toLocaleDateString();

  return (
    <div className="top-bar">
      <div className="top-bar-left">
        <div
          className="top-bar-avatar press"
          onClick={() => setOpen(!open)}
        >
          {config.logo ? (
            <img
              src={config.logo}
              alt="logo"
              style={{ width: "100%", height: "100%", borderRadius: "50%" }}
            />
          ) : (
            config.nombreNegocio?.charAt(0) || "N"
          )}
        </div>

        <div className="top-bar-title">
          <strong>{config.nombreNegocio || "Mi negocio"}</strong>
          <small>{fecha}</small>
        </div>
      </div>

      <div className="top-bar-right">
        {config.moneda || "USD"}
      </div>

      {open && (
        <div className="profile-menu">
          <div
            className="item"
            onClick={() => {
              abrirCategorias();
              setOpen(false);
            }}
          >
            📂 Categorías
          </div>

          <div
            className="item"
            onClick={() => {
              abrirConfiguracion();
              setOpen(false);
            }}
          >
            ⚙️ Configuración
          </div>

          <div
            className="item"
            onClick={() => {
              cerrarSesion();
              setOpen(false);
            }}
          >
            🚪 Cerrar sesión
          </div>
        </div>
      )}
    </div>
  );
}