// src/utils/classNames.js
// Une clases CSS e ignora las vacías: classNames('a', activo && 'b') -> 'a b'.
export const classNames = (...names) => names.filter(Boolean).join(' ');
