import { useEffect, useState } from "react";

import Dashboard from "./pages/Dashboard";
import Productos from "./pages/Productos";
import Clientes from "./pages/Clientes";
import NuevoCliente from "./pages/NuevoCliente";
import NuevaVenta from "./pages/NuevaVenta";
import HistorialVentas from "./pages/HistorialVentas";
import HistorialCliente from "./pages/HistorialCliente";
import Configuracion from "./pages/Configuracion";
import Respaldo from "./pages/Respaldo";
import NuevoItem from "./pages/NuevoItem";
import Categorias from "./pages/Categorias";

import TopBar from "./components/TopBar";
import BottomNav from "./components/BottomNav";

/* ✅ VISTAS */
type Vista =
  | "dashboard"
  | "productos"
  | "clientes"
  | "nuevo-cliente"
  | "historial-cliente"
  | "venta"
  | "historial"
  | "config"
  | "respaldo"
  | "nuevo-producto"
  | "nuevo-servicio"
  | "categorias";

/* ✅ CATEGORÍAS PREDETERMINADAS */
const CATEGORIAS_PREDETERMINADAS = [
  "Bebidas",
  "Snacks",
  "Alimentos",
  "Electrónicos",
  "Accesorios",
  "Papelería",
  "Limpieza",
  "Otros",
];

