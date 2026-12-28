// src/utils/formatDate.js
// Fecha y hora con el formato del navegador; un guion si no hay valor.
export const formatDateTime = (value) => (value ? new Date(value).toLocaleString() : '—');
