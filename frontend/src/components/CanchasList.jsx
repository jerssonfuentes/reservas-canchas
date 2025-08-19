import React, { useEffect, useState } from "react";
import { fetchCanchas } from "../api";

export default function CanchasList() {
  const [canchas, setCanchas] = useState([]);

  useEffect(() => {
    fetchCanchas().then(data => setCanchas(data));
  }, []);

  return (
    <div>
      <h2>Canchas Disponibles</h2>
      <ul>
        {canchas.map(c => (
          <li key={c._id}>{c.nombre} - {c.tipo} - ${c.precioPorHora}</li>
        ))}
      </ul>
    </div>
  );
}
