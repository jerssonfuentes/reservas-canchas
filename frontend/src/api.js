// src/api.js
const BASE_URL = "http://localhost:5000/api"; // tu backend

export async function fetchCanchas() {
  const response = await fetch(`${BASE_URL}/canchas`);
  return response.json();
}

export async function fetchReservas() {
  const response = await fetch(`${BASE_URL}/reservas`);
  return response.json();
}

export async function crearReserva(reserva) {
  const response = await fetch(`${BASE_URL}/reservas`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(reserva),
  });
  return response.json();
}
