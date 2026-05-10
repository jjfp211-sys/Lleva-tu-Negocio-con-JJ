import { useState } from "react";

export default function Categorias({
  categorias,
  setCategorias,
  items,
}: {
  categorias: string[];
  setCategorias: (c: string[]) => void;
  items: any[];
}) {
  const [nueva, setNueva] = useState("");
  const [editando, setEditando] = useState<string | null>(null);
  const [valorEditar, setValorEditar] = useState("");

  const agregar = () => {
    if (!nueva.trim()) return;
    if (categorias.includes(nueva.trim())) {
      alert("La categoría ya existe");
      return;
    }
    setCategorias([...categorias, nueva.trim()]);
    setNueva("");
  };

  const guardarEdicion = (original: string) => {
    if (!valorEditar.trim()) return;

    items.forEach((i: any) => {
      if (i.categoria === original) {
        i.categoria = valorEditar.trim();
      }
    });

    setCategorias(
      categorias.map((c) => (c === original ? valorEditar.trim() : c))
    );
    setEditando(null);
    setValorEditar("");
  };

  const eliminar = (cat: string) => {
    const enUso = items.some(
      (i: any) => i.tipo === "producto" && i.categoria === cat
    );

    if (enUso) {
      alert(
        `No se puede eliminar la categoría "${cat}" porque tiene productos asociados.`
      );
      return;
    }

    if (confirm(`¿Eliminar la categoría "${cat}"?`)) {
      setCategorias(categorias.filter((c) => c !== cat));
    }
  };

  return (
    <div className="card">
      <h2>📂 Categorías</h2>

      <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          placeholder="Nueva categoría"
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
        />
        <button className="primary press" onClick={agregar}>
          Agregar
        </button>
      </div>

      {categorias.map((c) => {
        const total = items.filter(
          (i: any) => i.tipo === "producto" && i.categoria === c
        ).length;

        return (
          <div key={c} style={{ display: "flex", gap: 8, marginBottom: 8 }}>
            {editando === c ? (
              <>
                <input
                  value={valorEditar}
                  onChange={(e) => setValorEditar(e.target.value)}
                />
                <button
                  className="primary press"
                  onClick={() => guardarEdicion(c)}
                >
                  Guardar
                </button>
                <button
                  className="secondary press"
                  onClick={() => setEditando(null)}
                >
                  Cancelar
                </button>
              </>
            ) : (
              <>
                <div style={{ flex: 1 }}>
                  <strong>{c}</strong>
                  <small style={{ display: "block", opacity: 0.6 }}>
                    {total} producto(s)
                  </small>
                </div>

                <button
                  className="secondary press"
                  onClick={() => {
                    setEditando(c);
                    setValorEditar(c);
                  }}
                >
                  ✏️
                </button>

                <button
                  className="danger press"
                  onClick={() => eliminar(c)}
                >
                  🗑
                </button>
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
``