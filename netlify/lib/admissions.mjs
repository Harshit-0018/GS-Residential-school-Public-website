const base = () => process.env.SUPABASE_URL?.replace(/\/$/, '');
export const addresses = (name) => (process.env[name] || '').split(',').map(email => email.trim().toLowerCase()).filter(Boolean);
export const uuid = /^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i;
export const emailAddress = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function json(payload, status = 200, headers = {}) {
  return Response.json(payload, { status, headers: {
    'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff', ...headers
  } });
}

export function configured(...names) {
  return names.every(name => Boolean(process.env[name]?.trim()));
}

export function sameOrigin(request) {
  return request.headers.get('origin') === new URL(request.url).origin;
}

export async function smallBody(request) {
  let body = '';
  const decoder = new TextDecoder();
  for await (const chunk of request.body || []) {
    body += decoder.decode(chunk, { stream: true });
    if (body.length > 8192) throw new RangeError('Request body too large');
  }
  return body + decoder.decode();
}

async function supabase(path, { key, token, method = 'GET', body, headers = {} }) {
  const result = await fetch(base() + path, {
    method, signal: AbortSignal.timeout(6500),
    headers: {
      apikey: key, 'Content-Type': 'application/json',
      ...(token ? { Authorization: 'Bearer ' + token } : {}), ...headers
    },
    body: body === undefined ? undefined : JSON.stringify(body)
  });
  return { status: result.status, ok: result.ok, data: result.status === 204 ? null : await result.json() };
}

export async function database(path, options = {}) {
  const key = process.env.SUPABASE_SERVICE_KEY;
  const result = await supabase('/rest/v1/' + path, {
    key, token: key?.startsWith('eyJ') ? key : undefined, ...options
  });
  if (!result.ok) throw new Error('Database request failed (' + result.status + ')');
  return result.data;
}

export function auth(path, options = {}) {
  return supabase('/auth/v1/' + path, { key: process.env.SUPABASE_PUBLIC_KEY, ...options });
}
export { grades, statuses } from '../../src/admissions-data.mjs';
