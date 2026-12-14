import { addresses, auth, configured, database, emailAddress, json, sameOrigin, smallBody, statuses, uuid } from '../lib/admissions.mjs';

export const config = { path: '/api/admissions/staff' };

const cookie = '__Host-admissions-session';
const sessionCookie = (value, age) => cookie + '=' + value + '; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=' + age;
const rejection = () => json({ error: 'Sign in with an authorised school email address.' }, 401);
const fields = 'id,created_at,parent,email,phone,grade,question,status,email_sent_at';

async function staffSession(request, staff) {
  const token = request.headers.get('cookie')?.split(';').map(part => part.trim())
    .find(part => part.startsWith(cookie + '='))?.slice(cookie.length + 1);
  if (!token || !/^[\w.-]+$/.test(token)) return false;
  const user = await auth('user', { token });
  if (user.status >= 500) throw new Error('Unable to verify staff session');
  return user.ok && staff.includes(user.data?.email?.toLowerCase());
}

async function listEnquiries(request) {
  const params = new URL(request.url).searchParams;
  const query = new URLSearchParams({ select: fields, order: 'created_at.desc,id.desc', limit: '26' });
  const status = params.get('status');
  if (status) {
    if (!statuses.includes(status)) return json({ error: 'Unknown status.' }, 400);
    query.set('status', 'eq.' + status);
  }
  const before = params.get('before');
  const id = params.get('beforeId');
  if (before || id) {
    if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|\+00:00)$/.test(before || '') ||
        !Number.isFinite(Date.parse(before)) || !uuid.test(id || '')) {
      return json({ error: 'Invalid page.' }, 400);
    }
    query.set('or', '(created_at.lt.' + before + ',and(created_at.eq.' + before + ',id.lt.' + id + '))');
  }
  const rows = await database('admissions_enquiries?' + query);
  return json({ enquiries: rows.slice(0, 25), hasMore: rows.length > 25 });
}

async function staffPost(body, request, staff) {
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (body.action === 'request-code') {
    const result = json({ message: 'If this is an authorised school address, check its inbox for a sign-in code.' });
    if (email.length > 120 || !emailAddress.test(email)) return json({ error: 'Enter a valid email address.' }, 400);
    if (!staff.includes(email)) return result;
    const sent = await auth('otp', { method: 'POST', body: { email, create_user: false } });
    if (sent.status === 429) return json({ error: 'Please wait before requesting another code.' }, 429);
    if (!sent.ok) throw new Error('Sign-in email unavailable');
    return result;
  }
  if (body.action === 'verify-code') {
    if (!staff.includes(email) || typeof body.code !== 'string' || !/^\d{6}$/.test(body.code)) return rejection();
    const result = await auth('verify', { method: 'POST', body: { email, token: body.code, type: 'email' } });
    if (result.status === 429) return json({ error: 'Too many attempts. Please wait and try again.' }, 429);
    if (result.status >= 500) throw new Error('Sign-in unavailable');
    if (!result.ok || result.data?.user?.email?.toLowerCase() !== email ||
        !/^[\w.-]+$/.test(result.data.access_token || '') || !Number.isFinite(result.data.expires_in)) return rejection();
    return json({ signedIn: true }, 200, {
      'Set-Cookie': sessionCookie(result.data.access_token, Math.min(result.data.expires_in, 3600))
    });
  }
  if (body.action === 'sign-out') {
    return json({ signedOut: true }, 200, { 'Set-Cookie': sessionCookie('', 0) });
  }
  if (body.action === 'update-status') {
    if (!await staffSession(request, staff)) return rejection();
    const { id, status, previousStatus } = body;
    if (typeof id !== 'string' || !uuid.test(id) || !statuses.includes(status) || !statuses.includes(previousStatus)) {
      return json({ error: 'Invalid status update.' }, 400);
    }
    const updated = await database('admissions_enquiries?id=eq.' + id + '&status=eq.' + previousStatus + '&select=status', {
      method: 'PATCH', body: { status }, headers: { Prefer: 'return=representation' }
    });
    return updated.length ? json({ status: updated[0].status }) : json({ error: 'The enquiry changed. Reload the list and try again.' }, 409);
  }
  return json({ error: 'Unknown action.' }, 400);
}

export default async function staffApi(request) {
  const staff = addresses('ADMISSIONS_STAFF_EMAILS');
  if (!staff.length || !configured('SUPABASE_URL', 'SUPABASE_SERVICE_KEY', 'SUPABASE_PUBLIC_KEY')) {
    return json({ error: 'The admissions dashboard is temporarily unavailable.' }, 503);
  }
  try {
    if (request.method === 'GET') return await staffSession(request, staff) ? await listEnquiries(request) : rejection();
    if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, { Allow: 'GET, POST' });
    if (!sameOrigin(request)) return json({ error: 'Open the staff dashboard to continue.' }, 403);
    let body;
    try {
      if (!request.headers.get('content-type')?.startsWith('application/json')) throw new Error();
      body = JSON.parse(await smallBody(request));
      if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error();
    } catch {
      return json({ error: 'Invalid request.' }, 400);
    }
    return await staffPost(body, request, staff);
  } catch (error) {
    console.error('Admissions dashboard request failed:', error.message);
    return json({ error: 'The admissions dashboard is temporarily unavailable. Try again shortly.' }, 503);
  }
}
