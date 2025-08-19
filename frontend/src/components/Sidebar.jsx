import React from "react";

export default function Sidebar({ tipos, tipoSeleccionado, setTipoSeleccionado }) {
  return (
    <div className="sidebar">
      <h2>Tipos de Cancha</h2>
      <button
        className={tipoSeleccionado === "" ? "active" : ""}
        onClick={() => setTipoSeleccionado("")}
      >
        Todas
      </button>
      {tipos.map((tipo) => (
        <button
          key={tipo}
          className={tipoSeleccionado === tipo ? "active" : ""}
          onClick={() => setTipoSeleccionado(tipo)}
        >
          {tipo}
        </button>
      ))}
    </div>
  );
}