export default function App() {
  const [vista, setVista] = useState<Vista>("dashboard");
  const [fabAbierto, setFabAbierto] = useState(false);
  const [itemEditar, setItemEditar] = useState<any>(null);

  /* ✅ Cliente seleccionado para historial */
  const [clienteHistorial, setClienteHistorial] = useState<any>(null);

  /* ===== ESTADOS ===== */
  const [items, setItems] = useState(
    JSON.parse(localStorage.getItem("items") || "[]")
  );

  const [categorias, setCategorias] = useState<string[]>(() => {
    const guardadas = localStorage.getItem("categorias");
    if (guardadas) {
      const arr = JSON.parse(guardadas);
      return arr.length > 0 ? arr : CATEGORIAS_PREDETERMINADAS;
    }
    return CATEGORIAS_PREDETERMINADAS;
  });

  const [clientes, setClientes] = useState(
    JSON.parse(localStorage.getItem("clientes") || "[]")
  );

  const [ventas, setVentas] = useState(
    JSON.parse(localStorage.getItem("ventas") || "[]")
  );

  const [pagos, setPagos] = useState(
    JSON.parse(localStorage.getItem("pagos") || "[]")
  );

  const [config, setConfig] = useState(
    JSON.parse(localStorage.getItem("config") || "{}")
  );

  /* ✅ GUARDAR + TEMA */
  useEffect(() => {
    localStorage.setItem("items", JSON.stringify(items));
    localStorage.setItem("categorias", JSON.stringify(categorias));
    localStorage.setItem("clientes", JSON.stringify(clientes));
    localStorage.setItem("ventas", JSON.stringify(ventas));
    localStorage.setItem("pagos", JSON.stringify(pagos));
    localStorage.setItem("config", JSON.stringify(config));

    document.body.classList.toggle("dark", config.tema === "dark");
  }, [items, categorias, clientes, ventas, pagos, config]);

  /* ✅ CERRAR FAB AL CAMBIAR DE VISTA */
  useEffect(() => {
    setFabAbierto(false);
  }, [vista]);

  /* ===== FAB SEGÚN VISTA ===== */
  const renderFabOptions = () => {
    switch (vista) {
      case "productos":
        return (
          <>
            <button
              className="fab-option first"
              onClick={() => {
                setItemEditar(null);
                setVista("nuevo-producto");
              }}
            >
              📦 Producto
            </button>

            <button
              className="fab-option second"
              onClick={() => {
                setItemEditar(null);
                setVista("nuevo-servicio");
              }}
            >
              🛠 Servicio
            </button>
          </>
        );

      case "clientes":
        return (
          <>
            <button
              className="fab-option first"
              onClick={() => setVista("nuevo-cliente")}
            >
              👤 Nuevo cliente
            </button>

            <button
              className="fab-option second"
              onClick={() => setVista("venta")}
            >
              💰 Nueva venta
            </button>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <>
      {/* ===== TOP BAR ===== */}
      <TopBar
        config={config}
        abrirCategorias={() => setVista("categorias")}
        abrirConfiguracion={() => setVista("config")}
        cerrarSesion={() => {
          localStorage.clear();
          location.reload();
        }}
      />

      {/* ===== CONTENIDO ===== */}
      <div className="app-container">
        {vista === "dashboard" && (
          <Dashboard
            clientes={clientes}
            ventas={ventas}
            irANuevaVenta={() => setVista("venta")}
            irAInventario={() => setVista("productos")}
            irABalance={() => setVista("historial")}
            irAClientes={() => setVista("clientes")}
          />
        )}

        {vista === "productos" && (
          <Productos
            items={items}
            setItems={setItems}
            categorias={categorias}
            setVista={setVista}
            setItemEditar={setItemEditar}
          />
        )}

        {vista === "nuevo-producto" && (
          <NuevoItem
            tipo="producto"
            items={items}
            setItems={setItems}
            categorias={categorias}
            setCategorias={setCategorias}
            setVista={setVista}
            itemEditar={itemEditar}
          />
        )}

        {vista === "nuevo-servicio" && (
          <NuevoItem
            tipo="servicio"
            items={items}
            setItems={setItems}
            categorias={categorias}
            setCategorias={setCategorias}
            setVista={setVista}
            itemEditar={itemEditar}
          />
        )}

        {vista === "clientes" && (
          <Clientes
            clientes={clientes}
            setClientes={setClientes}
            pagos={pagos}
            setPagos={setPagos}
            config={config}
            verHistorialCliente={(cliente) => {
              setClienteHistorial(cliente);
              setVista("historial-cliente");
            }}
          />
        )}

        {vista === "historial-cliente" && clienteHistorial && (
          <HistorialCliente
            cliente={clienteHistorial}
            ventas={ventas}
            setVista={setVista}
          />
        )}

        {vista === "nuevo-cliente" && (
          <NuevoCliente
            clientes={clientes}
            setClientes={setClientes}
            setVista={setVista}
          />
        )}

        {vista === "venta" && (
          <NuevaVenta
            items={items}
            setItems={setItems}
            clientes={clientes}
            setClientes={setClientes}
            ventas={ventas}
            setVentas={setVentas}
            setVista={setVista}
          />
        )}

        {vista === "historial" && (
          <HistorialVentas
            ventas={ventas}
            setVentas={setVentas}
            clientes={clientes}
            items={items}
            setItems={setItems}
            setClientes={setClientes}
          />
        )}

        {vista === "categorias" && (
          <Categorias
            categorias={categorias}
            setCategorias={setCategorias}
            items={items}
          />
        )}

        {vista === "config" && (
          <Configuracion config={config} setConfig={setConfig} />
        )}

        {vista === "respaldo" && (
          <Respaldo
            items={items}
            clientes={clientes}
            ventas={ventas}
            pagos={pagos}
            config={config}
            setItems={setItems}
            setClientes={setClientes}
            setVentas={setVentas}
            setPagos={setPagos}
            setConfig={setConfig}
          />
        )}
      </div>

      {/* ===== OVERLAY FAB ===== */}
      {fabAbierto && (
        <div
          className="fab-overlay"
          onClick={() => setFabAbierto(false)}
        />
      )}

      {/* ===== FAB GLOBAL ===== */}
      <div className={`fab-global ${fabAbierto ? "open" : ""}`}>
        {fabAbierto && renderFabOptions()}

        <div
          className="fab press"
          onClick={() => setFabAbierto(!fabAbierto)}
        >
          +
        </div>
      </div>

      {/* ===== BOTTOM NAV ===== */}
      <BottomNav vista={vista} cambiarVista={setVista} />
    </>
  );
}
``