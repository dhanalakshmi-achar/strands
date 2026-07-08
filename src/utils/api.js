/**
 * Global standardized async execution block wrapper
 */
export async function request(url, options = {}) {
  const response = await fetch(url, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });
  if (!response.ok) throw new Error(`Data transmission broken: ${response.statusText}`);
  return response.json();
}
