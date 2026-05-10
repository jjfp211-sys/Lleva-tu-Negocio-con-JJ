interface Props {
  vista: string;
  cambiarVista: (vista: string) => void;
}

export default function BottomNav({ vista, cambiarVista }: Props) {
  return (
    <div className="bottom-nav">
      <div
        className={`item ${vista === "dashboard" ? "active" : ""}`}
        onClick={() => cambiarVista("dashboard")}
      >
        <span>🏠</span>
        Inicio
      </div>

      <div
        className={`item ${vista === "clientes" ? "active" : ""}`}
        onClick={() => cambiarVista("clientes")}
      >
        <span>👥</span>
        Clientes
      </div>

      <div
        className={`item ${vista === "historial" ? "active" : ""}`}
        onClick={() => cambiarVista("historial")}
      >
        <span>💰</span>
        Balance
      </div>

      <div
        className={`item ${vista === "productos" ? "active" : ""}`}
        onClick={() => cambiarVista("productos")}
      >
        <span>📦</span>
        Inventario
      </div>
    </div>
  );
}
