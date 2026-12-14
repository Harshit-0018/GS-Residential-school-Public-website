import { createHmac } from 'node:crypto';
import { configured, database, emailAddress, grades, json, sameOrigin, smallBody, uuid } from '../lib/admissions.mjs';
import { deliveryConfigured, deliverEnquiryEmails } from '../lib/delivery.mjs';

export const config = { path: '/api/admissions/enquiries' };

export default async function submit(request, context) {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405, { Allow: 'POST' });
  if (!sameOrigin(request)) return json({ error: 'Open the admissions page to submit the form.' }, 403);
  if (!configured('SUPABASE_URL', 'SUPABASE_SERVICE_KEY', 'ADMISSIONS_RATE_SECRET') || !deliveryConfigured() || !context?.ip) {
    return json({ error: 'Admissions are temporarily unavailable. Please contact the school office.' }, 503);
  }

  let form;
  try {
    if (!request.headers.get('content-type')?.startsWith('application/x-www-form-urlencoded')) throw new Error();
    form = new URLSearchParams(await smallBody(request));
  } catch {
    return json({ error: 'Unable to read the enquiry.' }, 400);
  }

  const field = (name) => form.get(name)?.trim() || '';
  const id = field('submission');
  const name = field('parent');
  const email = field('email').toLowerCase();
  const phone = field('phone');
  const grade = field('class');
  const question = field('question');
  if (field('office-name') || !uuid.test(id) || !name || name.length > 80 ||
      !emailAddress.test(email) || email.length > 120 || phone.length > 25 ||
      !grades.includes(grade) || !question || question.length > 600) {
    return json({ error: 'Check the required fields and submit again.' }, 400);
  }

  try {
    const rateKey = createHmac('sha256', process.env.ADMISSIONS_RATE_SECRET).update(context.ip).digest('hex');
    const result = await database('rpc/submit_admissions_enquiry', {
      method: 'POST', body: {
        p_id: id, p_parent: name, p_email: email, p_phone: phone, p_grade: grade,
        p_question: question, p_rate_key: rateKey
      }
    });
    if (result === 'limited') return json({ error: 'Too many enquiries. Try in an hour or call the school office.' }, 429);
    if (result === 'conflict') return json({ error: 'Reload the form before sending a new enquiry.' }, 409);
    if (result !== 'saved' && result !== 'duplicate') throw new Error('Unexpected save result');
  } catch (error) {
    console.error('Unable to save admissions enquiry:', error.message);
    return json({ error: 'The enquiry could not be saved. Please try again or contact the school office.' }, 503);
  }

  try {
    await deliverEnquiryEmails(id);
  } catch (error) {
    console.error('Unable to start admissions email delivery:', error.message);
  }
  return json({ saved: true }, 201);
}
