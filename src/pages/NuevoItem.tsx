import { useState, useEffect } from "react";

interface Props {
  tipo: "producto" | "servicio";
  items: any[];
  setItems: (items: any[]) => void;
  categorias: string[];
  setCategorias: (c: string[]) => void;
  setVista: (vista: string) => void;
  itemEditar?: any;
}

export default function NuevoItem({
  tipo,
  items,
  setItems,
  categorias,
  setCategorias,
  setVista,
  itemEditar,
}: Props) {
  // ===== ESTADOS =====
  const [imagen, setImagen] = useState<string | null>(null);
  const [nombre, setNombre] = useState("");
  const [costo, setCosto] = useState<number>(0);
  const [precioVenta, setPrecioVenta] = useState<number>(0);
  const [cantidad, setCantidad] = useState<number>(0);
  const [categoria, setCategoria] = useState<string>("");
  const [nuevaCategoria, setNuevaCategoria] = useState("");
  const [proveedor, setProveedor] = useState("");
  const [catalogoVirtual, setCatalogoVirtual] = useState(false);

  // ===== CARGAR DATOS SI ES EDICIÓN =====
  useEffect(() => {
    if (itemEditar) {
      setImagen(itemEditar.imagen || null);
      setNombre(itemEditar.nombre || "");
      setCosto(itemEditar.costo || 0);
      setPrecioVenta(itemEditar.precioVenta || 0);
      setCantidad(itemEditar.stock || 0);
      setCategoria(itemEditar.categoria || "");
      setProveedor(itemEditar.proveedor || "");
      setCatalogoVirtual(itemEditar.catalogoVirtual || false);
    }
  }, [itemEditar]);

  const costoTotal = tipo === "producto" ? costo * cantidad : 0;

  // ===== IMAGEN =====
  const manejarImagen = (e: React.ChangeEvent<HTMLInputElement>) => {
    const archivo = e.target.files?.[0];
    if (!archivo) return;

    const reader = new FileReader();
    reader.onload = () => {
      setImagen(reader.result as string);
    };
    reader.readAsDataURL(archivo);
  };

  // ===== GUARDAR =====
  const guardar = () => {
    if (!nombre || precioVenta <= 0) {
      alert("Completa los campos obligatorios");
      return;
    }

    let categoriaFinal = categoria;

    if (categoria === "__otra__") {
      if (!nuevaCategoria.trim()) {
        alert("Escribe el nombre de la nueva categoría");
        return;
      }

      if (!categorias.includes(nuevaCategoria.trim())) {
        setCategorias([...categorias, nuevaCategoria.trim()]);
      }

      categoriaFinal = nuevaCategoria.trim();
    }

    const nuevoItem = {
      id: itemEditar?.id || Date.now().toString(),
      tipo,
      nombre,
      imagen,
      costo,
      precioVenta,
      stock: tipo === "producto" ? cantidad : 0,
      categoria: categoriaFinal,
      proveedor,
      catalogoVirtual,
      costoTotal,
    };

    if (itemEditar) {
      setItems(items.map((i) => (i.id === itemEditar.id ? nuevoItem : i)));
    } else {
      setItems([...items, nuevoItem]);
    }

    setVista("productos");
  };

  // ===== RENDER =====
  return (
    <div className="card">
      <h2>
        {itemEditar
          ? "✏️ Editar producto"
          : tipo === "producto"
          ? "➕ Nuevo producto"
          : "➕ Nuevo servicio"}
      </h2>

      {tipo === "producto" && (
        <>
          <label>Imagen del producto</label>
          <input type="file" accept="image/*" onChange={manejarImagen} />
        </>
      )}

      <label>Nombre</label>
      <input value={nombre} onChange={(e) => setNombre(e.target.value)} />

      {tipo === "producto" && (
        <>
          <label>Costo</label>
          <input
            type="number"
            value={costo}
            onChange={(e) => setCosto(Number(e.target.value))}
          />
        </>
      )}

      <label>Precio de venta</label>
      <input
        type="number"
        value={precioVenta}
        onChange={(e) => setPrecioVenta(Number(e.target.value))}
      />

      {tipo === "producto" && (
        <>
          <label>Cantidad disponible</label>
          <input
            type="number"
            value={cantidad}
            onChange={(e) => setCantidad(Number(e.target.value))}
          />

          <label>Categoría</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          >
            <option value="">Seleccionar</option>
            {categorias.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
            <option value="__otra__">➕ Otra categoría</option>
          </select>

          {categoria === "__otra__" && (
            <input
              placeholder="Nueva categoría"
              value={nuevaCategoria}
              onChange={(e) => setNuevaCategoria(e.target.value)}
            />
          )}

          <label>Proveedor</label>
          <input
            value={proveedor}
            onChange={(e) => setProveedor(e.target.value)}
          />

          <label>
            <input
              type="checkbox"
              checked={catalogoVirtual}
              onChange={(e) => setCatalogoVirtual(e.target.checked)}
            />{" "}
            Disponible en catálogo virtual
          </label>

          <p>
            <strong>Costo total de la compra:</strong> $
            {costoTotal.toFixed(2)}
          </p>
        </>
      )}

      <button className="primary press" onClick={guardar}>
        Guardar
      </button>

      <button
        className="secondary press"
        style={{ marginTop: 8 }}
        onClick={() => setVista("productos")}
      >
        Cancelar
      </button>
    </div>
  );
}
