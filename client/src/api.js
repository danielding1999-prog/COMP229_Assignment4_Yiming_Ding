export async function apiRequest(path, { method = 'GET', body, token } = {}) {
  const authToken = token ?? localStorage.getItem('portfolio-token');
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (authToken) headers.Authorization = `Bearer ${authToken}`;

  const response = await fetch(path, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  const data = response.status === 204 ? null : await response.json();

  if (!response.ok) {
    throw new Error(data?.error || data?.message || 'The request could not be completed.');
  }
  return data;
}
