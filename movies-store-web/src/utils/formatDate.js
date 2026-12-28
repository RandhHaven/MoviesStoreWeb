// src/utils/formatDate.js
// Fecha con el formato del navegador; un guion si no hay valor.
export const formatDate = (value) => (value ? new Date(value).toLocaleDateString() : '—');

// Fecha y hora con el formato del navegador; un guion si no hay valor.
export const formatDateTime = (value) => (value ? new Date(value).toLocaleString() : '—');
