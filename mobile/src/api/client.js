import { API_URL } from '../constants/env';

async function request(path, options = {}) {
  const url = `${API_URL}${path}`;
  console.log('[API] ->', options.method || 'GET', url, options.body || '');

  let res;
  try {
    res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...options
    });
  } catch (networkErr) {
    console.log('[API] network error:', networkErr.message);
    throw new Error(`No se pudo conectar al servidor (${url}). Revisa API_URL y tu internet.`);
  }

  const text = await res.text();
  let data = {};
  try { data = text ? JSON.parse(text) : {}; } catch { data = { raw: text }; }

  console.log('[API] <-', res.status, data);

  if (!res.ok) {
    throw new Error(data.error || `HTTP ${res.status}`);
  }
  return data;
}

export const api = {
  crearEstudiante: (body) => request('/api/estudiantes', { method: 'POST', body: JSON.stringify(body) }),
  buscarEstudiante: (cedula) => request(`/api/estudiantes/${cedula}`),
  guardarNotas: (body) => request('/api/notas', { method: 'POST', body: JSON.stringify(body) }),
  consultarNotas: (cedula) => request(`/api/notas/${cedula}`)
};