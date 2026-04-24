import { API_URL } from '../constants/env';

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Error de red');
  return data;
}

export const api = {
  crearEstudiante: (body) => request('/api/estudiantes', { method: 'POST', body: JSON.stringify(body) }),
  buscarEstudiante: (cedula) => request(`/api/estudiantes/${cedula}`),
  guardarNotas: (body) => request('/api/notas', { method: 'POST', body: JSON.stringify(body) }),
  consultarNotas: (cedula) => request(`/api/notas/${cedula}`)
};