// src/api/httpClient.js
// Cliente HTTP único de la SPA: URL base, token, parseo de respuestas y errores.
import { tokenStorage } from './tokenStorage';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '';

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.title || body?.detail || `HTTP error! status: ${status}`);
    this.name = 'ApiError';
    this.status = status;
    this.body = body;
    this.errors = body?.errors ?? null;
  }
}

const unauthorizedListeners = new Set();

export const onUnauthorized = (listener) => {
  unauthorizedListeners.add(listener);
  return () => unauthorizedListeners.delete(listener);
};

// Avisa que el token ya no sirve. AuthProvider escucha y cierra la sesión.
export const notifyUnauthorized = (error) => unauthorizedListeners.forEach((listener) => listener(error));

const buildUrl = (path, params) => {
  const url = `${BASE_URL}${path}`;
  if (!params) return url;

  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') query.append(key, value);
  });

  const queryString = query.toString();
  return queryString ? `${url}?${queryString}` : url;
};

const parseBody = async (response) => {
  if (response.status === 204) return null;

  const contentType = response.headers.get('Content-Type') ?? '';
  if (contentType.includes('json')) return response.json();

  const text = await response.text();
  return text || null;
};

const request = async (method, path, { body, params, signal, auth = true, keepalive } = {}) => {
  const headers = { Accept: 'application/json' };
  if (body !== undefined) headers['Content-Type'] = 'application/json';

  const token = tokenStorage.get();
  if (auth && token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(buildUrl(path, params), {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
    signal,
    // La petición termina aunque se cierre la página.
    keepalive,
  });

  const data = await parseBody(response);

  if (!response.ok) {
    const error = new ApiError(response.status, typeof data === 'object' ? data : { detail: data });
    if (response.status === 401 && auth && token) {
      // El cuerpo indica si la API cerró la sesión porque la cuenta se bloqueó o inhabilitó.
      notifyUnauthorized(error);
    }
    throw error;
  }

  return data;
};

export const get = (path, options) => request('GET', path, options);
export const post = (path, body, options) => request('POST', path, { ...options, body });
export const put = (path, body, options) => request('PUT', path, { ...options, body });
export const del = (path, options) => request('DELETE', path, options);
