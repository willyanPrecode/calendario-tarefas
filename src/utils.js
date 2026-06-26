/**
 * Sanitiza strings para prevenir ataques XSS
 */
export function sanitize(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}