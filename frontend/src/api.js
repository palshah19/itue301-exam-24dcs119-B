const BASE = import.meta.env.VITE_API_URL;
export async function api(path, { method = 'GET', token, body } = {}) {
  const res = await fetch(BASE + path, {
    method,
    headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) { const e = new Error(data.errors?.join(', ') || data.message || 'Request failed'); e.status = res.status; throw e; }
  return data;
}
